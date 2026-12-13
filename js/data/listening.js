// Rozumienie ze słuchu. Nagrania są czytane przez syntezator mowy przeglądarki (pl-PL).
// Liczby zapisujemy słowami, żeby syntezator czytał je poprawnie.
// speaker: indeks głosu (0 lub 1) – w dialogach używamy dwóch różnych głosów, jeśli są dostępne.

export const listeningTasks = [
  {
    id: 'l01',
    title: 'Komunikat na dworcu',
    type: 'Komunikat',
    segments: [
      { speaker: 0, text: 'Uwaga, uwaga! Pociąg pospieszny z Krakowa Głównego do Gdyni Głównej, planowy przyjazd o godzinie dwunastej piętnaście, przyjedzie z opóźnieniem około dwudziestu minut. Pociąg wjedzie na tor drugi przy peronie trzecim. Za utrudnienia przepraszamy.' },
    ],
    questions: [
      { q: 'Skąd jedzie pociąg?', options: ['Z Krakowa.', 'Z Gdyni.', 'Z Warszawy.', 'Z Gdańska.'], answer: 'Z Krakowa.' },
      { q: 'O której pociąg miał przyjechać według rozkładu?', options: ['O 12:15.', 'O 12:35.', 'O 12:50.', 'O 14:15.'], answer: 'O 12:15.' },
      { q: 'Jakie jest opóźnienie pociągu?', options: ['Około 15 minut.', 'Około 20 minut.', 'Około 30 minut.', 'Około godziny.'], answer: 'Około 20 minut.' },
      { q: 'Na który peron wjedzie pociąg?', options: ['Na pierwszy.', 'Na drugi.', 'Na trzeci.', 'Na czwarty.'], answer: 'Na trzeci.' },
    ],
  },
  {
    id: 'l02',
    title: 'Rezerwacja stolika',
    type: 'Dialog',
    segments: [
      { speaker: 1, text: 'Restauracja Pod Lipą, dzień dobry. W czym mogę pomóc?' },
      { speaker: 0, text: 'Dzień dobry. Chciałbym zarezerwować stolik na sobotę wieczorem.' },
      { speaker: 1, text: 'Na ile osób?' },
      { speaker: 0, text: 'Na sześć. To będą urodziny mojej żony.' },
      { speaker: 1, text: 'Na którą godzinę?' },
      { speaker: 0, text: 'Na dziewiętnastą, jeśli to możliwe.' },
      { speaker: 1, text: 'Niestety, o dziewiętnastej wszystkie duże stoliki są już zajęte. Mogę zaproponować osiemnastą albo dwudziestą.' },
      { speaker: 0, text: 'W takim razie wybieram dwudziestą. Czy macie też dania wegetariańskie? Moja siostra nie je mięsa.' },
      { speaker: 1, text: 'Oczywiście. Mamy kilka dań bez mięsa, na przykład pierogi ruskie i risotto z grzybami.' },
      { speaker: 0, text: 'Świetnie. Rezerwacja na nazwisko Nowak.' },
      { speaker: 1, text: 'Dziękuję, zapisałam. Sobota, godzina dwudziesta, sześć osób, pan Nowak. Do zobaczenia!' },
    ],
    questions: [
      { q: 'Na ile osób pan Nowak rezerwuje stolik?', options: ['Na cztery.', 'Na pięć.', 'Na sześć.', 'Na osiem.'], answer: 'Na sześć.' },
      { q: 'Z jakiej okazji jest spotkanie?', options: ['Urodziny żony.', 'Urodziny siostry.', 'Rocznica ślubu.', 'Spotkanie firmowe.'], answer: 'Urodziny żony.' },
      { q: 'Na którą godzinę jest ostatecznie rezerwacja?', options: ['Na 18:00.', 'Na 19:00.', 'Na 20:00.', 'Na 21:00.'], answer: 'Na 20:00.' },
      { q: 'Dlaczego pan Nowak pyta o dania wegetariańskie?', options: ['Bo sam nie je mięsa.', 'Bo jego siostra nie je mięsa.', 'Bo jego żona jest na diecie.', 'Bo lubi pierogi ruskie.'], answer: 'Bo jego siostra nie je mięsa.' },
    ],
  },
  {
    id: 'l03',
    title: 'Prognoza pogody',
    type: 'Monolog',
    segments: [
      { speaker: 0, text: 'Prognoza pogody na jutro. Rano na północy kraju będzie pochmurno i miejscami spadnie deszcz. Temperatura wyniesie od pięciu do ośmiu stopni. Po południu na południu Polski wyjdzie słońce i zrobi się cieplej, do dwunastu stopni. Wieczorem w górach może spaść pierwszy śnieg. Kierowców prosimy o ostrożność, ponieważ w nocy na drogach może być ślisko.' },
    ],
    questions: [
      { q: 'Jaka będzie pogoda rano na północy kraju?', options: ['Słonecznie i ciepło.', 'Pochmurno, miejscami deszcz.', 'Będzie padał śnieg.', 'Będzie burza.'], answer: 'Pochmurno, miejscami deszcz.' },
      { q: 'Gdzie po południu wyjdzie słońce?', options: ['Na północy.', 'Na południu.', 'Na wschodzie.', 'W górach.'], answer: 'Na południu.' },
      { q: 'Jaka będzie najwyższa temperatura?', options: ['5 stopni.', '8 stopni.', '12 stopni.', '20 stopni.'], answer: '12 stopni.' },
      { q: 'Dlaczego kierowcy powinni uważać?', options: ['Bo będzie mgła.', 'Bo w nocy może być ślisko.', 'Bo drogi są w remoncie.', 'Bo będzie silny wiatr.'], answer: 'Bo w nocy może być ślisko.' },
    ],
  },
  {
    id: 'l04',
    title: 'Wiadomość głosowa od Ani',
    type: 'Wiadomość',
    segments: [
      { speaker: 1, text: 'Cześć Michał, tu Ania. Dzwonię w sprawie naszego wyjazdu do Zakopanego. Niestety w piątek nie mogę wyjechać rano, bo mam ważne spotkanie w pracy. Możemy pojechać dopiero po południu? Sprawdziłam, że jest autobus o szesnastej trzydzieści. Bilety kupię przez internet, a ty pamiętaj, proszę, o mapie i ciepłych rzeczach, bo w górach ma być zimno. Oddzwoń do mnie wieczorem. Pa!' },
    ],
    questions: [
      { q: 'Dlaczego Ania nie może wyjechać w piątek rano?', options: ['Bo jest chora.', 'Bo ma spotkanie w pracy.', 'Bo nie ma biletów.', 'Bo autobus nie jeździ rano.'], answer: 'Bo ma spotkanie w pracy.' },
      { q: 'O której odjeżdża autobus?', options: ['O 6:30.', 'O 14:30.', 'O 16:00.', 'O 16:30.'], answer: 'O 16:30.' },
      { q: 'Kto kupi bilety?', options: ['Ania.', 'Michał.', 'Ania i Michał razem.', 'Bilety są już kupione.'], answer: 'Ania.' },
      { q: 'O czym Michał ma pamiętać?', options: ['O biletach i jedzeniu.', 'O mapie i ciepłych rzeczach.', 'O aparacie i mapie.', 'O rezerwacji hotelu.'], answer: 'O mapie i ciepłych rzeczach.' },
      { q: 'Kiedy Michał ma oddzwonić?', options: ['Rano.', 'W południe.', 'Wieczorem.', 'W piątek.'], answer: 'Wieczorem.' },
    ],
  },
];
