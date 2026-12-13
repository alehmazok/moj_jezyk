import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, stripPl, editDistance, checkInput, scoreQuestions, words, pct, fmtTime, esc, shuffle } from '../../js/logic.js';

describe('normalize', () => {
  test('ignores case, surrounding spaces and punctuation', () => {
    assert.equal(normalize('  Rowerem! '), 'rowerem');
    assert.equal(normalize('„dużym mieście”.'), 'dużym mieście');
    assert.equal(normalize('(kawy)'), 'kawy');
  });
  test('lowercases Polish capitals', () => {
    assert.equal(normalize('ŻÓŁĆ'), 'żółć');
  });
  test('unifies decomposed Unicode (iOS) to NFC', () => {
    const decomposed = 'przyjaciółmi'.normalize('NFD');
    assert.notEqual(decomposed, 'przyjaciółmi');
    assert.equal(normalize(decomposed), 'przyjaciółmi');
  });
  test('removes zero-width characters and collapses spaces incl. NBSP', () => {
    assert.equal(normalize('​dużym   mieście﻿'), 'dużym mieście');
  });
  test('keeps inner hyphens and letters', () => {
    assert.equal(normalize('e-mail'), 'e-mail');
  });
});

describe('stripPl', () => {
  test('removes all Polish diacritics', () => {
    assert.equal(stripPl('ąćęłńóśźż'), 'acelnoszz');
    assert.equal(stripPl('ĄĆĘŁŃÓŚŹŻ'), 'ACELNOSZZ');
  });
});

describe('editDistance', () => {
  test('counts substitutions, insertions and deletions', () => {
    assert.equal(editDistance('rowerem', 'rowerem'), 0);
    assert.equal(editDistance('rowerem', 'rewerem'), 1);
    assert.equal(editDistance('kawy', 'kawa'), 1);
    assert.equal(editDistance('kawy', 'kaw'), 1);
    assert.equal(editDistance('kawy', 'kawyy'), 1);
    assert.equal(editDistance('', 'abc'), 3);
    assert.equal(editDistance('kitten', 'sitting'), 3);
  });
});

describe('checkInput', () => {
  const answers = ['byłem', 'byłam'];
  test('accepts every listed form', () => {
    assert.deepEqual(checkInput(answers, 'byłem'), { ok: true, almost: false, typo: false });
    assert.equal(checkInput(answers, 'Byłam.').ok, true);
  });
  test('accepts decomposed Unicode and odd whitespace', () => {
    assert.equal(checkInput(answers, ' BYŁEM '.normalize('NFD')).ok, true);
    assert.equal(checkInput(['dużym mieście'], 'dużym mieście').ok, true);
  });
  test('flags missing diacritics as "almost"', () => {
    assert.deepEqual(checkInput(answers, 'bylem'), { ok: false, almost: true, typo: false });
  });
  test('flags a one-letter typo (the iPhone "rewerem" case)', () => {
    assert.deepEqual(checkInput(['rowerem'], 'rewerem'), { ok: false, almost: false, typo: true });
  });
  test('wrong answer is neither almost nor typo', () => {
    assert.deepEqual(checkInput(['rowerem'], 'rower'), { ok: false, almost: false, typo: false });
  });
  test('empty input returns null', () => {
    assert.equal(checkInput(answers, '   '), null);
    assert.equal(checkInput(answers, '.'), null);
  });
});

describe('scoreQuestions', () => {
  const qs = [
    { q: '1', options: ['a', 'b'], answer: 'a' },
    { q: '2', options: ['a', 'b'], answer: 'b' },
    { q: '3', options: ['a', 'b'], answer: 'a' },
  ];
  test('counts correct, wrong and missing answers', () => {
    assert.deepEqual(scoreQuestions(qs, ['a', 'a', undefined]), { score: 1, results: [true, false, false], missing: 1 });
  });
  test('all correct', () => {
    assert.equal(scoreQuestions(qs, ['a', 'b', 'a']).score, 3);
  });
});

describe('helpers', () => {
  test('words counts whitespace-separated tokens', () => {
    assert.equal(words(''), 0);
    assert.equal(words('  Cześć,  jak się   masz? \n Dobrze. '), 5);
  });
  test('pct rounds and handles zero total', () => {
    assert.equal(pct(1, 3), 33);
    assert.equal(pct(0, 0), 0);
  });
  test('fmtTime formats seconds as m:ss', () => {
    assert.equal(fmtTime(0), '0:00');
    assert.equal(fmtTime(65), '1:05');
    assert.equal(fmtTime(120), '2:00');
  });
  test('esc escapes HTML', () => {
    assert.equal(esc(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  });
  test('shuffle keeps elements and does not mutate input', () => {
    const src = [1, 2, 3, 4, 5];
    const out = shuffle(src);
    assert.deepEqual(src, [1, 2, 3, 4, 5]);
    assert.deepEqual([...out].sort(), src);
  });
  test('shuffle is deterministic with a given random source', () => {
    assert.deepEqual(shuffle([1, 2, 3], () => 0), [2, 3, 1]);
  });
});
