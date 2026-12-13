// Postępy zapisywane lokalnie w przeglądarce (localStorage). Bez kont i serwera.
const KEY = 'mojJezyk.v1';

const empty = () => ({
  sections: {
    gramatyka: { answered: 0, correct: 0 },
    czytanie: { answered: 0, correct: 0 },
    sluchanie: { answered: 0, correct: 0 },
    pisanie: { done: 0 },
    mowienie: { done: 0 },
  },
  mistakes: [], // id zadań gramatycznych z błędami
  completed: {}, // id tekstu/nagrania/zadania → najlepszy wynik
  drafts: {}, // id zadania pisemnego → tekst
  days: [], // daty (YYYY-MM-DD) dni z ćwiczeniami
  history: [], // { date, section, label, score, total }
});

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    const base = empty();
    return { ...base, ...data, sections: { ...base.sections, ...data.sections } };
  } catch {
    return empty();
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* brak miejsca lub tryb prywatny */ }
}

const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => ymd(new Date());

function markDay() {
  const d = today();
  if (!state.days.includes(d)) state.days.push(d);
}

export const store = {
  get: () => state,

  recordAnswer(section, ok, itemId) {
    const s = state.sections[section];
    s.answered += 1;
    if (ok) s.correct += 1;
    if (section === 'gramatyka' && itemId) {
      const i = state.mistakes.indexOf(itemId);
      if (!ok && i === -1) state.mistakes.push(itemId);
      if (ok && i !== -1) state.mistakes.splice(i, 1);
    }
    markDay();
    save();
  },

  recordSession(section, label, score, total, id) {
    state.history.unshift({ date: new Date().toISOString(), section, label, score, total });
    state.history = state.history.slice(0, 50);
    if (id) {
      const prev = state.completed[id];
      if (prev === undefined || (total && score / total > prev)) state.completed[id] = total ? score / total : 1;
    }
    markDay();
    save();
  },

  recordDone(section, label, id) {
    state.sections[section].done += 1;
    this.recordSession(section, label, null, null, id);
  },

  saveDraft(id, text) { state.drafts[id] = text; save(); },
  getDraft: (id) => state.drafts[id] || '',

  streak() {
    const days = new Set(state.days);
    let n = 0;
    const d = new Date();
    if (!days.has(today())) d.setDate(d.getDate() - 1);
    while (days.has(ymd(d))) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  },

  reset() { state = empty(); save(); },
};
