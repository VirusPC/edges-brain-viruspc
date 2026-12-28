// Exclusive per-cursor export lock ("<cursorFile>.lock") so overlapping
// hourly runs cannot emit the same turn twice (Langfuse v4 does not dedupe).
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

const log = (m) => process.stderr.write(`${m}\n`);

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === "EPERM";
  }
}

function readLock(lockPath) {
  try {
    const data = JSON.parse(fs.readFileSync(lockPath, "utf-8"));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function lockAgeMs(lockPath, data, nowMs) {
  const started = Date.parse(data.started_at ?? "");
  if (Number.isFinite(started)) return Math.max(0, nowMs - started);
  try {
    return Math.max(0, nowMs - fs.statSync(lockPath).mtimeMs);
  } catch {
    return 0;
  }
}

function createLock(lockPath) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const fd = fs.openSync(lockPath, "wx");
  const record = { pid: process.pid, started_at: new Date().toISOString(), host: os.hostname() };
  try {
    fs.writeFileSync(fd, `${JSON.stringify(record)}\n`);
    fs.closeSync(fd);
  } catch (err) {
    try {
      fs.closeSync(fd);
    } catch {
      /* already closed */
    }
    fs.rmSync(lockPath, { force: true });
    throw err;
  }
  let released = false;
  return {
    release() {
      if (released) return;
      released = true;
      const current = readLock(lockPath);
      if (current.pid !== process.pid || current.started_at !== record.started_at) return;
      fs.rmSync(lockPath, { force: true });
    },
  };
}

/** Returns { release } when acquired, or null when a live, non-stale lock exists. */
export function acquireLock(lockPath, { staleMs = 120 * 60_000 } = {}) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return createLock(lockPath);
    } catch (err) {
      if (err?.code !== "EEXIST") throw err;
    }
    const existing = readLock(lockPath);
    const ageMs = lockAgeMs(lockPath, existing, Date.now());
    const pid = Number(existing.pid);
    if (isPidAlive(pid) && ageMs < staleMs) {
      log(`ERROR: export lock ${lockPath} held by live pid ${pid} on ${existing.host ?? "unknown"} since ${existing.started_at ?? "unknown"} (${Math.round(ageMs / 1000)}s old)`);
      return null;
    }
    log(`export lock ${lockPath} is stale (pid ${existing.pid ?? "unknown"}, age ${Math.round(ageMs / 1000)}s); removing and retaking`);
    fs.rmSync(lockPath, { force: true });
  }
  log(`ERROR: could not acquire export lock ${lockPath}`);
  return null;
}
