import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import test from "node:test";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { NodeTracerProvider } from "@opentelemetry/sdk-trace-node";

import { installHttpCapture, mark as globalMark, responsesSince as globalResponsesSince } from "./http-capture.mjs";

async function listen(t, handler) {
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}

test("OTLPTraceExporter 409 records status, cf-ray/server headers and body without eating the exporter stream", async (t) => {
  const html = "<html><body>Error 1001: DNS resolution error</body></html>";
  const baseUrl = await listen(t, (req, res) => {
    req.resume();
    res.writeHead(409, {
      "content-type": "text/html",
      server: "cloudflare",
      "cf-ray": "8abc123-SIN",
      "x-request-id": "req-409",
    });
    res.end(html);
  });
  const capture = installHttpCapture();
  t.after(() => capture.uninstall());

  const start = capture.mark();
  const exporter = new OTLPTraceExporter({ url: `${baseUrl}/api/public/otel/v1/traces` });
  const processor = new BatchSpanProcessor(exporter);
  const provider = new NodeTracerProvider({ spanProcessors: [processor] });
  const span = provider.getTracer("test").startSpan("turn");
  span.end();

  let flushError;
  try {
    await processor.forceFlush();
  } catch (err) {
    flushError = err;
  }
  await provider.shutdown().catch(() => {});

  assert.equal(flushError?.code, 409);
  assert.equal(flushError?.data, html);

  const records = capture.responsesSince(start);
  assert.equal(records.length, 1);
  const [rec] = records;
  assert.equal(rec.status, 409);
  assert.equal(rec.status_message, "Conflict");
  assert.equal(rec.method, "POST");
  assert.equal(rec.host, new URL(baseUrl).host);
  assert.equal(rec.path, "/api/public/otel/v1/traces");
  assert.equal(rec.headers["cf-ray"], "8abc123-SIN");
  assert.equal(rec.headers.server, "cloudflare");
  assert.equal(rec.body, html);
  assert.ok(rec.request_bytes > 0);
  assert.ok(rec.duration_ms >= 0);
  assert.ok(Number.isFinite(Date.parse(rec.at)));
});

test("http.request options object and https.request are captured; non-matching paths are skipped", async (t) => {
  const baseUrl = await listen(t, (req, res) => {
    req.resume();
    if (req.url === "/api/public/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end("{}");
      return;
    }
    res.writeHead(409, { server: "cloudflare", "cf-ray": "ray-options" });
    res.end("x".repeat(5000));
  });
  const { port } = new URL(baseUrl);
  const capture = installHttpCapture({ pathIncludes: "/api/public/otel/" });
  t.after(() => capture.uninstall());
  const start = globalMark();

  await new Promise((resolve, reject) => {
    http
      .get({ hostname: "127.0.0.1", port, path: "/api/public/health" }, (res) => {
        res.resume();
        res.on("end", resolve);
      })
      .on("error", reject);
  });

  await new Promise((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, path: "/api/public/otel/v1/traces?x=1", method: "POST" }, (res) => {
      res.resume();
      res.on("end", resolve);
    });
    req.on("error", reject);
    req.end('{"resourceSpans":[]}');
  });

  await new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "127.0.0.1",
        port,
        path: "/api/public/otel/v1/traces",
        method: "POST",
        createConnection: () => net.createConnection({ host: "127.0.0.1", port: Number(port) }),
      },
      (res) => {
        res.resume();
        res.on("end", resolve);
      },
    );
    req.on("error", reject);
    req.end("{}");
  });

  const records = globalResponsesSince(start);
  assert.equal(records.length, 2);
  assert.equal(records[0].headers["cf-ray"], "ray-options");
  assert.equal(records[0].body.length, 4000);
  assert.equal(records[0].path, "/api/public/otel/v1/traces?x=1");
  assert.equal(records[0].request_bytes, Buffer.byteLength('{"resourceSpans":[]}'));
  assert.equal(records[1].headers["cf-ray"], "ray-options");
});

test("ring buffer keeps the newest max responses while mark() stays monotonic", async (t) => {
  const baseUrl = await listen(t, (req, res) => {
    req.resume();
    res.writeHead(503, { "cf-ray": `ray-${req.headers["x-n"]}` });
    res.end("busy");
  });
  const capture = installHttpCapture({ max: 2 });
  t.after(() => capture.uninstall());
  const start = capture.mark();

  for (const n of ["1", "2", "3"]) {
    await new Promise((resolve, reject) => {
      const req = http.request(`${baseUrl}/api/public/otel/v1/traces`, { method: "POST", headers: { "x-n": n } }, (res) => {
        res.resume();
        res.on("end", resolve);
      });
      req.on("error", reject);
      req.end("{}");
    });
  }

  assert.equal(capture.mark(), start + 3);
  const kept = capture.responsesSince(start);
  assert.equal(kept.length, 2);
  assert.deepEqual(kept.map((r) => r.headers["cf-ray"]), ["ray-2", "ray-3"]);
  assert.equal(capture.responsesSince(start + 2).length, 1);
  assert.deepEqual(capture.responsesSince(start + 3), []);
});
