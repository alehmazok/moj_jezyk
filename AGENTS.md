# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor…) and human contributors working on this repository.

## Project

**Mój język** is a web trainer for the Polish state certificate exam (*państwowy egzamin certyfikatowy z języka polskiego jako obcego*) at level **B1**. It covers the five exam parts: rozumienie ze słuchu, poprawność gramatyczna, rozumienie tekstów pisanych, pisanie, mówienie.

- No accounts, no backend. Progress lives in the browser's `localStorage`.
- Deployed as a static site on GitHub Pages: https://alehmazok.github.io/moj_jezyk/

## Stack

- Plain HTML + CSS + JavaScript ES modules. **No build step, no framework, no runtime dependencies.** Keep it that way unless the owner agrees otherwise.
- Listening uses the browser Web Speech API (`speechSynthesis`, `pl-PL`). Speaking uses `MediaRecorder`.
- Tests: Node's built-in `node:test` (unit) and Playwright (end-to-end). Playwright is the only dev dependency.

## Structure

```
index.html            app shell and navigation
css/style.css         all styles (light + dark via prefers-color-scheme)
js/app.js             hash router and views (DOM code)
js/logic.js           pure functions: answer normalization/checking, scoring, helpers
js/storage.js         progress store on localStorage (key: mojJezyk.v1)
js/data/*.js          exercise content: grammar, reading, listening, writing, speaking
tests/unit/           node:test – logic, storage, data integrity
tests/e2e/            Playwright – user flows in a real browser
.github/workflows/    test.yml (PRs), pages.yml (tests + deploy on push to main)
```

## Commands

```bash
npm install            # once, installs Playwright
npm start              # serve at http://localhost:8000 (python3 http.server)
npm test               # unit tests
npx playwright install chromium   # once, browser for e2e
npm run test:e2e       # end-to-end tests
```

ES modules need an HTTP server; opening `index.html` from disk will not work.

## Conventions

- **Every change comes with tests.** New logic → unit tests in `tests/unit/`; new or changed UI flow → a case in `tests/e2e/`; new content is covered automatically by `tests/unit/data.test.js` (extend it if you add a new field or format). Run `npm test` and `npm run test:e2e` before committing; CI must be green.
- Keep logic that can be tested without the DOM in `js/logic.js` (pure functions, no globals) and import it in `app.js`.
- **The UI is in Polish.** All user-facing text, messages, and exercise content are Polish. Code identifiers and comments may be English or Polish; follow the surrounding file.
- **Content accuracy matters.** Exercises must be correct, natural Polish at B1 level, with exactly one correct option in choice tasks. Every grammar item needs a short Polish explanation (`expl`). For typed answers list every acceptable form in `answers` (e.g. masculine and feminine: `['byłem', 'byłam']`), lowercase.
- In listening texts write numbers as words (the speech synthesizer reads digits poorly); a test enforces this.
- **Item ids are permanent.** Saved progress and the mistakes list reference `id` values (`g01`, `i01`, `r01`, `l01`, `w01`). Never renumber or reuse an id; add new ones at the end.
- `localStorage` schema changes must stay backward compatible with existing saved data (see `load()` in `js/storage.js`), or bump the key with a migration.
- Answer inputs must keep `autocorrect="off" autocapitalize="none" spellcheck="false"` – iOS autocorrect otherwise changes learners' answers.
- Escape any dynamic text inserted via `innerHTML` with `esc()`.
- Don't use `alert`/`confirm`/`prompt`; show inline messages instead.
- Mobile first: check layouts at phone width (an e2e test checks for horizontal overflow).

## Pull requests

- Work on a feature branch and open a PR to `main`; the Pages deploy runs only after merge.
- Describe what changed and how it was tested. Write PR titles/descriptions in Polish or English.
