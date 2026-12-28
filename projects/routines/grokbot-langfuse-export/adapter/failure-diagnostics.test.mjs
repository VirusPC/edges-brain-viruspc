import assert from "node:assert/strict";
import http from "node:http";
import test from "node:test";

import { probeOnFailure } from "./failure-diagnostics.mjs";

async function listen(t, handler) {
  const server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}

test("probeOnFailure returns health and empty-OTLP statuses/headers without leaking credentials", async (t) => {
  const publicKey = "pk-lf-supersecret";
  const secretKey = "sk-lf-supersecret";
  const encoded = Buffer.from(`${publicKey}:${secretKey}`).toString("base64");
  const auth = `Basic ${encoded}`;
  const seen = [];
  const baseUrl = await listen(t, async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString("utf8");
    seen.push({ method: req.method, url: req.url, headers: req.headers, body });
    if (req.url === "/api/public/health") {
      res.writeHead(200, { "content-type": "application/json", server: "cloudflare", "cf-ray": "health-ray" });
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }
    res.writeHead(401, { "content-type": "application/json", "x-request-id": "req-empty-1" });
    res.end(JSON.stringify({ error: "unauthorized", echoed: req.headers.authorization, body }));
  });

  const result = await probeOnFailure({ baseUrl: `${baseUrl}/`, publicKey, secretKey });
  assert.ok(Number.isFinite(Date.parse(result.at)));
  assert.equal(result.health.status, 200);
  assert.equal(result.health.headers["cf-ray"], "health-ray");
  assert.equal(result.health.headers.server, "cloudflare");
  assert.deepEqual(JSON.parse(result.health.body), { status: "ok" });
  assert.ok(result.health.duration_ms >= 0);

  assert.equal(result.otel_empty_post.status, 401);
  assert.equal(result.otel_empty_post.headers["x-request-id"], "req-empty-1");
  assert.equal(result.otel_empty_post.body.includes("[redacted]"), true);

  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes(publicKey), false);
  assert.equal(serialized.includes(secretKey), false);
  assert.equal(serialized.includes(auth), false);
  assert.equal(serialized.includes(encoded), false);

  assert.equal(seen.length, 2);
  const healthReq = seen.find((r) => r.url === "/api/public/health");
  assert.equal(healthReq.method, "GET");
  assert.equal(healthReq.headers.authorization, undefined);
  const otelReq = seen.find((r) => r.url === "/api/public/otel/v1/traces");
  assert.equal(otelReq.method, "POST");
  assert.equal(otelReq.headers.authorization, auth);
  assert.match(otelReq.headers["content-type"], /^application\/json/);
  assert.deepEqual(JSON.parse(otelReq.body), { resourceSpans: [] });
});

test("probeOnFailure truncates bodies to 2000 chars and reports network errors without throwing", async (t) => {
  const baseUrl = await listen(t, (req, res) => {
    req.resume();
    res.writeHead(502, { server: "cloudflare" });
    res.end("Bad Gateway ".repeat(300));
  });
  const result = await probeOnFailure({ baseUrl, publicKey: "pk-test", secretKey: "sk-test" });
  assert.equal(result.health.status, 502);
  assert.equal(result.health.body.length, 2000);
  assert.equal(result.otel_empty_post.status, 502);
  assert.equal(result.otel_empty_post.body.length, 2000);

  const probeServer = http.createServer();
  await new Promise((resolve) => probeServer.listen(0, "127.0.0.1", resolve));
  const deadPort = probeServer.address().port;
  await new Promise((resolve) => probeServer.close(resolve));
  const failed = await probeOnFailure({ baseUrl: `http://127.0.0.1:${deadPort}`, publicKey: "pk-test", secretKey: "sk-test" });
  assert.match(failed.health.error, /fetch failed|ECONNREFUSED/i);
  assert.match(failed.otel_empty_post.error, /fetch failed|ECONNREFUSED/i);
  assert.ok(failed.health.duration_ms >= 0);
});
