import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// Prosty zamiennik localStorage dla Node.
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};
const KEY = 'mojJezyk.v1';
const { store } = await import('../../js/storage.js');
const saved = () => JSON.parse(mem.get(KEY));

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };

describe('store', () => {
  beforeEach(() => store.reset());

  test('starts empty', () => {
    const s = store.get();
    assert.deepEqual(s.sections.gramatyka, { answered: 0, correct: 0 });
    assert.deepEqual(s.sections.pisanie, { done: 0 });
    assert.deepEqual(s.history, []);
  });

  test('recordAnswer counts answers and persists them', () => {
    store.recordAnswer('czytanie', true);
    store.recordAnswer('czytanie', false);
    assert.deepEqual(store.get().sections.czytanie, { answered: 2, correct: 1 });
    assert.deepEqual(saved().sections.czytanie, { answered: 2, correct: 1 });
  });

  test('grammar mistakes are added once and removed after a correct answer', () => {
    store.recordAnswer('gramatyka', false, 'g01');
    store.recordAnswer('gramatyka', false, 'g01');
    assert.deepEqual(store.get().mistakes, ['g01']);
    store.recordAnswer('gramatyka', true, 'g01');
    assert.deepEqual(store.get().mistakes, []);
  });

  test('mistakes are tracked only for grammar', () => {
    store.recordAnswer('czytanie', false, 'r01');
    assert.deepEqual(store.get().mistakes, []);
  });

  test('recordSession keeps history newest first, capped at 50', () => {
    for (let i = 0; i < 55; i++) store.recordSession('gramatyka', `s${i}`, i, 10);
    const h = store.get().history;
    assert.equal(h.length, 50);
    assert.equal(h[0].label, 's54');
  });

  test('completed keeps the best score', () => {
    store.recordSession('czytanie', 'x', 3, 5, 'r01');
    store.recordSession('czytanie', 'x', 2, 5, 'r01');
    assert.equal(store.get().completed.r01, 0.6);
    store.recordSession('czytanie', 'x', 5, 5, 'r01');
    assert.equal(store.get().completed.r01, 1);
  });

  test('recordDone increments the counter and marks the task', () => {
    store.recordDone('pisanie', 'Pisanie: test', 'w01');
    assert.equal(store.get().sections.pisanie.done, 1);
    assert.equal(store.get().completed.w01, 1);
    assert.equal(store.get().history[0].total, null);
  });

  test('drafts are saved and read back', () => {
    assert.equal(store.getDraft('w01'), '');
    store.saveDraft('w01', 'Szanowni Państwo');
    assert.equal(store.getDraft('w01'), 'Szanowni Państwo');
    assert.equal(saved().drafts.w01, 'Szanowni Państwo');
  });

  test('activity marks today once', () => {
    store.recordAnswer('czytanie', true);
    store.recordAnswer('czytanie', true);
    assert.deepEqual(store.get().days, [daysAgo(0)]);
  });

  test('streak counts consecutive days ending today or yesterday', () => {
    const s = store.get();
    assert.equal(store.streak(), 0);
    s.days = [daysAgo(0), daysAgo(1), daysAgo(2), daysAgo(4)];
    assert.equal(store.streak(), 3);
    s.days = [daysAgo(1), daysAgo(2)];
    assert.equal(store.streak(), 2);
    s.days = [daysAgo(2)];
    assert.equal(store.streak(), 0);
  });

  test('reset clears everything', () => {
    store.recordAnswer('gramatyka', false, 'g01');
    store.saveDraft('w01', 'tekst');
    store.reset();
    assert.deepEqual(store.get().mistakes, []);
    assert.equal(store.getDraft('w01'), '');
    assert.equal(saved().sections.gramatyka.answered, 0);
  });
});
