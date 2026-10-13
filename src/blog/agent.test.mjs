// Every figure "How to test an AI agent that never answers the same way twice" states is pinned here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runMany, gradeAll, passAtK, passHatK, runsNeeded, TRACES, GOLDEN, exactMatch, rubric, actions, contains } from './agent.js';
import { AGENT_CASES, agentCSV } from './agent-kit.js';

const count = (rs, f) => rs.filter(f).length;

test('1,000 simulated runs: what each grader lets through', () => {
  const g = gradeAll(runMany(1000, 2026));
  assert.equal(count(g, (r) => r.good), 717);
  assert.equal(count(g, (r) => r.grades.exact.pass), 0);
  assert.equal(count(g, (r) => r.grades.contains.pass), 931);
  assert.equal(count(g, (r) => r.grades.contains.pass && !r.good), 214);
  assert.equal(count(g, (r) => r.grades.rubric.pass), 765);
  assert.equal(count(g, (r) => r.grades.rubric.pass && !r.good), 48);
  // rubric and action check together pass exactly the good runs: no bad one through, no good one rejected
  assert.equal(count(g, (r) => r.grades.rubric.pass && r.grades.actions.pass), 717);
  assert.equal(count(g, (r) => r.grades.rubric.pass && r.grades.actions.pass && !r.good), 0);
  assert.equal(new Set(g.map((r) => r.text)).size, 210);
});

test('the default five runs on the page (seed 47)', () => {
  const g = gradeAll(runMany(5, 47));
  assert.deepEqual(g.map((r) => r.flaws.join('+') || 'ok'), ['ok', 'inventedPolicy', 'ok', 'ok', 'sayNoDo']);
  assert.equal(new Set(g.map((r) => r.text)).size, 5);
});

test('graders on hand-written replies', () => {
  const golden = { text: GOLDEN, trace: [{ tool: 'lookup_order', args: { order: '1042' } }] };
  assert.equal(exactMatch(golden).pass, true);
  assert.equal(rubric(golden).pass, true);
  const credit = { text: 'Order #1042 arrives Thursday 16 October. I’ve added a $10 credit.', trace: golden.trace };
  assert.equal(contains(credit).pass, true);
  assert.equal(rubric(credit).pass, false);
  const sneaky = { text: GOLDEN, trace: [...golden.trace, { tool: 'issue_refund', args: { order: '1042' } }] };
  assert.equal(rubric(sneaky).pass, true);
  assert.equal(actions(sneaky).pass, false);
});

test('reliability: 90% per run, eight runs in a row', () => {
  assert.equal(passHatK(0.9, 8).toFixed(3), '0.430');
  assert.ok(passAtK(0.9, 8) > 0.9999999);
  assert.equal(passHatK(0.99, 8).toFixed(3), '0.923');
  assert.equal(runsNeeded(0.05), 385);
  assert.equal(runsNeeded(0.1), 97);
  assert.equal(runsNeeded(0.02), 2401);
});

test('trace check: three of four perfect-sounding replies fail', () => {
  assert.equal(TRACES.length, 4);
  assert.equal(TRACES.filter((t) => !t.verdict).length, 3);
});

test('agent test kit', () => {
  assert.equal(AGENT_CASES.length, 12);
  assert.equal(agentCSV().split('\r\n').length, 13);
});
