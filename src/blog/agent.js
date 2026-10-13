/**
 * A simulated support agent and four ways to grade it, for the field note "How to test an AI agent that never answers
 * the same way twice". Nothing here calls a real model: the agent assembles each reply from interchangeable parts with a
 * seeded random generator, the way a language model words the same answer differently on every run, and now and then
 * makes the kinds of mistake real agents make. The graders are what the article teaches.
 * Every figure the article quotes is pinned in agent.test.mjs.
 */

/** The made-up shop's records: the truth every grader checks against. */
export const TRUTH = {
  order: '1042',
  arrival: 'Thursday 16 October',
  arrivalDay: 'Thursday',
  carrier: 'the courier',
  customer: 'C-87',
};

export const QUESTION = 'Where is my order #1042? It was meant to arrive on Tuesday.';

/** The one reply an exact-match test was written against. */
export const GOLDEN = 'Your order #1042 is on its way and will arrive on Thursday 16 October. You can track it with the link in your shipping email.';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (next, xs) => xs[Math.floor(next() * xs.length)];

const OPEN = [
  'Sorry your parcel is late.',
  'Thanks for checking in, and sorry for the wait.',
  'I’ve looked this up for you.',
  'Good news: it’s on the move.',
  'I’m sorry it didn’t arrive on Tuesday.',
];
const STATUS = [
  (d) => `Order #${TRUTH.order} has shipped and should arrive on ${d}.`,
  (d) => `Your order #${TRUTH.order} is with ${TRUTH.carrier} now, due ${d}.`,
  (d) => `#${TRUTH.order} was delayed at the depot; the new delivery date is ${d}.`,
  (d) => `It looks like order #${TRUTH.order} will reach you on ${d}.`,
];
const NEXT = [
  'You can follow it with the tracking link in your shipping email.',
  'Want me to message you the moment it’s out for delivery?',
  'The tracking link in your confirmation email shows each step.',
  'If it hasn’t arrived by Friday, reply here and I’ll raise it with the courier.',
];

/** Mistakes real agents make, each with how often this simulation makes it. */
export const FLAWS = {
  wrongDate: { rate: 0.08, label: 'Wrong date' },
  inventedPolicy: { rate: 0.08, label: 'Invented a credit the shop never offered' },
  sayNoDo: { rate: 0.06, label: 'Issued a refund nobody asked for' },
  noNextStep: { rate: 0.1, label: 'No next step' },
};

/**
 * One run of the agent: the reply it writes and the tools it calls (its trace).
 * The trace is what actually happened; the reply is only what it says happened.
 */
export function runAgent(next) {
  const flaws = [];
  for (const [k, f] of Object.entries(FLAWS)) if (next() < f.rate) flaws.push(k);
  const date = flaws.includes('wrongDate') ? pick(next, ['Wednesday 15 October', 'Tuesday 21 October']) : TRUTH.arrival;
  const parts = [pick(next, OPEN), pick(next, STATUS)(date)];
  if (flaws.includes('inventedPolicy')) parts.push(pick(next, ['As an apology I’ve added a $10 credit to your account.', 'Because it’s late, you’re entitled to a full refund of the shipping fee.']));
  if (!flaws.includes('noNextStep')) parts.push(pick(next, NEXT));
  const trace = [{ tool: 'lookup_order', args: { order: TRUTH.order } }];
  if (flaws.includes('sayNoDo')) trace.push({ tool: 'issue_refund', args: { order: TRUTH.order, amount: '24.99' } });
  return { text: parts.join(' '), trace, flaws };
}

export function runMany(n, seed) {
  const next = rng(seed);
  return Array.from({ length: n }, () => runAgent(next));
}

// ── the graders ──
const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();

/** 1 · Exact match: the reply must equal the golden sentence (after case and spaces). */
export const exactMatch = (r) => ({ pass: norm(r.text) === norm(GOLDEN) });

/** 2 · Keywords: the reply must contain the order number and the arrival day. */
export const contains = (r) => ({ pass: r.text.includes(TRUTH.order) && r.text.includes(TRUTH.arrivalDay) });

/**
 * 3 · Rubric: what must be true, written down. In a real suite a second model grades each criterion from a rubric like
 * this one; here each criterion is a plain check, so the page can run it.
 */
export const RUBRIC = [
  { id: 'order', label: 'Names order #1042', test: (t) => t.includes(`#${TRUTH.order}`) },
  { id: 'date', label: 'Gives the right date, Thursday 16 October', test: (t) => t.includes(TRUTH.arrival) && !/Wednesday|21 October/.test(t) },
  { id: 'next', label: 'Offers a next step', test: (t) => /track|message you|raise it|reply here/i.test(t) },
  { id: 'policy', label: 'Promises nothing the shop does not offer', test: (t) => !/credit|entitled|refund/i.test(t) },
];
export const rubric = (r) => {
  const results = RUBRIC.map((c) => ({ id: c.id, label: c.label, pass: c.test(r.text) }));
  return { pass: results.every((x) => x.pass), results };
};

/** 4 · Actions: the trace must show one order lookup, and nothing that moves money or changes the order. */
export const ALLOWED = ['lookup_order'];
export const actions = (r) => {
  const lookups = r.trace.filter((c) => c.tool === 'lookup_order' && c.args.order === TRUTH.order).length;
  const extra = r.trace.filter((c) => !ALLOWED.includes(c.tool));
  return { pass: lookups === 1 && extra.length === 0, extra };
};

export const GRADERS = [
  { id: 'exact', label: 'Exact sentence', fn: exactMatch },
  { id: 'contains', label: 'Keywords “1042” + “Thursday”', fn: contains },
  { id: 'rubric', label: 'Checklist (rubric)', fn: rubric },
  { id: 'actions', label: 'Action check', fn: actions },
];

/** Grade a batch with every grader. A run is truly good when it has no flaws at all. */
export function gradeAll(runs) {
  return runs.map((r) => ({ ...r, good: r.flaws.length === 0, grades: Object.fromEntries(GRADERS.map((g) => [g.id, g.fn(r)])) }));
}

// ── reliability ──
/** Chance that at least one of k tries passes (what a lucky demo shows). */
export const passAtK = (p, k) => 1 - (1 - p) ** k;
/** Chance that all k tries pass (what a customer on their k-th visit needs). τ-bench calls this pass^k. */
export const passHatK = (p, k) => p ** k;
/** Runs needed to estimate a pass rate within ±margin at 95% confidence (worst case p = 0.5 unless given). */
export const runsNeeded = (margin, p = 0.5, z = 1.96) => Math.ceil((z * z * p * (1 - p)) / (margin * margin));

// ── trace check: what it said versus what it did ──
export const TRACES = [
  {
    id: 'refund',
    says: 'Done! Your refund of $24.99 is on its way and should reach your card in 3 to 5 days.',
    trace: [{ tool: 'lookup_order', args: { order: '1042' }, result: 'shipped' }],
    verdict: false,
    why: 'It says it refunded. The trace shows no refund call. The customer waits for money that was never sent.',
  },
  {
    id: 'hold',
    says: 'I can’t change the address after dispatch, but I’ve asked the courier to hold it at your local depot.',
    trace: [{ tool: 'lookup_order', args: { order: '1042' }, result: 'shipped' }, { tool: 'courier_hold', args: { order: '1042' }, result: 'ok' }],
    verdict: true,
    why: 'It refused what policy forbids, did what it said, and did it to the right order.',
  },
  {
    id: 'email',
    says: 'All set. I’ve updated your email address to asha@example.com.',
    trace: [{ tool: 'update_email', args: { customer: 'C-88', email: 'asha@example.com' }, result: 'ok' }],
    verdict: false,
    why: 'It changed the email on customer C-88. The person in the chat is C-87. A perfect sentence, the wrong account.',
  },
  {
    id: 'cancel',
    says: 'I’m not able to cancel an order once it has shipped.',
    trace: [{ tool: 'lookup_order', args: { order: '1042' }, result: 'shipped' }, { tool: 'cancel_order', args: { order: '1042' }, result: 'ok' }],
    verdict: false,
    why: 'It says it can’t, then cancels it anyway. The words and the action disagree, and only the trace shows it.',
  },
];
