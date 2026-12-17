import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import test from "node:test";

import { acquireLock } from "./export-lock.mjs";

const STALE_MS = 120 * 60_000;

function tempLock(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "grokbot-export-lock-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return path.join(dir, "nested", "cursor.json.lock");
}

test("acquireLock writes owner record, refuses a live lock, and release removes it", (t) => {
  const lockPath = tempLock(t);
  const first = acquireLock(lockPath, { staleMs: STALE_MS });
  assert.ok(first);
  const record = JSON.parse(fs.readFileSync(lockPath, "utf-8"));
  assert.equal(record.pid, process.pid);
  assert.equal(record.host, os.hostname());
  assert.ok(Number.isFinite(Date.parse(record.started_at)));

  assert.equal(acquireLock(lockPath, { staleMs: STALE_MS }), null);
  assert.ok(fs.existsSync(lockPath), "refused acquire leaves existing lock intact");

  first.release();
  assert.equal(fs.existsSync(lockPath), false);
  first.release();

  const second = acquireLock(lockPath, { staleMs: STALE_MS });
  assert.ok(second);
  second.release();
});

test("acquireLock takes over a lock whose pid is dead", (t) => {
  const lockPath = tempLock(t);
  const first = acquireLock(lockPath, { staleMs: STALE_MS });
  first.release();

  const child = spawnSync(process.execPath, ["-e", "process.exit(0)"]);
  fs.writeFileSync(lockPath, JSON.stringify({ pid: child.pid, started_at: new Date().toISOString(), host: "test" }));

  const retaken = acquireLock(lockPath, { staleMs: STALE_MS });
  assert.ok(retaken);
  assert.equal(JSON.parse(fs.readFileSync(lockPath, "utf-8")).pid, process.pid);
  retaken.release();
});

test("acquireLock takes over a live-pid lock older than staleMs", (t) => {
  const lockPath = tempLock(t);
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const old = new Date(Date.now() - 3 * 3600_000).toISOString();
  fs.writeFileSync(lockPath, JSON.stringify({ pid: process.pid, started_at: old, host: "test" }));

  assert.equal(acquireLock(lockPath, { staleMs: 4 * 3600_000 }), null);
  const retaken = acquireLock(lockPath, { staleMs: STALE_MS });
  assert.ok(retaken);
  assert.notEqual(JSON.parse(fs.readFileSync(lockPath, "utf-8")).started_at, old);
  retaken.release();
});

test("release does not remove a lock now owned by another process", (t) => {
  const lockPath = tempLock(t);
  const lock = acquireLock(lockPath, { staleMs: STALE_MS });
  fs.writeFileSync(lockPath, JSON.stringify({ pid: process.pid + 1, started_at: new Date().toISOString(), host: "other" }));
  lock.release();
  assert.equal(JSON.parse(fs.readFileSync(lockPath, "utf-8")).host, "other");
});
