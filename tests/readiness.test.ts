import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, score, encode, decode, bandFor } from '../src/lib/readiness.ts';

const all = (v: number) => Object.fromEntries(QUESTIONS.map((q) => [q.id, v]));

test('18 questions, three per signal', () => {
  assert.equal(QUESTIONS.length, 18);
  const counts = QUESTIONS.reduce<Record<string, number>>((m, q) => ((m[q.signal] = (m[q.signal] ?? 0) + 1), m), {});
  assert.deepEqual(Object.values(counts), [3, 3, 3, 3, 3, 3]);
});

test('all top answers score 100 and Ready', () => {
  const r = score(all(3));
  assert.equal(r.overall, 100);
  assert.equal(r.band.name, 'Ready');
  assert.deepEqual(r.weakest, []);
});

test('no answers score 0 and Exposed', () => {
  const r = score({});
  assert.equal(r.overall, 0);
  assert.equal(r.band.name, 'Exposed');
  assert.equal(r.answered, 0);
  assert.equal(r.weakest.length, 3);
});

test('weakest signals are the lowest scoring, at most three', () => {
  const a = all(3);
  a.q13 = 0; a.q14 = 0; a.q15 = 0; // cost
  a.q7 = 1; // definitions
  const r = score(a);
  assert.equal(r.weakest[0], 'cost');
  assert.ok(r.weakest.length <= 3);
});

test('out-of-range answers are clamped', () => {
  assert.equal(score(all(9)).overall, 100);
  assert.equal(score(all(-4)).overall, 0);
});

test('bands at boundaries', () => {
  assert.equal(bandFor(80).name, 'Ready');
  assert.equal(bandFor(79).name, 'Workable');
  assert.equal(bandFor(55).name, 'Workable');
  assert.equal(bandFor(30).name, 'Fragile');
  assert.equal(bandFor(29).name, 'Exposed');
});

test('encode and decode round-trip, including gaps', () => {
  const a = { q1: 2, q2: 0, q5: 3, q18: 1 };
  const s = encode(a);
  assert.equal(s.length, 18);
  assert.deepEqual(decode(s), a);
});
