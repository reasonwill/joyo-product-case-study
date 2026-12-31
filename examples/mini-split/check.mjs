import assert from 'node:assert/strict';
import {baseline, fixed} from './sample.mjs';

// A reviewer owns these expectations. Neither implementation supplies its own score.
const category = {core: 35, data: 20, outputClarity: 20, stability: 15, dataMinimization: 10};
const fixture = {total: 1000, members: ['A', 'B', 'C']};
const amounts = result => result.shares.map(share => share.amount);
const sum = list => list.reduce((total, n) => total + n, 0);
const tests = [
  {id: 'even', category: 'core', weight: 10, severity: 'P0', expected: [300, 300, 300],
    observe: run => amounts(run({total: 900, members: fixture.members}))},
  {id: 'remainder', category: 'core', weight: 20, severity: 'P0', expected: [334, 333, 333],
    observe: run => amounts(run(fixture))},
  {id: 'single', category: 'core', weight: 5, severity: 'P0', expected: [123],
    observe: run => amounts(run({total: 123, members: ['A']}))},
  {id: 'conservation', category: 'data', weight: 10, severity: 'P0', expected: [0, 1, 2, 1000, 1001],
    observe: run => [0, 1, 2, 1000, 1001].map(total => sum(amounts(run({total, members: fixture.members}))))},
  {id: 'whole-and-fair', category: 'data', weight: 10, severity: 'P0', expected: true,
    observe: run => [0, 1, 2, 1000, 1001].every(total => {
      const a = amounts(run({total, members: fixture.members}));
      return a.every(Number.isSafeInteger) && Math.max(...a) - Math.min(...a) <= 1;
    })},
  {id: 'receipt-labels', category: 'outputClarity', weight: 10, severity: 'P1',
    expected: {currency: 'TWD', total: 1000, names: ['A', 'B', 'C']},
    observe: run => { const r = run(fixture); return {currency: r.currency, total: r.total, names: r.shares.map(x => x.name)}; }},
  {id: 'extra-recipient', category: 'outputClarity', weight: 10, severity: 'P1',
    expected: [{name: 'A', units: 1}], observe: run => run(fixture).extraUnits},
  {id: 'invalid-input', category: 'stability', weight: 10, severity: 'P1', expected: [true, true, true, true, true],
    observe: run => [
      {total: -1, members: ['A']}, {total: 0.5, members: ['A']},
      {total: 3, members: []}, {total: 3, members: ['A', 'A']}, {total: 6, members: ['A', , 'C']},
    ].map(input => { try { run(input); return false; } catch { return true; } })},
  {id: 'deterministic-no-mutation', category: 'stability', weight: 5, severity: 'P1', expected: true,
    observe: run => {
      const input = {total: 1000, members: ['A', 'B', 'C']};
      const before = JSON.stringify(input), first = JSON.stringify(run(input));
      return first === JSON.stringify(run(input)) && before === JSON.stringify(input);
    }},
  {id: 'minimal-output', category: 'dataMinimization', weight: 10, severity: 'P1',
    expected: ['currency', 'extraUnits', 'shares', 'total'],
    observe: run => Object.keys(run({...fixture, syntheticPrivateNote: 'DO NOT RETURN'})).sort()},
];

function assess(name, implementation) {
  const scores = Object.fromEntries(Object.keys(category).map(key => [key, 0]));
  const evidence = tests.map(({id, category, weight, severity, expected, observe}) => {
    let actual, passed;
    try { actual = observe(implementation); assert.deepEqual(actual, expected); passed = true; }
    catch (error) { actual ??= {error: error.message}; passed = false; }
    if (passed) scores[category] += weight;
    return {id, category, weight, expected, actual, status: passed ? 'pass' : 'fail', severity: passed ? null : severity};
  });
  const score = sum(Object.values(scores));
  const blocking = evidence.filter(row => ['P0', 'P1'].includes(row.severity)).map(row => row.id);
  return {name, score, scores, blocking, gatePassed: score >= 91 && blocking.length === 0, evidence};
}

for (const [name, max] of Object.entries(category)) {
  assert.equal(sum(tests.filter(t => t.category === name).map(t => t.weight)), max);
}
const before = assess('baseline', baseline), after = assess('fixed', fixed);
console.log(JSON.stringify({
  scope: 'Fictional local whole-unit split function and output contract only. No mobile, visual UI, production privacy or infrastructure coverage.',
  weights: category, gate: {minimum: 91, blocking: ['P0', 'P1']}, before, after,
}, null, 2));
assert.equal(before.gatePassed, false);
assert.equal(after.gatePassed, true);
assert.ok(before.blocking.includes('conservation'));
assert.equal(after.score, 100);
