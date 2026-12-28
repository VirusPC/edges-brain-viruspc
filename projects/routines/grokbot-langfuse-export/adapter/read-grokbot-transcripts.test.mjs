import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import test from "node:test";

import { collectTurns, dedupeTurns, minuteIso, rowsToTurns, turnKey } from "./read-grokbot-transcripts.mjs";

const userRow = (text, ts = "2026-10-22T10:07:00") => ({
  role: "user",
  _ts: ts,
  message: { content: [{ type: "text", text: `<user_query>${text}</user_query>` }] },
});
const assistantRow = (text, tools = []) => ({
  role: "assistant",
  message: { content: [{ type: "text", text }, ...tools.map((name) => ({ type: "tool_use", name }))] },
});

test("dedupeTurns keeps first slot and picks the reply-bearing duplicate", () => {
  const rows = [
    userRow("hello"),
    userRow("hello"),
    userRow("hello"),
    assistantRow("hi there", ["Read", "Read"]),
    userRow("next question", "2026-10-22T10:09:00"),
    assistantRow("next answer"),
  ];
  const turns = rowsToTurns("bot-1", "Bot 1", rows);
  assert.equal(turns.length, 4);
  assert.deepEqual(turns.slice(0, 3).map((t) => t.assistantText), ["", "", "hi there"]);

  const deduped = dedupeTurns(turns);
  deduped.forEach((t, i) => (t.turnPos = i));

  assert.equal(deduped.length, 2);
  assert.deepEqual(deduped.map((t) => t.turnPos), [0, 1]);
  assert.equal(deduped[0].userText, "hello");
  assert.equal(deduped[0].assistantText, "hi there");
  assert.deepEqual(deduped[0].toolNames, ["Read"]);
  assert.equal(deduped[0].userTs, turns[0].userTs);
  assert.equal(deduped[1].userText, "next question");
  assert.equal(turns[0].assistantText, "", "input turns are not mutated");
});

test("dedupeTurns keeps an existing reply and preserves positions across duplicates", () => {
  const ts = Date.UTC(2026, 9, 22, 2, 7);
  const sorted = [
    { botId: "b", displayName: "B", turnPos: 0, userTs: ts, userText: "a", assistantText: "first reply", toolNames: ["Grep"] },
    { botId: "b", displayName: "B", turnPos: 0, userTs: ts, userText: "a", assistantText: "second reply", toolNames: ["Read"] },
    { botId: "b", displayName: "B", turnPos: 0, userTs: ts + 60_000, userText: "b", assistantText: "", toolNames: [] },
    { botId: "b", displayName: "B", turnPos: 0, userTs: ts + 60_000, userText: "b", assistantText: "", toolNames: [] },
    { botId: "b", displayName: "B", turnPos: 0, userTs: ts + 120_000, userText: "c", assistantText: "third", toolNames: [] },
  ];
  const deduped = dedupeTurns(sorted);
  deduped.forEach((t, i) => (t.turnPos = i));
  assert.equal(deduped.length, 3);
  assert.deepEqual(deduped.map((t) => [t.turnPos, t.userText, t.assistantText]), [
    [0, "a", "first reply"],
    [1, "b", ""],
    [2, "c", "third"],
  ]);
  assert.deepEqual(deduped[0].toolNames, ["Grep"]);
});

test("collectTurns numbers deduped turns identically to the old first-seen filter", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "grokbot-collect-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const lines = [
    userRow("repeat"),
    userRow("repeat"),
    assistantRow("the reply"),
    userRow("after", "2026-10-22T10:08:00"),
  ].map((r) => JSON.stringify(r));
  fs.writeFileSync(path.join(dir, "bot-1.jsonl"), `${lines.join("\n")}\n`);

  const turns = collectTurns(dir, [{ botId: "bot-1", displayName: "Bot 1" }]).get("bot-1");
  assert.deepEqual(turns.map((x) => [x.turnPos, x.userText, x.assistantText]), [
    [0, "repeat", "the reply"],
    [1, "after", ""],
  ]);
});

test("turnKey is stable within a minute and across >500-char suffixes, and changes with minute or prefix", () => {
  const baseMs = Date.UTC(2026, 9, 22, 2, 7, 10, 123);
  const longText = "x".repeat(500);
  const k1 = turnKey({ userTs: baseMs, userText: `${longText} tail A` });
  const k2 = turnKey({ userTs: baseMs + 49_000, userText: `${longText} tail B` });
  assert.match(k1, /^[0-9a-f]{16}$/);
  assert.equal(k1, k2);
  assert.equal(k1, turnKey({ userTs: baseMs, userText: `${longText} tail A` }));
  assert.notEqual(k1, turnKey({ userTs: baseMs + 60_000, userText: `${longText} tail A` }));
  assert.notEqual(k1, turnKey({ userTs: baseMs, userText: `y${longText.slice(1)} tail A` }));
  assert.equal(minuteIso(baseMs + 49_000), minuteIso(baseMs));
});
