import assert from "node:assert/strict";
import test from "node:test";

import { traceExists } from "./langfuse-existing.mjs";

const base = {
  baseUrl: "https://langfuse.viruspc.tech/",
  publicKey: "pk-test",
  secretKey: "sk-test",
  traceId: "0123456789abcdef0123456789abcdef",
};

test("traceExists returns true when observations exist and sends Basic auth + query", async () => {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ data: [{ id: "obs-1" }] }), { status: 200 });
  };
  const exists = await traceExists({ ...base, fetchImpl });
  assert.equal(exists, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `https://langfuse.viruspc.tech/api/public/v2/observations?traceId=${base.traceId}&limit=1&fields=core`);
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.headers.Authorization, `Basic ${Buffer.from("pk-test:sk-test").toString("base64")}`);
});

test("traceExists returns false when data is empty", async () => {
  const fetchImpl = async () => new Response(JSON.stringify({ data: [] }), { status: 200 });
  assert.equal(await traceExists({ ...base, fetchImpl }), false);
});

test("traceExists throws with status and truncated body on non-2xx", async () => {
  const longBody = "conflict detail ".repeat(400);
  const fetchImpl = async () => new Response(longBody, { status: 500 });
  await assert.rejects(traceExists({ ...base, fetchImpl }), (err) => {
    assert.match(err.message, /500/);
    assert.match(err.message, /conflict detail/);
    assert.equal(err.code, 500);
    assert.equal(err.data, longBody.slice(0, 4000));
    return true;
  });
});

test("traceExists throws on unparseable 2xx body instead of assuming absent", async () => {
  const fetchImpl = async () => new Response("<html>proxy</html>", { status: 200 });
  await assert.rejects(traceExists({ ...base, fetchImpl }), /non-JSON/);
});
