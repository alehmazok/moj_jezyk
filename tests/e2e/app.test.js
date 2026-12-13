import { test, describe, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { chromium, devices } from 'playwright';
import { startServer } from './server.js';
import { grammarChoice, grammarInput } from '../../js/data/grammar.js';
import { readingTexts } from '../../js/data/reading.js';

let server, browser, context, page, errors;
const all = [...grammarChoice, ...grammarInput];

// Rozpoznaje bieżące zadanie gramatyczne po treści pytania.
async function currentGrammarItem() {
  const text = await page.textContent('.question');
  return all.find((it) => it.q.split('___').every((part) => text.includes(part.trim())) && (!it.hint || text.includes(it.hint)));
}

before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });
beforeEach(async () => {
  context = await browser.newContext();
  page = await context.newPage();
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
});
afterEach(async () => {
  assert.deepEqual(errors, [], 'no JavaScript errors');
  await context.close();
});

describe('app', () => {
  test('home shows all five exam parts', async () => {
    await page.goto(server.url);
    assert.equal(await page.locator('.section-card').count(), 5);
    assert.match(await page.textContent('h1'), /egzaminu B1/);
  });

  test('grammar: correct answers score full points and are saved', async () => {
    await page.goto(`${server.url}#/gramatyka`);
    await page.click('#g-start');
    for (let i = 0; i < 10; i++) {
      const it = await currentGrammarItem();
      assert.ok(it, 'question recognised');
      if (it.answers) {
        await page.fill('#g-input', it.answers[0].toUpperCase());
        await page.click('#g-form button');
      } else {
        await page.click(`.option[data-v="${it.answer}"]`);
      }
      assert.match(await page.textContent('.feedback'), /Dobrze/);
      await page.click('#g-next');
    }
    assert.equal(await page.textContent('.result .big'), '10 / 10');
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('mojJezyk.v1')));
    assert.deepEqual(saved.sections.gramatyka, { answered: 10, correct: 10 });
  });

  test('grammar: wrong input shows the typed answer, typo hint and is queued for review', async () => {
    await page.goto(`${server.url}#/gramatyka`);
    await page.selectOption('#g-mode', 'input');
    await page.click('#g-start');
    const it = await currentGrammarItem();
    const typed = it.answers[0].slice(0, -1) + (it.answers[0].endsWith('x') ? 'y' : 'x');
    await page.fill('#g-input', typed);
    await page.click('#g-form button');
    const fb = await page.textContent('.feedback');
    assert.match(fb, /Niestety/);
    assert.ok(fb.includes(`Twoja odpowiedź: ${typed}`));
    assert.match(fb, /literówka/);
    await page.goto(`${server.url}#/`);
    await page.goto(`${server.url}#/gramatyka`);
    assert.match(await page.textContent('#g-topic'), /Powtórka moich błędów \(1\)/);
  });

  test('grammar: answer input has autocorrect disabled', async () => {
    await page.goto(`${server.url}#/gramatyka`);
    await page.selectOption('#g-mode', 'input');
    await page.click('#g-start');
    const attrs = await page.$eval('#g-input', (el) => ['autocorrect', 'autocapitalize', 'spellcheck', 'autocomplete'].map((a) => el.getAttribute(a)));
    assert.deepEqual(attrs, ['off', 'none', 'false', 'off']);
  });

  test('reading: checking answers marks results and records best score', async () => {
    const t = readingTexts[0];
    await page.goto(`${server.url}#/czytanie/${t.id}`);
    for (let i = 0; i < t.questions.length; i++) await page.check(`input[name="q${i}"][value="${t.questions[i].answer}"]`);
    await page.click('#qs button.primary');
    assert.equal(await page.textContent('.result .big'), `${t.questions.length} / ${t.questions.length}`);
    await page.goto(`${server.url}#/czytanie`);
    assert.match(await page.textContent(`a[href="#/czytanie/${t.id}"]`), /Najlepszy: 100%/);
  });

  test('reading: unanswered questions need a second click to submit', async () => {
    await page.goto(`${server.url}#/czytanie/${readingTexts[1].id}`);
    await page.click('#qs button.primary');
    assert.match(await page.textContent('#check-msg'), /Nie odpowiedziano/);
    await page.click('#qs button.primary');
    assert.match(await page.textContent('.result .big'), /^0 \//);
  });

  test('listening: transcript appears only after checking', async () => {
    await page.goto(`${server.url}#/sluchanie/l02`);
    assert.equal(await page.locator('#transcript .text').count(), 0);
    await page.click('#qs button.primary');
    await page.click('#qs button.primary');
    assert.match(await page.textContent('#transcript'), /Transkrypcja/);
  });

  test('writing: too short text is not accepted', async () => {
    await page.goto(`${server.url}#/pisanie/w02`);
    await page.fill('#w-text', 'Cześć!');
    await page.click('#w-done');
    assert.match(await page.textContent('#w-check'), /Napisz najpierw/);
  });

  test('writing: draft is kept after reload and word count updates', async () => {
    await page.goto(`${server.url}#/pisanie/w01`);
    const text = 'Szanowna Pani, niestety jutro nie przyjdę do pracy, bo jestem chory.';
    await page.fill('#w-text', text);
    assert.match(await page.textContent('#w-count'), /Słowa: 11/);
    await page.reload();
    assert.equal(await page.inputValue('#w-text'), text);
    await page.click('#w-done');
    await page.click('#w-save');
    assert.match(await page.textContent('#w-check'), /Zapisano/);
  });

  test('speaking: tabs switch and finished task is counted', async () => {
    await page.goto(`${server.url}#/mowienie`);
    await page.click('.tab[data-m="scenka"]');
    assert.match(await page.textContent('#sp'), /Twoje zadania/);
    await page.click('#sp-done');
    await page.goto(`${server.url}#/postepy`);
    assert.match(await page.textContent('main'), /Mówienie\s*ukończone zadania: 1/);
  });

  test('progress: reset needs two clicks', async () => {
    await page.goto(`${server.url}#/czytanie/${readingTexts[0].id}`);
    await page.click('#qs button.primary');
    await page.click('#qs button.primary');
    await page.goto(`${server.url}#/postepy`);
    assert.equal(await page.locator('.history tr').count(), 1);
    await page.click('#reset');
    assert.equal(await page.locator('.history tr').count(), 1);
    await page.click('#reset');
    assert.equal(await page.locator('.history tr').count(), 0);
  });

  test('works on a phone screen', async () => {
    const phone = await browser.newContext({ ...devices['iPhone 13'] });
    const p = await phone.newPage();
    await p.goto(`${server.url}#/gramatyka`);
    await p.click('#g-start');
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(overflow, false, 'no horizontal scroll');
    await phone.close();
  });
});
