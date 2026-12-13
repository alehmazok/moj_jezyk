import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { grammarChoice, grammarInput, grammarTopics } from '../../js/data/grammar.js';
import { readingTexts } from '../../js/data/reading.js';
import { listeningTasks } from '../../js/data/listening.js';
import { writingTasks, selfCheck, phrases } from '../../js/data/writing.js';
import { introQuestions, monologTopics, roleplays } from '../../js/data/speaking.js';
import { normalize } from '../../js/logic.js';

const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

describe('ids', () => {
  test('all task ids are unique across sections', () => {
    const ids = [...grammarChoice, ...grammarInput, ...readingTexts, ...listeningTasks, ...writingTasks].map((x) => x.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    assert.deepEqual(dupes, []);
  });
});

describe('grammar', () => {
  for (const it of [...grammarChoice, ...grammarInput]) {
    test(`${it.id} is well formed`, () => {
      assert.ok(grammarTopics[it.topic], `unknown topic ${it.topic}`);
      assert.ok(it.q.includes('___'), 'question needs a ___ blank');
      assert.ok(nonEmpty(it.expl), 'explanation required');
    });
  }
  for (const it of grammarChoice) {
    test(`${it.id}: answer is one of 4 distinct options`, () => {
      assert.equal(it.options.length, 4);
      assert.equal(new Set(it.options).size, 4);
      assert.ok(it.options.includes(it.answer));
      const blanks = it.q.split('___').length - 1;
      if (blanks > 1) assert.equal(it.answer.split(' … ').length, blanks, 'multi-blank answers use " … "');
    });
  }
  for (const it of grammarInput) {
    test(`${it.id}: accepted answers are normalized, non-empty and unique`, () => {
      assert.ok(it.answers.length > 0);
      for (const a of it.answers) assert.equal(normalize(a), a, `answer "${a}" should be lowercase/trimmed`);
      assert.equal(new Set(it.answers).size, it.answers.length);
      assert.ok(nonEmpty(it.hint), 'hint (base form) required');
    });
  }
});

describe('reading and listening', () => {
  for (const t of [...readingTexts, ...listeningTasks]) {
    test(`${t.id}: questions are valid`, () => {
      assert.ok(nonEmpty(t.title));
      assert.ok(t.questions.length >= 3);
      for (const q of t.questions) {
        assert.ok(nonEmpty(q.q));
        assert.ok(q.options.length >= 2);
        assert.equal(new Set(q.options).size, q.options.length, `duplicate options in "${q.q}"`);
        assert.ok(q.options.includes(q.answer), `answer not in options: "${q.q}"`);
      }
    });
  }
  for (const t of readingTexts) {
    test(`${t.id}: has text and instruction`, () => {
      assert.ok(nonEmpty(t.text));
      assert.ok(nonEmpty(t.instruction));
    });
  }
  for (const t of listeningTasks) {
    test(`${t.id}: segments are speakable`, () => {
      assert.ok(t.segments.length > 0);
      for (const s of t.segments) {
        assert.ok([0, 1].includes(s.speaker));
        assert.ok(nonEmpty(s.text));
        assert.doesNotMatch(s.text, /\d/, 'write numbers as words so speech synthesis reads them correctly');
      }
    });
  }
});

describe('writing and speaking', () => {
  for (const t of writingTasks) {
    test(`${t.id}: writing task is valid`, () => {
      assert.ok(nonEmpty(t.prompt));
      assert.ok(t.points.length >= 3);
      assert.ok(t.minWords > 0 && t.maxWords > t.minWords);
    });
  }
  test('self-check and phrase lists are filled', () => {
    assert.ok(selfCheck.length >= 3);
    for (const k of ['formal', 'informal', 'opinion']) assert.ok(phrases[k].length >= 3);
  });
  test('speaking content is filled', () => {
    assert.ok(introQuestions.length >= 3, 'need at least 3 intro questions to draw from');
    for (const m of monologTopics) { assert.ok(nonEmpty(m.title)); assert.ok(m.help.length > 0); }
    for (const r of roleplays) { assert.ok(nonEmpty(r.situation)); assert.ok(r.tasks.length > 0); }
  });
});
