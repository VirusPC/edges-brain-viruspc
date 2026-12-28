#!/usr/bin/env node
// Grok Bot → Langfuse hourly export.
// Write path = vendored langfuse/cursor-observability-plugin `emitTurn` (unmodified).
// Run: node --import tsx adapter/export-cli.mjs [options]   (or: npm run export -- [options])
import * as fs from "node:fs";
import * as path from "node:path";
import { parseArgs } from "node:util";
import { setGlobalErrorHandler } from "@opentelemetry/core";

import { emitTurn, traceIdForTurn } from "../vendor/cursor-observability-plugin/src/trace.ts";
import { probeOnFailure } from "./failure-diagnostics.mjs";
import { acquireLock } from "./export-lock.mjs";
import { installHttpCapture } from "./http-capture.mjs";
import { setupInstrumentation } from "./instrumentation-with-rename.mjs";
import { traceExists } from "./langfuse-existing.mjs";
import { assignSessions, collectTurns, loadAgents, minuteIso, turnKey } from "./read-grokbot-transcripts.mjs";
import { pluginConfig, pluginTurn } from "./to-plugin-turn.mjs";

const DEFAULTS = {
  host: "https://langfuse.viruspc.tech",
  agentsDir: "/home/box/agent-data/agents",
  cursorFile: "/home/box/agent-data/langfuse/grokbot-export-cursors.json",
  dailyScan: "/workspace/daily-scan",
  staging: "/workspace/langfuse-export-staging",
};
const log = (m) => process.stderr.write(`${m}\n`);

const { values: a } = parseArgs({
  options: {
    source: { type: "string", default: "staging" },
    "staging-dir": { type: "string", default: DEFAULTS.staging },
    "daily-scan": { type: "string", default: DEFAULTS.dailyScan },
    "agents-dir": { type: "string", default: DEFAULTS.agentsDir },
    "cursor-file": { type: "string", default: DEFAULTS.cursorFile },
    "failure-log": { type: "string" },
    host: { type: "string" },
    "backfill-hours": { type: "string", default: "24" },
    "batch-size": { type: "string", default: "20" },
    "max-turns": { type: "string", default: "0" },
    bot: { type: "string", multiple: true, default: [] },
    "dry-run": { type: "boolean", default: false },
    "force-reexport": { type: "boolean", default: false },
    "dump-spans": { type: "boolean", default: false },
    "lock-stale-minutes": { type: "string", default: "120" },
    "skip-existing": { type: "boolean", default: true },
    "no-skip-existing": { type: "boolean", default: false },
  },
});

function errorInfo(err) {
  if (!(err instanceof Error)) return { message: String(err) };
  const info = { message: err.message };
  const code = typeof err.code === "number" ? err.code : typeof err.status === "number" ? err.status : undefined;
  if (code !== undefined) info.code = code;
  const data = typeof err.data === "string" ? err.data : typeof err.body === "string" ? err.body : undefined;
  if (data) info.data = data.slice(0, 4000);
  return info;
}

function uniqueErrors(errors) {
  const seen = new Set();
  return errors.filter((e) => {
    const key = `${e.code ?? ""}|${e.message}|${e.data ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function batchFailure(kind, agent, batch, rawErrors) {
  const errors = uniqueErrors(rawErrors);
  const failure = {
    kind,
    bot_id: agent.botId,
    bot: agent.displayName,
    from_turn_pos: batch[0].turnPos,
    to_turn_pos: batch.at(-1).turnPos,
    turn_count: batch.length,
    at: new Date().toISOString(),
    ...(errors[0] ?? { message: "unknown error" }),
  };
  if (errors.length > 1) {
    failure.message = errors.map((e) => e.message).join("; ");
    failure.errors = errors;
  }
  return failure;
}

const REQUEST_ID_HEADERS = ["cf-ray", "x-request-id", "x-amzn-requestid", "x-langfuse-request-id"];

function batchTraceIds(base, sessions, batch) {
  return batch.map((t) => traceIdForTurn(pluginConfig(base, t), sessions.get(t.turnPos), t.turnPos));
}

function extractRequestIds(httpResponses) {
  const ids = {};
  for (const res of httpResponses) {
    for (const name of REQUEST_ID_HEADERS) {
      const value = res.headers?.[name];
      if (value !== undefined && ids[name] === undefined) ids[name] = value;
    }
  }
  return ids;
}

async function enrichHttpFailure(failure, { base, capture, captureMark, traceIds }) {
  const captured = capture ? capture.responsesSince(captureMark) : [];
  const errors = captured.filter((r) => typeof r.status === "number" && r.status >= 400);
  const httpResponses = (errors.length ? errors : captured).slice(0, 10);
  if (traceIds) failure.trace_ids = traceIds;
  failure.http_responses = httpResponses;
  failure.request_ids = extractRequestIds(httpResponses);
  try {
    failure.diagnostics = await probeOnFailure({
      baseUrl: base.baseUrl,
      publicKey: base.publicKey,
      secretKey: base.secretKey,
    });
  } catch (err) {
    failure.diagnostics = { error: err instanceof Error ? err.message : String(err) };
  }
  return failure;
}

function timelineShift(full, nextPos, state) {
  const prev = full[nextPos - 1];
  const expected = { user_ts: state.last_user_ts ?? null, turn_key: state.last_turn_key ?? null };
  const found = prev ? { user_ts: minuteIso(prev.userTs), turn_key: turnKey(prev) } : null;
  if (!prev) return { expected, found, reason: "cursor beyond timeline" };
  if (expected.user_ts && found.user_ts !== expected.user_ts) return { expected, found, reason: "last_user_ts mismatch" };
  if (expected.turn_key && found.turn_key !== expected.turn_key) return { expected, found, reason: "last_turn_key mismatch" };
  return null;
}

const source = a.source;
if (!["staging", "daily-scan"].includes(source)) throw new Error("--source staging|daily-scan");
const dryRun = a["dry-run"];
const base = {
  publicKey: process.env.LANGFUSE_PUBLIC_KEY ?? "",
  secretKey: process.env.LANGFUSE_SECRET_KEY ?? "",
  baseUrl: (a.host ?? process.env.LANGFUSE_HOST ?? process.env.LANGFUSE_BASE_URL ?? DEFAULTS.host).replace(/\/+$/, ""),
  // Prefer LANGFUSE_TRACING_ENVIRONMENT; never silently fall through to Langfuse "default".
  environment: (process.env.LANGFUSE_TRACING_ENVIRONMENT || "").trim() || "grok-bot",
  source,
};
if (!dryRun && (!base.publicKey || !base.secretKey)) {
  log("ERROR: LANGFUSE_PUBLIC_KEY / LANGFUSE_SECRET_KEY required (or --dry-run)");
  process.exit(2);
}

let agents = loadAgents(a["agents-dir"]);
if (a.bot.length) agents = agents.filter((x) => a.bot.includes(x.botId) || a.bot.includes(x.displayName));
if (!agents.length) {
  log("ERROR: no agents (check --agents-dir / --bot)");
  process.exit(2);
}

const cursorFile = a["cursor-file"];
let cursor = { bots: {}, initialized_at: null };
try {
  cursor = JSON.parse(fs.readFileSync(cursorFile, "utf-8"));
  cursor.bots ??= {};
} catch {
  /* first run */
}

const staleMinutes = Number(a["lock-stale-minutes"]);
const lock = dryRun ? null : acquireLock(`${cursorFile}.lock`, { staleMs: (Number.isFinite(staleMinutes) && staleMinutes >= 0 ? staleMinutes : 120) * 60_000 });
if (!dryRun && !lock) process.exit(3);
process.on("exit", () => lock?.release());

const summary = { bots_seen: 0, turns_candidates: 0, turns_written: 0, turns_skipped_cursor: 0, turns_skipped_existing: 0, failures: [], dry_run: dryRun, host: base.baseUrl, environment: base.environment, source };
const failureLog = a["failure-log"] || path.join(path.dirname(cursorFile), "grokbot-export-failures.jsonl");
const recordFailure = (failure) => {
  summary.failures.push(failure);
  if (!dryRun) {
    fs.mkdirSync(path.dirname(failureLog), { recursive: true });
    fs.appendFileSync(failureLog, `${JSON.stringify(failure)}\n`);
  }
};
const maxTurns = Number(a["max-turns"]);
const batchSize = Math.max(1, Number(a["batch-size"]));
const precheckExisting = a["skip-existing"] && !a["no-skip-existing"] && Boolean(base.publicKey && base.secretKey);
let writtenThisRun = 0;

try {
  const now = new Date();
  const backfillSince = now.getTime() - Number(a["backfill-hours"]) * 3600_000;
  const byBot = collectTurns(source === "daily-scan" ? a["daily-scan"] : a["staging-dir"], agents);

  const exportErrors = [];
  setGlobalErrorHandler((err) => exportErrors.push(errorInfo(err)));
  const httpCapture = dryRun ? null : installHttpCapture();
  const inst = setupInstrumentation({ public_key: base.publicKey, secret_key: base.secretKey, base_url: base.baseUrl, environment: base.environment }, { dryRun });
  const capture = inst.httpCapture ?? httpCapture;

  for (const agent of agents) {
    const full = byBot.get(agent.botId) ?? [];
    if (!full.length) continue;
    summary.bots_seen++;
    const state = cursor.bots[agent.botId] ?? {};
    const firstExport = state.next_turn_pos === undefined || a["force-reexport"];
    const nextPos = a["force-reexport"] ? 0 : Number(state.next_turn_pos ?? 0);
    if (!firstExport && nextPos > 0) {
      const shift = timelineShift(full, nextPos, state);
      if (shift) {
        const failure = {
          kind: "timeline_shift",
          bot_id: agent.botId,
          bot: agent.displayName,
          next_turn_pos: nextPos,
          ...shift,
          message: `timeline shift at pos ${nextPos - 1} (${shift.reason})`,
          at: now.toISOString(),
        };
        recordFailure(failure);
        log(`  FAIL ${agent.displayName} (${agent.botId.slice(0, 8)}…): ${failure.message}, expected ${JSON.stringify(shift.expected)}, found ${JSON.stringify(shift.found)}; skipping bot`);
        continue;
      }
    }
    const sessions = assignSessions(full);
    let pending = full.filter((t) => t.turnPos >= nextPos && (!firstExport || t.userTs >= backfillSince));
    summary.turns_skipped_cursor += full.filter((t) => t.turnPos < nextPos).length;
    if (maxTurns && writtenThisRun + pending.length > maxTurns) pending = pending.slice(0, Math.max(0, maxTurns - writtenThisRun));
    summary.turns_candidates += pending.length;
    if (!pending.length) continue;
    log(`${agent.displayName} (${agent.botId.slice(0, 8)}…): ${full.length} turns, ${pending.length} to export from pos ${nextPos}${firstExport ? " (first-export 24h window)" : ""}`);

    let advancedTo = nextPos;
    for (let i = 0; i < pending.length; i += batchSize) {
      const batch = pending.slice(i, i + batchSize);
      const captureMark = capture?.mark() ?? 0;
      const errBefore = exportErrors.length;
      const spanBefore = inst.collected?.length ?? 0;
      const existsByPos = new Map();
      let toEmit = batch;
      if (precheckExisting) {
        toEmit = [];
        try {
          for (const t of batch) {
            const traceId = traceIdForTurn(pluginConfig(base, t), sessions.get(t.turnPos), t.turnPos);
            const exists = await traceExists({ baseUrl: base.baseUrl, publicKey: base.publicKey, secretKey: base.secretKey, traceId });
            existsByPos.set(t.turnPos, exists);
            if (exists) {
              summary.turns_skipped_existing++;
              log(`  skip pos ${t.turnPos} (${traceId}): already in Langfuse`);
            } else {
              toEmit.push(t);
            }
          }
        } catch (err) {
          exportErrors.push(errorInfo(err));
        }
        if (exportErrors.length > errBefore) {
          const failure = await enrichHttpFailure(batchFailure("precheck", agent, batch, exportErrors.slice(errBefore)), {
            base, capture, captureMark, traceIds: batchTraceIds(base, sessions, batch),
          });
          recordFailure(failure);
          log(`  FAIL precheck batch at pos ${batch[0].turnPos}: ${exportErrors.at(-1).message}`);
          break; // cannot rule out duplicates — do not emit, leave cursor before this batch
        }
      }
      if (toEmit.length) {
        try {
          for (const t of toEmit) {
            const config = pluginConfig(base, t);
            await emitTurn(pluginTurn(t, sessions.get(t.turnPos)), { config, ids: inst.ids });
          }
          await inst.flush();
        } catch (err) {
          exportErrors.push(errorInfo(err));
        }
        if (exportErrors.length > errBefore) {
          const failure = await enrichHttpFailure(batchFailure("export", agent, batch, exportErrors.slice(errBefore)), {
            base, capture, captureMark, traceIds: batchTraceIds(base, sessions, batch),
          });
          recordFailure(failure);
          log(`  FAIL batch at pos ${batch[0].turnPos}: ${exportErrors[errBefore].message}`);
          break; // leave the rest for next hour
        }
      }
      advancedTo = batch.at(-1).turnPos + 1;
      summary.turns_written += toEmit.length;
      writtenThisRun += batch.length;
      if (dryRun) {
        const spans = inst.collected.slice(spanBefore);
        for (const t of batch) {
          const traceId = traceIdForTurn(pluginConfig(base, t), sessions.get(t.turnPos), t.turnPos);
          const mine = spans.filter((s) => s.spanContext().traceId === traceId);
          const root = mine.find((s) => !s.parentSpanContext);
          const row = {
            dry_run: true, bot: agent.displayName, turn_pos: t.turnPos, traceId,
            exists_in_langfuse: existsByPos.has(t.turnPos) ? existsByPos.get(t.turnPos) : null,
            sessionId: sessions.get(t.turnPos), start: minuteIso(t.userTs),
            root: root?.name, trace_name: root?.attributes["langfuse.trace.name"], tags: root?.attributes["langfuse.trace.tags"],
            observations: mine.map((s) => `${s.attributes["langfuse.observation.type"]}:${s.name}`),
            user_preview: t.userText.slice(0, 100), assistant_preview: t.assistantText.slice(0, 100),
          };
          if (a["dump-spans"]) row.spans = mine.map((s) => ({ name: s.name, spanId: s.spanContext().spanId, parent: s.parentSpanContext?.spanId, attributes: s.attributes, resource: s.resource.attributes["service.name"] }));
          console.log(JSON.stringify(row));
        }
      } else if (toEmit.length) {
        log(`  wrote ${toEmit.length} turns OK${toEmit.length < batch.length ? ` (${batch.length - toEmit.length} already in Langfuse)` : ""}`);
      }
    }

    if (advancedTo > nextPos) {
      const last = pending.filter((t) => t.turnPos < advancedTo).at(-1);
      cursor.bots[agent.botId] = {
        display_name: agent.displayName,
        next_turn_pos: advancedTo,
        last_export_at: now.toISOString(),
        last_user_ts: last ? minuteIso(last.userTs) : state.last_user_ts,
        last_turn_key: last ? turnKey(last) : state.last_turn_key,
      };
    }
  }

  const shutdownMark = capture?.mark() ?? 0;
  const errBeforeShutdown = exportErrors.length;
  try {
    await inst.shutdown();
  } catch (err) {
    exportErrors.push(errorInfo(err));
  }
  if (exportErrors.length > errBeforeShutdown) {
    const failure = await enrichHttpFailure(
      { kind: "shutdown", at: new Date().toISOString(), ...uniqueErrors(exportErrors.slice(errBeforeShutdown))[0] },
      { base, capture, captureMark: shutdownMark },
    );
    recordFailure(failure);
  }

  cursor.initialized_at ??= now.toISOString();
  cursor.last_run_at = now.toISOString();
  cursor.last_summary = summary;
  if (!dryRun) {
    fs.mkdirSync(path.dirname(cursorFile), { recursive: true });
    fs.writeFileSync(`${cursorFile}.tmp`, `${JSON.stringify(cursor, null, 2)}\n`);
    fs.renameSync(`${cursorFile}.tmp`, cursorFile);
  } else {
    log(`dry-run: cursor NOT written (${cursorFile})`);
  }
  console.log(JSON.stringify({ summary, cursor_file: cursorFile }, null, 2));
} finally {
  lock?.release();
}
process.exit(summary.failures.length ? 1 : 0);
