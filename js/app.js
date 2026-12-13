import { store } from './storage.js';
import { grammarChoice, grammarInput, grammarTopics } from './data/grammar.js';
import { readingTexts } from './data/reading.js';
import { listeningTasks } from './data/listening.js';
import { writingTasks, selfCheck, phrases } from './data/writing.js';
import { introQuestions, monologTopics, roleplays } from './data/speaking.js';

const app = document.getElementById('app');

// ---------- narzędzia ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const letters = 'ABCDEFGH';
// Porównanie odpowiedzi: Unicode NFC (iOS/macOS potrafią wysłać „ó” jako o + znak łączący),
// wielkość liter bez znaczenia, niewidoczne znaki i interpunkcja na brzegach ignorowane.
const normalize = (s) => s
  .normalize('NFC')
  .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
  .replace(/[\s\u00A0]+/g, ' ')
  .toLocaleLowerCase('pl')
  .trim()
  .replace(/^[\s.,!?;:"'„”“«»()-]+|[\s.,!?;:"'„”“«»()-]+$/g, '');
const editDistance = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
const stripPl = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
const words = (t) => (t.trim().match(/\S+/g) || []).length;
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const $ = (sel, root = app) => root.querySelector(sel);
const $$ = (sel, root = app) => [...root.querySelectorAll(sel)];

const SECTIONS = [
  { key: 'sluchanie', name: 'Rozumienie ze słuchu', icon: '🎧', desc: 'Komunikaty, dialogi i wiadomości czytane przez lektora.' },
  { key: 'gramatyka', name: 'Poprawność gramatyczna', icon: '✏️', desc: 'Przypadki, aspekt, liczebniki, przyimki i składnia.' },
  { key: 'czytanie', name: 'Rozumienie tekstów pisanych', icon: '📖', desc: 'Ogłoszenia, e-maile i artykuły z pytaniami.' },
  { key: 'pisanie', name: 'Pisanie', icon: '📝', desc: 'E-maile, ogłoszenia i teksty z licznikiem słów.' },
  { key: 'mowienie', name: 'Mówienie', icon: '🗣️', desc: 'Pytania, monologi i scenki z minutnikiem i nagrywaniem.' },
];

let cleanup = () => {};

// ---------- router ----------
function route() {
  cleanup(); cleanup = () => {};
  if (window.speechSynthesis) speechSynthesis.cancel();
  const [, page = '', id] = location.hash.split('/');
  $$('.nav a', document).forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${page}`));
  const views = { '': home, gramatyka: grammar, czytanie: reading, sluchanie: listening, pisanie: writing, mowienie: speaking, postepy: progress };
  (views[page] || home)(id);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

// ---------- strona główna ----------
function home() {
  const st = store.get();
  const streak = store.streak();
  app.innerHTML = `
    <section class="hero">
      <h1>Przygotuj się do egzaminu B1</h1>
      <p>Trenażer do państwowego egzaminu certyfikatowego z języka polskiego jako obcego. Ćwicz wszystkie pięć części egzaminu – twoje postępy zapisują się w tej przeglądarce.</p>
      ${streak ? `<p class="streak">🔥 Seria: <b>${streak}</b> ${streak === 1 ? 'dzień' : 'dni'} nauki z rzędu</p>` : ''}
    </section>
    <div class="grid">
      ${SECTIONS.map((s) => {
        const d = st.sections[s.key];
        const stat = 'answered' in d ? (d.answered ? `${pct(d.correct, d.answered)}% poprawnych odpowiedzi` : 'Jeszcze nie ćwiczono') : (d.done ? `Ukończono zadań: ${d.done}` : 'Jeszcze nie ćwiczono');
        return `<a class="card section-card" href="#/${s.key}">
          <span class="icon">${s.icon}</span>
          <h2>${s.name}</h2>
          <p>${s.desc}</p>
          <span class="muted small">${stat}</span>
        </a>`;
      }).join('')}
    </div>`;
}

// ---------- gramatyka ----------
function grammar() {
  const st = store.get();
  const all = [...grammarChoice, ...grammarInput];
  const counts = Object.fromEntries(Object.keys(grammarTopics).map((t) => [t, all.filter((x) => x.topic === t).length]));
  app.innerHTML = `
    <h1>✏️ Poprawność gramatyczna</h1>
    <p>Wybierz zakres i liczbę zadań. Po każdej odpowiedzi zobaczysz wyjaśnienie.</p>
    <div class="card">
      <label class="field">Zakres
        <select id="g-topic">
          <option value="all">Wszystkie tematy (${all.length})</option>
          ${Object.entries(grammarTopics).map(([k, v]) => `<option value="${k}">${v} (${counts[k]})</option>`).join('')}
          ${st.mistakes.length ? `<option value="mistakes">Powtórka moich błędów (${st.mistakes.length})</option>` : ''}
        </select>
      </label>
      <label class="field">Rodzaj zadań
        <select id="g-mode">
          <option value="mix">Mieszane</option>
          <option value="choice">Tylko wybór odpowiedzi</option>
          <option value="input">Tylko wpisywanie form</option>
        </select>
      </label>
      <label class="field">Liczba zadań
        <select id="g-count"><option>10</option><option>20</option><option value="999">Wszystkie</option></select>
      </label>
      <button class="btn primary" id="g-start">Zaczynamy</button>
    </div>`;
  $('#g-start').onclick = () => {
    const topic = $('#g-topic').value, mode = $('#g-mode').value, count = +$('#g-count').value;
    let pool = mode === 'choice' ? grammarChoice : mode === 'input' ? grammarInput : all;
    if (topic === 'mistakes') pool = pool.filter((x) => st.mistakes.includes(x.id));
    else if (topic !== 'all') pool = pool.filter((x) => x.topic === topic);
    if (!pool.length) { alertBox('Brak zadań dla wybranych ustawień. Zmień zakres lub rodzaj zadań.'); return; }
    runGrammar(shuffle(pool).slice(0, count), topic === 'mistakes' ? 'Powtórka błędów' : (grammarTopics[topic] || 'Wszystkie tematy'));
  };
}

function alertBox(msg) {
  const el = document.createElement('div');
  el.className = 'feedback bad'; el.textContent = msg;
  $('.card').appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function sentence(item, fill) {
  const parts = esc(item.q).split('___');
  const fills = fill ? fill.split(' … ') : [];
  const blank = (k) => (fill ? `<span class="blank filled">${esc(fills[k] ?? fill)}</span>` : '<span class="blank">&nbsp;</span>');
  return parts.reduce((acc, p, k) => acc + (k ? blank(k - 1) : '') + p, '') + (item.hint ? ` <span class="hint">(${esc(item.hint)})</span>` : '');
}

function runGrammar(items, label) {
  let i = 0, score = 0;
  const show = () => {
    if (i >= items.length) return finish();
    const it = items[i];
    const isInput = !!it.answers;
    app.innerHTML = `
      <div class="topbar"><a href="#/gramatyka" class="back">← Zakończ</a><span>${i + 1} / ${items.length}</span><span>Wynik: ${score}</span></div>
      <div class="progressbar"><div style="width:${pct(i, items.length)}%"></div></div>
      <div class="card">
        <div class="tag">${esc(grammarTopics[it.topic])}</div>
        <p class="question">${sentence(it)}</p>
        ${isInput
          ? `<form id="g-form" class="inline-form"><input id="g-input" type="text" lang="pl" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="Wpisz odpowiedź…" /><button class="btn primary">Sprawdź</button></form>
             <div class="pl-keys">${'ąćęłńóśźż'.split('').map((c) => `<button type="button" data-ch="${c}">${c}</button>`).join('')}</div>`
          : `<div class="options">${shuffle(it.options).map((o) => `<button class="option" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`}
        <div id="g-feedback"></div>
      </div>`;
    const feedback = (ok, extra = '') => {
      if (ok) score += 1;
      store.recordAnswer('gramatyka', ok, it.id);
      const correct = isInput ? it.answers.join(' / ') : it.answer;
      $('.question').innerHTML = sentence(it, isInput ? it.answers[0] : it.answer);
      $('#g-feedback').innerHTML = `
        <div class="feedback ${ok ? 'good' : 'bad'}">
          <b>${ok ? 'Dobrze!' : 'Niestety, źle.'}</b> ${ok ? '' : `Poprawna odpowiedź: <b>${esc(correct)}</b>.`} ${extra}
          <p>${esc(it.expl)}</p>
        </div>
        <button class="btn primary" id="g-next">${i + 1 < items.length ? 'Dalej →' : 'Zobacz wynik'}</button>`;
      $('#g-next').focus();
      $('#g-next').onclick = () => { i += 1; show(); };
    };
    if (isInput) {
      const input = $('#g-input'); input.focus();
      $$('.pl-keys button').forEach((b) => { b.onclick = () => { input.setRangeText(b.dataset.ch, input.selectionStart, input.selectionEnd, 'end'); input.focus(); }; });
      $('#g-form').onsubmit = (e) => {
        e.preventDefault();
        const v = normalize(input.value);
        if (!v) return;
        const ok = it.answers.some((a) => normalize(a) === v);
        const almost = !ok && it.answers.some((a) => stripPl(normalize(a)) === stripPl(v));
        const typo = !ok && !almost && it.answers.some((a) => editDistance(normalize(a), v) === 1);
        input.disabled = true; $('#g-form button').disabled = true;
        input.classList.add(ok ? 'right' : 'wrong');
        const yours = ok ? '' : `Twoja odpowiedź: <b>${esc(input.value.trim())}</b>.`;
        feedback(ok, `${yours} ${almost ? 'Prawie! Sprawdź polskie znaki.' : typo ? 'Prawie! To chyba literówka – sprawdź każdą literę.' : ''}`);
      };
    } else {
      $$('.option').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.v === it.answer;
          $$('.option').forEach((x) => { x.disabled = true; if (x.dataset.v === it.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          feedback(ok);
        };
      });
    }
  };
  const finish = () => {
    store.recordSession('gramatyka', `Gramatyka: ${label}`, score, items.length);
    app.innerHTML = resultCard(score, items.length, `
      <button class="btn primary" id="g-again">Nowa sesja</button>
      <a class="btn" href="#/postepy">Moje postępy</a>`);
    $('#g-again').onclick = () => grammar();
  };
  show();
}

function resultCard(score, total, actions) {
  const p = pct(score, total);
  const msg = p >= 80 ? 'Świetnie! Tak trzymaj.' : p >= 60 ? 'Dobrze! Przejrzyj błędy i spróbuj osiągnąć ponad 80%.' : 'Warto jeszcze poćwiczyć. Przejrzyj wyjaśnienia i spróbuj ponownie.';
  return `<div class="card result"><div class="big">${score} / ${total}</div><div class="muted">${p}%</div><p>${msg}</p><div class="actions">${actions}</div></div>`;
}

// ---------- pytania zamknięte (czytanie, słuchanie) ----------
function questionsHtml(questions) {
  return questions.map((q, qi) => {
    const opts = q.keepOrder ? q.options : shuffle(q.options);
    return `<fieldset class="q" data-qi="${qi}">
      <legend>${qi + 1}. ${esc(q.q)}</legend>
      ${opts.map((o, oi) => `<label class="radio"><input type="radio" name="q${qi}" value="${esc(o)}"><span>${q.options === opts && q.keepOrder ? '' : `<b>${letters[oi]}.</b> `}${esc(o)}</span></label>`).join('')}
      <div class="q-fb"></div>
    </fieldset>`;
  }).join('');
}

function checkQuestions(questions, section) {
  let score = 0, missing = 0;
  questions.forEach((q, qi) => {
    const fs = $(`fieldset[data-qi="${qi}"]`);
    const sel = $(`input[name="q${qi}"]:checked`, fs);
    if (!sel) missing += 1;
  });
  if (missing && !confirmInline(`Nie odpowiedziano na ${missing} ${missing === 1 ? 'pytanie' : 'pytania/pytań'}. Kliknij „Sprawdź” jeszcze raz, aby mimo to sprawdzić.`)) return null;
  questions.forEach((q, qi) => {
    const fs = $(`fieldset[data-qi="${qi}"]`);
    const sel = $(`input[name="q${qi}"]:checked`, fs);
    const ok = sel && sel.value === q.answer;
    if (ok) score += 1;
    store.recordAnswer(section, !!ok);
    fs.classList.add(ok ? 'right' : 'wrong');
    $$('input', fs).forEach((inp) => { inp.disabled = true; if (inp.value === q.answer) inp.parentElement.classList.add('correct-answer'); });
    $('.q-fb', fs).textContent = ok ? '✓ Dobrze' : `✗ Poprawna odpowiedź: ${q.answer}`;
  });
  return score;
}

let pendingConfirm = false;
function confirmInline(msg) {
  if (pendingConfirm) { pendingConfirm = false; return true; }
  pendingConfirm = true;
  const box = $('#check-msg');
  if (box) box.innerHTML = `<div class="feedback bad">${esc(msg)}</div>`;
  return false;
}

function listPage(title, intro, items, section, extra = () => '') {
  const st = store.get();
  app.innerHTML = `
    <h1>${title}</h1><p>${intro}</p>
    <div class="list">
      ${items.map((t) => {
        const best = st.completed[t.id];
        return `<a class="card row" href="#/${section}/${t.id}">
          <div><h3>${esc(t.title)}</h3><span class="muted small">${esc(t.type || t.kind || '')}${extra(t)}</span></div>
          <span class="badge ${best === undefined ? '' : best >= 0.6 ? 'ok' : 'meh'}">${best === undefined ? 'Nowe' : section === 'pisanie' ? 'Napisane' : `Najlepszy: ${Math.round(best * 100)}%`}</span>
        </a>`;
      }).join('')}
    </div>`;
}

// ---------- czytanie ----------
function reading(id) {
  const t = readingTexts.find((x) => x.id === id);
  if (!t) return listPage('📖 Rozumienie tekstów pisanych', 'Przeczytaj tekst i odpowiedz na pytania. Na egzaminie liczy się zrozumienie głównych informacji i szczegółów.', readingTexts, 'czytanie');
  pendingConfirm = false;
  app.innerHTML = `
    <div class="topbar"><a href="#/czytanie" class="back">← Wszystkie teksty</a><span>${esc(t.type)}</span></div>
    <h1>${esc(t.title)}</h1>
    <p class="instruction">${esc(t.instruction)}</p>
    <div class="split">
      <article class="card text">${esc(t.text).split(/\n\n/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('')}</article>
      <div class="card"><form id="qs">${questionsHtml(t.questions)}<div id="check-msg"></div><button class="btn primary">Sprawdź</button></form></div>
    </div>`;
  $('#qs').onsubmit = (e) => {
    e.preventDefault();
    const score = checkQuestions(t.questions, 'czytanie');
    if (score === null) return;
    store.recordSession('czytanie', `Czytanie: ${t.title}`, score, t.questions.length, t.id);
    $('#qs button.primary').remove();
    $('#check-msg').innerHTML = resultCard(score, t.questions.length, `<a class="btn" href="#/czytanie">Następny tekst</a><button class="btn" type="button" onclick="location.reload()">Spróbuj ponownie</button>`);
  };
}

// ---------- słuchanie (Web Speech API) ----------
function plVoices() {
  if (!window.speechSynthesis) return [];
  return speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('pl'));
}

function speakSegments(segments, rate, onEnd) {
  speechSynthesis.cancel();
  const voices = plVoices();
  segments.forEach((seg, idx) => {
    const u = new SpeechSynthesisUtterance(seg.text);
    u.lang = 'pl-PL';
    u.rate = rate;
    if (voices.length) u.voice = voices[seg.speaker % voices.length];
    if (voices.length < 2 && seg.speaker === 1) u.pitch = 1.35;
    if (idx === segments.length - 1) u.onend = onEnd;
    speechSynthesis.speak(u);
  });
}

function listening(id) {
  const t = listeningTasks.find((x) => x.id === id);
  if (!t) return listPage('🎧 Rozumienie ze słuchu', 'Wysłuchaj nagrania (jak na egzaminie – maksymalnie dwa razy) i odpowiedz na pytania. Transkrypcja pojawi się po sprawdzeniu.', listeningTasks, 'sluchanie');
  pendingConfirm = false;
  const MAX = 2;
  let plays = 0;
  const supported = !!window.speechSynthesis;
  app.innerHTML = `
    <div class="topbar"><a href="#/sluchanie" class="back">← Wszystkie nagrania</a><span>${esc(t.type)}</span></div>
    <h1>${esc(t.title)}</h1>
    <div class="card player">
      ${supported ? '' : '<div class="feedback bad">Twoja przeglądarka nie obsługuje syntezy mowy. Spróbuj w Chrome, Edge lub Safari.</div>'}
      <div id="voice-warn"></div>
      <div class="player-row">
        <button class="btn primary big-btn" id="play" ${supported ? '' : 'disabled'}>▶ Odtwórz</button>
        <label>Tempo <select id="rate"><option value="0.8">wolniej</option><option value="0.95" selected>normalne</option><option value="1.1">szybciej</option></select></label>
        <span id="plays" class="muted">Odtworzenia: 0 / ${MAX}</span>
      </div>
      <label class="small muted"><input type="checkbox" id="unlimited"> Tryb nauki (bez limitu odtworzeń)</label>
    </div>
    <div class="card"><form id="qs">${questionsHtml(t.questions)}<div id="check-msg"></div><button class="btn primary">Sprawdź</button></form></div>
    <div id="transcript"></div>`;
  const warn = () => {
    if (supported && !plVoices().length) $('#voice-warn').innerHTML = '<div class="feedback bad small">Nie znaleziono polskiego głosu w systemie. Nagranie może być czytane z obcym akcentem – zainstaluj polski głos w ustawieniach systemu (mowa / text-to-speech).</div>';
    else if ($('#voice-warn')) $('#voice-warn').innerHTML = '';
  };
  if (supported) { warn(); speechSynthesis.onvoiceschanged = warn; }
  const btn = $('#play');
  btn.onclick = () => {
    const unlimited = $('#unlimited').checked;
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); btn.textContent = '▶ Odtwórz'; return; }
    if (!unlimited && plays >= MAX) return;
    plays += 1;
    $('#plays').textContent = `Odtworzenia: ${plays} / ${MAX}`;
    btn.textContent = '■ Zatrzymaj';
    speakSegments(t.segments, +$('#rate').value, () => {
      btn.textContent = '▶ Odtwórz';
      if (!$('#unlimited').checked && plays >= MAX) btn.disabled = true;
    });
  };
  $('#unlimited').onchange = () => { btn.disabled = !$('#unlimited').checked && plays >= MAX && !speechSynthesis.speaking; };
  $('#qs').onsubmit = (e) => {
    e.preventDefault();
    const score = checkQuestions(t.questions, 'sluchanie');
    if (score === null) return;
    store.recordSession('sluchanie', `Słuchanie: ${t.title}`, score, t.questions.length, t.id);
    $('#qs button.primary').remove();
    $('#check-msg').innerHTML = resultCard(score, t.questions.length, `<a class="btn" href="#/sluchanie">Następne nagranie</a>`);
    btn.disabled = false; $('#unlimited').checked = true;
    const multi = t.segments.some((s) => s.speaker !== t.segments[0].speaker);
    $('#transcript').innerHTML = `<div class="card text"><h3>Transkrypcja</h3>${t.segments.map((s) => `<p>${multi ? `<b>${s.speaker === 0 ? 'A' : 'B'}:</b> ` : ''}${esc(s.text)}</p>`).join('')}</div>`;
  };
  cleanup = () => { if (window.speechSynthesis) speechSynthesis.onvoiceschanged = null; };
}

// ---------- pisanie ----------
function writing(id) {
  const t = writingTasks.find((x) => x.id === id);
  if (!t) return listPage('📝 Pisanie', 'Napisz tekst zgodnie z poleceniem. Twój szkic zapisuje się automatycznie. Po zakończeniu sprawdź tekst z listą kontrolną.', writingTasks, 'pisanie', (x) => ` · ${x.minWords}–${x.maxWords} słów`);
  const ph = t.formal ? phrases.formal : t.kind.includes('opini') ? phrases.opinion : phrases.informal;
  app.innerHTML = `
    <div class="topbar"><a href="#/pisanie" class="back">← Wszystkie zadania</a><span>${esc(t.kind)}</span><span id="timer" class="muted">⏱ 0:00</span></div>
    <h1>${esc(t.title)}</h1>
    <div class="split">
      <div>
        <div class="card">
          <p><b>${esc(t.prompt)}</b></p>
          <p>W swoim tekście:</p>
          <ul class="checklist">${t.points.map((p, i) => `<li><label><input type="checkbox" data-p="${i}"> ${esc(p)}</label></li>`).join('')}</ul>
          <p class="muted small">Zalecana długość: ${t.minWords}–${t.maxWords} słów.</p>
        </div>
        <details class="card"><summary>Przydatne zwroty</summary><ul>${ph.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></details>
      </div>
      <div class="card">
        <textarea id="w-text" rows="14" lang="pl" spellcheck="false" autocorrect="off" autocapitalize="sentences" placeholder="Zacznij pisać tutaj…">${esc(store.getDraft(t.id))}</textarea>
        <div class="pl-keys">${'ąćęłńóśźż'.split('').map((c) => `<button type="button" data-ch="${c}">${c}</button>`).join('')}</div>
        <div class="row-between"><span id="w-count"></span><button class="btn primary" id="w-done">Zakończ i sprawdź</button></div>
        <div id="w-check"></div>
      </div>
    </div>`;
  const ta = $('#w-text');
  const update = () => {
    const n = words(ta.value);
    const cls = n < t.minWords ? 'low' : n > t.maxWords ? 'high' : 'ok';
    $('#w-count').innerHTML = `<span class="wc ${cls}">Słowa: ${n}</span>`;
    store.saveDraft(t.id, ta.value);
  };
  ta.oninput = update; update();
  $$('.pl-keys button').forEach((b) => { b.onclick = () => { ta.setRangeText(b.dataset.ch, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); update(); }; });
  let sec = 0;
  const timer = setInterval(() => { sec += 1; const el = $('#timer'); if (el) el.textContent = `⏱ ${fmtTime(sec)}`; }, 1000);
  cleanup = () => clearInterval(timer);
  $('#w-done').onclick = () => {
    const n = words(ta.value);
    if (n < 10) { $('#w-check').innerHTML = '<div class="feedback bad">Napisz najpierw swój tekst.</div>'; return; }
    $('#w-check').innerHTML = `
      <div class="feedback">
        <h3>Lista kontrolna</h3>
        <p class="small">Przeczytaj swój tekst jeszcze raz i zaznacz, co jest gotowe. ${n < t.minWords ? '<b>Tekst jest za krótki.</b>' : n > t.maxWords ? '<b>Tekst jest dłuższy niż zalecany.</b>' : 'Długość tekstu jest dobra.'}</p>
        <ul class="checklist">${selfCheck.map((c) => `<li><label><input type="checkbox" class="sc"> ${esc(c)}</label></li>`).join('')}</ul>
        <button class="btn primary" id="w-save">Zapisz jako ukończone</button>
      </div>`;
    $('#w-save').onclick = () => {
      const checked = $$('.sc:checked').length + $$('[data-p]:checked').length;
      store.recordDone('pisanie', `Pisanie: ${t.title} (${n} słów, samoocena ${checked}/${selfCheck.length + t.points.length})`, t.id);
      $('#w-check').innerHTML = '<div class="feedback good">Zapisano! Tekst zostaje w szkicu – możesz go jeszcze poprawić. Wskazówka: pokaż go nauczycielowi lub wróć do niego za kilka dni.</div>';
    };
  };
}

// ---------- mówienie ----------
function speaking() {
  app.innerHTML = `
    <h1>🗣️ Mówienie</h1>
    <p>Wylosuj zadanie, przygotuj się i mów na głos. Możesz nagrać swoją wypowiedź i odsłuchać ją (nagranie zostaje tylko w przeglądarce).</p>
    <div class="tabs">
      <button class="tab active" data-m="intro">Rozmowa wstępna</button>
      <button class="tab" data-m="monolog">Monolog</button>
      <button class="tab" data-m="scenka">Scenka</button>
    </div>
    <div id="sp"></div>`;
  let recorder = null, stream = null, timer = null;
  const stopAll = () => {
    clearInterval(timer);
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    if (stream) stream.getTracks().forEach((tr) => tr.stop());
    stream = null;
  };
  cleanup = stopAll;

  const render = (mode) => {
    stopAll();
    let html, label, prep, talk;
    if (mode === 'intro') {
      const qs = shuffle(introQuestions).slice(0, 3);
      label = 'Rozmowa wstępna'; prep = 0; talk = 120;
      html = `<h2>Odpowiedz na pytania egzaminatora</h2><ol>${qs.map((q) => `<li>${esc(q)}</li>`).join('')}</ol><p class="muted small">Odpowiadaj pełnymi zdaniami, 2–4 zdania na pytanie.</p>`;
    } else if (mode === 'monolog') {
      const t = pick(monologTopics);
      label = `Monolog: ${t.title}`; prep = 60; talk = 120;
      html = `<h2>${esc(t.title)}</h2><p>Mów przez około 2 minuty. Możesz wykorzystać pytania pomocnicze:</p><ul>${t.help.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
    } else {
      const t = pick(roleplays);
      label = `Scenka: ${t.title}`; prep = 60; talk = 120;
      html = `<h2>${esc(t.title)}</h2><p><b>${esc(t.situation)}</b></p><p>Twoje zadania:</p><ul>${t.tasks.map((h) => `<li>${esc(h)}</li>`).join('')}</ul><p class="muted small">Wyobraź sobie rozmówcę albo poproś kogoś, żeby zagrał drugą osobę.</p>`;
    }
    $('#sp').innerHTML = `
      <div class="card">${html}</div>
      <div class="card">
        <div class="player-row">
          ${prep ? `<button class="btn" id="sp-prep">⏳ Przygotowanie (${prep / 60} min)</button>` : ''}
          <button class="btn primary" id="sp-talk">🎙 Mów (${talk / 60} min)</button>
          <span class="clock" id="sp-clock">0:00</span>
        </div>
        <label class="small muted"><input type="checkbox" id="sp-rec" checked> Nagrywaj mikrofonem</label>
        <div id="sp-audio"></div>
        <div class="row-between">
          <button class="btn" id="sp-new">🎲 Losuj inne zadanie</button>
          <button class="btn" id="sp-done">✔ Zrobione</button>
        </div>
        <div id="sp-msg"></div>
      </div>`;
    const clock = $('#sp-clock');
    const countdown = (s, done) => {
      clearInterval(timer);
      let left = s; clock.textContent = fmtTime(left); clock.classList.remove('over');
      timer = setInterval(() => {
        left -= 1; clock.textContent = fmtTime(Math.max(left, 0));
        if (left <= 0) { clearInterval(timer); clock.classList.add('over'); done && done(); }
      }, 1000);
    };
    if (prep) $('#sp-prep').onclick = () => { stopAll(); countdown(prep); };
    $('#sp-talk').onclick = async () => {
      const b = $('#sp-talk');
      if (recorder && recorder.state === 'recording') { stopAll(); b.textContent = `🎙 Mów (${talk / 60} min)`; return; }
      stopAll();
      if ($('#sp-rec').checked && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = (e) => chunks.push(e.data);
          recorder.onstop = () => {
            const url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
            const a = $('#sp-audio'); if (a) a.innerHTML = `<p class="small">Twoje nagranie:</p><audio controls src="${url}"></audio>`;
            const tb = $('#sp-talk'); if (tb) tb.textContent = `🎙 Mów (${talk / 60} min)`;
          };
          recorder.start();
          b.textContent = '■ Zakończ nagrywanie';
        } catch {
          $('#sp-msg').innerHTML = '<div class="feedback bad small">Brak dostępu do mikrofonu. Możesz ćwiczyć bez nagrywania.</div>';
        }
      }
      countdown(talk, () => { if (recorder && recorder.state === 'recording') stopAll(); });
    };
    $('#sp-new').onclick = () => render(mode);
    $('#sp-done').onclick = () => {
      stopAll();
      store.recordDone('mowienie', label);
      $('#sp-msg').innerHTML = '<div class="feedback good">Zapisano! Odsłuchaj nagranie i zastanów się: czy mówiłeś/mówiłaś płynnie? Czy zrealizowałeś/zrealizowałaś wszystkie punkty? Jakich słów brakowało?</div>';
    };
  };
  $$('.tab').forEach((b) => { b.onclick = () => { $$('.tab').forEach((x) => x.classList.toggle('active', x === b)); render(b.dataset.m); }; });
  render('intro');
}

// ---------- postępy ----------
function progress() {
  const st = store.get();
  const fmtDate = (iso) => new Date(iso).toLocaleString('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  app.innerHTML = `
    <h1>📊 Moje postępy</h1>
    <p>Dni nauki: <b>${st.days.length}</b> · Seria: <b>${store.streak()}</b> · Błędy do powtórki: <b>${st.mistakes.length}</b>${st.mistakes.length ? ' (<a href="#/gramatyka">powtórz</a>)' : ''}</p>
    <div class="card">
      ${SECTIONS.map((s) => {
        const d = st.sections[s.key];
        if ('answered' in d) {
          const p = pct(d.correct, d.answered);
          return `<div class="stat"><div class="stat-head"><span>${s.icon} ${s.name}</span><span>${d.answered ? `${p}% · ${d.correct}/${d.answered}` : '—'}</span></div><div class="bar"><div class="${p >= 60 ? 'ok' : 'meh'}" style="width:${p}%"></div></div></div>`;
        }
        return `<div class="stat"><div class="stat-head"><span>${s.icon} ${s.name}</span><span>ukończone zadania: ${d.done}</span></div></div>`;
      }).join('')}
    </div>
    <h2>Historia</h2>
    ${st.history.length ? `<div class="card"><table class="history"><tbody>${st.history.slice(0, 25).map((h) => `<tr><td class="muted small">${fmtDate(h.date)}</td><td>${esc(h.label)}</td><td class="num">${h.total ? `${h.score}/${h.total}` : '✔'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Brak historii. Zacznij od dowolnej części egzaminu!</p>'}
    <p><button class="btn danger" id="reset">Wyzeruj postępy</button> <span id="reset-msg" class="small"></span></p>`;
  let armed = false;
  $('#reset').onclick = () => {
    if (!armed) { armed = true; $('#reset-msg').textContent = 'Kliknij jeszcze raz, aby usunąć wszystkie dane (także szkice tekstów).'; return; }
    store.reset(); progress();
  };
}

route();
