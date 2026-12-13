// Pisanie. Długość podana orientacyjnie – sprawdź aktualne wymagania egzaminu na certyfikatpolski.pl.

export const writingTasks = [
  {
    id: 'w01',
    title: 'Usprawiedliwienie nieobecności',
    kind: 'Krótki tekst użytkowy',
    minWords: 50, maxWords: 80,
    prompt: 'Jesteś chory/chora i nie możesz jutro przyjść do pracy. Napisz e-mail do swojego szefa / swojej szefowej.',
    points: [
      'Przeproś i napisz, że nie przyjdziesz do pracy.',
      'Wyjaśnij, co ci jest.',
      'Napisz, jak długo prawdopodobnie cię nie będzie.',
      'Zaproponuj, kto może cię zastąpić albo jak skontaktować się z tobą w pilnej sprawie.',
    ],
  },
  {
    id: 'w02',
    title: 'Zaproszenie na urodziny',
    kind: 'Krótki tekst użytkowy',
    minWords: 50, maxWords: 80,
    prompt: 'Organizujesz przyjęcie urodzinowe. Napisz zaproszenie do kolegi / koleżanki.',
    points: [
      'Napisz, z jakiej okazji jest przyjęcie.',
      'Podaj datę, godzinę i adres.',
      'Napisz, jak dojechać na miejsce.',
      'Poproś o potwierdzenie, czy kolega/koleżanka przyjdzie.',
    ],
  },
  {
    id: 'w03',
    title: 'Reklamacja zakupu przez internet',
    kind: 'List formalny',
    minWords: 100, maxWords: 150,
    prompt: 'Kupiłeś/kupiłaś przez internet buty, ale paczka przyszła z opóźnieniem, a buty mają inny rozmiar niż zamówiony. Napisz reklamację do sklepu internetowego.',
    points: [
      'Napisz, co i kiedy zamówiłeś/zamówiłaś (podaj numer zamówienia).',
      'Opisz problem z dostawą.',
      'Opisz, co jest nie tak z towarem.',
      'Napisz, czego oczekujesz od sklepu (wymiana, zwrot pieniędzy).',
    ],
    formal: true,
  },
  {
    id: 'w04',
    title: 'Mieszkanie w dużym mieście',
    kind: 'Wypowiedź opiniująca',
    minWords: 100, maxWords: 150,
    prompt: 'Na forum internetowym toczy się dyskusja: „Czy lepiej mieszkać w dużym mieście, czy na wsi?”. Napisz swoją opinię.',
    points: [
      'Napisz, gdzie mieszkasz teraz i gdzie mieszkałeś/mieszkałaś wcześniej.',
      'Podaj co najmniej dwie zalety życia w dużym mieście.',
      'Podaj co najmniej dwie wady życia w dużym mieście.',
      'Napisz, gdzie chciałbyś/chciałabyś mieszkać w przyszłości i dlaczego.',
    ],
  },
  {
    id: 'w05',
    title: 'Opis weekendu',
    kind: 'List prywatny',
    minWords: 100, maxWords: 150,
    prompt: 'Napisz e-mail do przyjaciela / przyjaciółki, który/która mieszka w innym kraju, o tym, jak spędziłeś/spędziłaś ostatni weekend.',
    points: [
      'Napisz, gdzie byłeś/byłaś i z kim.',
      'Opisz, co robiliście.',
      'Napisz, co ci się najbardziej podobało, a co nie.',
      'Zaproponuj wspólny wyjazd w przyszłości.',
    ],
  },
  {
    id: 'w06',
    title: 'Ogłoszenie: pokój do wynajęcia',
    kind: 'Ogłoszenie',
    minWords: 50, maxWords: 80,
    prompt: 'Masz wolny pokój w swoim mieszkaniu i chcesz go wynająć. Napisz ogłoszenie na portal internetowy.',
    points: [
      'Opisz pokój i mieszkanie.',
      'Napisz, gdzie znajduje się mieszkanie i jak dojechać do centrum.',
      'Podaj cenę i warunki (np. czy można mieć zwierzęta).',
      'Napisz, jakiej osoby szukasz i jak się z tobą skontaktować.',
    ],
  },
  {
    id: 'w07',
    title: 'Moje ulubione święto',
    kind: 'Wypowiedź opisowa',
    minWords: 100, maxWords: 150,
    prompt: 'Polska szkoła językowa przygotowuje gazetkę o świętach w różnych krajach. Napisz tekst o swoim ulubionym święcie.',
    points: [
      'Napisz, jakie to święto i kiedy się je obchodzi.',
      'Opisz tradycje i potrawy związane z tym świętem.',
      'Napisz, jak zwykle spędzasz to święto.',
      'Porównaj je z podobnym świętem w Polsce.',
    ],
  },
];

export const selfCheck = [
  'Zrealizowałem/zrealizowałam wszystkie punkty polecenia.',
  'Tekst ma odpowiednią formę (powitanie, zakończenie, podpis – jeśli to list lub e-mail).',
  'Używam właściwego stylu: formalnego (Pan/Pani, Szanowni Państwo) lub nieformalnego (ty, Cześć).',
  'Sprawdziłem/sprawdziłam końcówki przypadków po przyimkach i liczebnikach.',
  'Sprawdziłem/sprawdziłam formy czasowników i aspekt.',
  'Zdania są połączone spójnikami (bo, ale, dlatego, chociaż, który…).',
  'Sprawdziłem/sprawdziłam pisownię i polskie znaki (ą, ę, ć, ł, ń, ó, ś, ź, ż).',
];

export const phrases = {
  formal: [
    'Szanowni Państwo, / Szanowna Pani, / Szanowny Panie,',
    'Piszę w sprawie…',
    'Zwracam się z prośbą o…',
    'Niestety muszę złożyć reklamację, ponieważ…',
    'Proszę o wymianę towaru / zwrot pieniędzy.',
    'Liczę na szybką odpowiedź.',
    'Z poważaniem,',
  ],
  informal: [
    'Cześć! / Droga Kasiu, / Drogi Tomku,',
    'Dziękuję za Twój list/e-mail.',
    'Przepraszam, że tak długo nie pisałem/pisałam.',
    'Wyobraź sobie, że…',
    'Mam nadzieję, że u Ciebie wszystko w porządku.',
    'Daj znać, czy…',
    'Pozdrawiam serdecznie, / Ściskam, / Do zobaczenia!',
  ],
  opinion: [
    'Moim zdaniem… / Według mnie…',
    'Z jednej strony…, z drugiej strony…',
    'Zaletą … jest to, że…',
    'Wadą … jest to, że…',
    'Uważam, że… / Nie zgadzam się z tym, że…',
    'Podsumowując,…',
  ],
};
