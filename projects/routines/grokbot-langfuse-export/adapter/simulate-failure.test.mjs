import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import http from "node:http";
import * as os from "node:os";
import * as path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { minuteIso, turnKey } from "./read-grokbot-transcripts.mjs";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function runExport(args, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["--import", "tsx", "adapter/export-cli.mjs", ...args], {
      cwd: packageRoot,
      env: { ...process.env, ...env },
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => (stdout += chunk));
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

test("export-cli against a local Cloudflare-style 409 stub records headers, trace_ids, diagnostics and JSONL log", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "grokbot-sim-409-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const botId = "11111111-2222-3333-4444-555555555555";
  const stagingDir = path.join(dir, "staging");
  const agentsDir = path.join(dir, "agents");
  fs.mkdirSync(path.join(agentsDir, botId), { recursive: true });
  fs.mkdirSync(stagingDir, { recursive: true });
  fs.writeFileSync(path.join(agentsDir, botId, "profile.json"), JSON.stringify({ name: "Sim Bot" }));

  const rows = [
    { role: "user", _ts: "2026-12-14T09:41:00", message: { content: [{ type: "text", text: "first question" }] } },
    { role: "assistant", message: { content: [{ type: "text", text: "first answer" }] } },
    { role: "user", _ts: "2026-12-14T09:42:00", message: { content: [{ type: "text", text: "second question" }] } },
    { role: "assistant", message: { content: [{ type: "text", text: "second answer" }] } },
  ];
  fs.writeFileSync(path.join(stagingDir, `${botId}.jsonl`), `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`);

  const firstTurn = { userTs: Date.parse("2026-12-14T01:41:00.000Z"), userText: "first question" };
  const cursorFile = path.join(dir, "cursor.json");
  fs.writeFileSync(
    cursorFile,
    JSON.stringify({
      bots: {
        [botId]: { next_turn_pos: 1, last_user_ts: minuteIso(firstTurn.userTs), last_turn_key: turnKey(firstTurn) },
      },
    }),
  );
  const failureLog = path.join(dir, "logs", "failures.jsonl");

  const cloudflareHtml = "<html><head><title>DNS points to prohibited IP</title></head><body>Error 1001</body></html>";
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString("utf8");
    if (req.method === "GET" && req.url.startsWith("/api/public/v2/observations")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ data: [] }));
      return;
    }
    if (req.method === "GET" && req.url === "/api/public/health") {
      res.writeHead(200, { "content-type": "application/json", server: "cloudflare", "cf-ray": "health-ray" });
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }
    if (req.method === "POST" && req.url === "/api/public/otel/v1/traces") {
      if (body === '{"resourceSpans":[]}') {
        res.writeHead(200, { "content-type": "application/json" });
        res.end("{}");
        return;
      }
      res.writeHead(409, { "content-type": "text/html", server: "cloudflare", "cf-ray": "test-ray" });
      res.end(cloudflareHtml);
      return;
    }
    res.writeHead(404);
    res.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const host = `http://127.0.0.1:${server.address().port}`;

  const publicKey = "pk-sim-dummy";
  const secretKey = "sk-sim-dummy";
  const auth = `Basic ${Buffer.from(`${publicKey}:${secretKey}`).toString("base64")}`;
  const args = [
    "--source", "staging",
    "--staging-dir", stagingDir,
    "--agents-dir", agentsDir,
    "--host", host,
    "--bot", botId,
    "--max-turns", "1",
    "--cursor-file", cursorFile,
    "--failure-log", failureLog,
  ];
  const env = { LANGFUSE_PUBLIC_KEY: publicKey, LANGFUSE_SECRET_KEY: secretKey };

  const failed = await runExport(args, env);
  assert.equal(failed.code, 1, failed.stderr);
  const { summary } = JSON.parse(failed.stdout);
  assert.equal(summary.failures.length, 1);
  const failure = summary.failures[0];
  const expectedTraceId = createHash("sha256").update(`grokbot:${botId}:1`).digest("hex").slice(0, 32);

  assert.equal(failure.kind, "export");
  assert.equal(failure.code, 409);
  assert.match(failure.data, /Error 1001/);
  assert.deepEqual(failure.trace_ids, [expectedTraceId]);
  assert.equal(failure.http_responses.length, 1);
  assert.equal(failure.http_responses[0].status, 409);
  assert.equal(failure.http_responses[0].headers.server, "cloudflare");
  assert.equal(failure.http_responses[0].headers["cf-ray"], "test-ray");
  assert.match(failure.http_responses[0].body, /Error 1001/);
  assert.equal(failure.request_ids["cf-ray"], "test-ray");
  assert.equal(failure.diagnostics.health.status, 200);
  assert.equal(failure.diagnostics.otel_empty_post.status, 200);
  assert.equal(JSON.stringify(failure).includes(secretKey), false);
  assert.equal(JSON.stringify(failure).includes(auth), false);

  const savedCursor = JSON.parse(fs.readFileSync(cursorFile, "utf-8"));
  assert.equal(savedCursor.bots[botId].next_turn_pos, 1, "failed batch must not advance cursor");
  assert.deepEqual(savedCursor.last_summary.failures, [failure]);

  const lines = fs.readFileSync(failureLog, "utf-8").trim().split("\n");
  assert.equal(lines.length, 1);
  assert.deepEqual(JSON.parse(lines[0]), failure);

  const dry = await runExport([...args, "--dry-run"], env);
  assert.equal(dry.code, 0, dry.stderr);
  assert.equal(fs.readFileSync(failureLog, "utf-8").trim().split("\n").length, 1, "dry-run must not append to failure log");
});
