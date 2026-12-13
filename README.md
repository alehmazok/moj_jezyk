# Mój język – trenażer B1 z polskiego

Aplikacja webowa do przygotowania się do państwowego egzaminu certyfikatowego z języka polskiego jako obcego na poziomie **B1**. Interfejs jest po polsku, nie wymaga kont ani serwera – postępy zapisują się w przeglądarce (`localStorage`).

## Części egzaminu

| Część | Co jest w aplikacji |
|---|---|
| 🎧 Rozumienie ze słuchu | Komunikaty, dialogi, wiadomości czytane przez syntezator mowy (`pl-PL`), limit 2 odtworzeń, transkrypcja po sprawdzeniu |
| ✏️ Poprawność gramatyczna | 62 zadania (wybór i wpisywanie form) z wyjaśnieniami, filtrowanie po temacie, powtórka własnych błędów |
| 📖 Rozumienie tekstów pisanych | Teksty z pytaniami: prawda/fałsz, wybór wielokrotny, dopasowywanie |
| 📝 Pisanie | Zadania z poleceniem, licznikiem słów, automatycznym zapisem szkicu, przydatnymi zwrotami i listą kontrolną |
| 🗣️ Mówienie | Losowe pytania, monologi i scenki z minutnikiem i nagrywaniem z mikrofonu |
| 📊 Postępy | Wynik w każdej części, seria dni nauki, historia sesji |

## Uruchomienie lokalnie

To statyczna strona bez kroku budowania. Moduły ES wymagają serwera HTTP (otwarcie `index.html` z dysku nie zadziała):

```bash
python3 -m http.server 8000
# albo: npx serve .
```

Następnie otwórz <http://localhost:8000>.

> Do słuchania potrzebny jest polski głos w systemie. W Chrome/Edge zwykle jest dostępny od razu; na macOS/Windows można go doinstalować w ustawieniach mowy.

## Testy

```bash
npm install
npm test                          # testy jednostkowe (node:test)
npx playwright install chromium   # jednorazowo
npm run test:e2e                  # testy end-to-end (Playwright)
```

Testy uruchamiają się automatycznie w GitHub Actions przy każdym PR i przed publikacją strony.

## Publikacja na GitHub Pages

1. W repozytorium: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Każdy push do gałęzi `main` uruchamia workflow `.github/workflows/pages.yml`, który publikuje stronę pod adresem `https://<login>.github.io/moj_jezyk/`.

## Dodawanie zadań

Treści są w plikach `js/data/*.js`:

- `grammar.js` – `grammarChoice` (wybór) i `grammarInput` (wpisywanie; `answers` to lista akceptowanych form),
- `reading.js`, `listening.js` – teksty/nagrania i pytania (`answer` musi być identyczne z jedną z `options`),
- `writing.js`, `speaking.js` – polecenia do pisania i mówienia.

Każde zadanie ma stałe `id` – nie zmieniaj go, bo na nim opierają się zapisane postępy.

## Oficjalne materiały

Przykładowe testy i arkusze z poprzednich sesji egzaminu B1 są dostępne na stronie [certyfikatpolski.pl](https://certyfikatpolski.pl) (np. [przykładowy test B1](https://certyfikatpolski.pl/wp-content/uploads/2020/12/B1_przykladowy_test_2020_03.pdf)). Warto rozwiązać je przed egzaminem w warunkach czasowych.

## Pomysły na kolejne wersje

- sprawdzanie wypowiedzi pisemnych przez AI,
- pełna symulacja egzaminu z limitem czasu,
- więcej tekstów i nagrań (także z prawdziwym lektorem),
- fiszki ze słownictwem tematycznym.
