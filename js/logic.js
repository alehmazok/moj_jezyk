// Czysta logika bez DOM – używana przez app.js i testowana w tests/.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const shuffle = (arr, rnd = Math.random) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export const words = (t) => (t.trim().match(/\S+/g) || []).length;

export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// Porównanie odpowiedzi: Unicode NFC (iOS/macOS potrafią wysłać „ó” jako o + znak łączący),
// wielkość liter bez znaczenia, niewidoczne znaki i interpunkcja na brzegach ignorowane.
export const normalize = (s) => String(s)
  .normalize('NFC')
  .replace(/[​-‍⁠﻿]/g, '')
  .replace(/[\s ]+/g, ' ')
  .toLocaleLowerCase('pl')
  .trim()
  .replace(/^[\s.,!?;:"'„”“«»()-]+|[\s.,!?;:"'„”“«»()-]+$/g, '');

// Usuwa polskie znaki diakrytyczne: ą→a, ł→l, ż→z…
export const stripPl = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L');

export const editDistance = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
};

// Sprawdza wpisaną odpowiedź. ok – poprawna; almost – różni się tylko polskimi znakami;
// typo – różni się jedną literą. Pusta odpowiedź → null.
export function checkInput(answers, value) {
  const v = normalize(value);
  if (!v) return null;
  const norm = answers.map(normalize);
  const ok = norm.includes(v);
  const almost = !ok && norm.some((a) => stripPl(a) === stripPl(v));
  const typo = !ok && !almost && norm.some((a) => editDistance(a, v) === 1);
  return { ok, almost, typo };
}

// Liczy punkty w zestawie pytań zamkniętych. selected[i] – wybrana opcja lub undefined.
export function scoreQuestions(questions, selected) {
  const results = questions.map((q, i) => selected[i] !== undefined && selected[i] === q.answer);
  return { score: results.filter(Boolean).length, results, missing: questions.filter((_, i) => selected[i] === undefined).length };
}
