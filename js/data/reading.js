// Rozumienie tekstów pisanych. Każde pytanie: q, options, answer.
const PF = ['Prawda', 'Fałsz'];

export const readingTexts = [
  {
    id: 'r01',
    title: 'Ogłoszenie biblioteki',
    type: 'Prawda czy fałsz?',
    instruction: 'Przeczytaj ogłoszenie. Zdecyduj, które zdania są zgodne z tekstem (prawda), a które nie (fałsz).',
    text: `Biblioteka Miejska zaprasza!

Od 1 października biblioteka będzie otwarta od poniedziałku do piątku w godzinach 9:00–19:00, a w soboty od 10:00 do 14:00. W niedziele i święta biblioteka jest nieczynna.

Każdy czytelnik może wypożyczyć jednocześnie maksymalnie pięć książek na okres jednego miesiąca. Termin zwrotu można przedłużyć przez internet lub telefonicznie, ale tylko jeden raz.

W każdą środę o 17:00 w czytelni odbywają się bezpłatne spotkania klubu dyskusyjnego dla osób uczących się języka polskiego. Na spotkania nie trzeba się zapisywać.

Uwaga! Za każdy dzień opóźnienia w zwrocie książki trzeba zapłacić 50 groszy.`,
    questions: [
      { q: 'W sobotę biblioteka jest otwarta krócej niż w tygodniu.', options: PF, answer: 'Prawda' },
      { q: 'W niedzielę można przyjść do biblioteki po południu.', options: PF, answer: 'Fałsz' },
      { q: 'Czytelnik może wypożyczyć sześć książek naraz.', options: PF, answer: 'Fałsz' },
      { q: 'Termin zwrotu można przedłużyć kilka razy.', options: PF, answer: 'Fałsz' },
      { q: 'Na spotkania klubu dyskusyjnego trzeba się wcześniej zapisać.', options: PF, answer: 'Fałsz' },
      { q: 'Udział w klubie dyskusyjnym nic nie kosztuje.', options: PF, answer: 'Prawda' },
    ],
  },
  {
    id: 'r02',
    title: 'E-mail od Oli',
    type: 'Wybór wielokrotny',
    instruction: 'Przeczytaj e-mail. Wybierz właściwą odpowiedź: A, B, C lub D.',
    text: `Cześć Kasiu!

Dziękuję za Twój ostatni list i przepraszam, że odpisuję dopiero teraz. Ostatnie tygodnie były dla mnie bardzo pracowite, bo przeprowadziłam się do nowego mieszkania. Jest trochę mniejsze niż poprzednie, ale za to ma duży balkon i jest bliżej mojej pracy. Teraz chodzę do biura pieszo i nie muszę już codziennie stać w korkach.

Niestety, przeprowadzka kosztowała mnie dużo nerwów. Firma transportowa spóźniła się trzy godziny, a jeden z kartonów z naczyniami spadł na schodach. Na szczęście zbiło się tylko kilka talerzy.

W przyszłą sobotę organizuję małą parapetówkę i bardzo chciałabym, żebyś przyszła. Zaczynamy o 18:00. Nie musisz nic przynosić, ale jeśli chcesz, możesz upiec swoje słynne ciasto z jabłkami :)

Daj znać, czy będziesz!
Ściskam,
Ola`,
    questions: [
      { q: 'Dlaczego Ola nie odpisała wcześniej?', options: ['Była na urlopie.', 'Była zajęta przeprowadzką.', 'Była chora.', 'Nie dostała listu.'], answer: 'Była zajęta przeprowadzką.' },
      { q: 'Nowe mieszkanie Oli…', options: ['jest większe od poprzedniego.', 'ma duży balkon.', 'jest daleko od pracy.', 'jest w centrum miasta.'], answer: 'ma duży balkon.' },
      { q: 'Jak Ola teraz dostaje się do pracy?', options: ['Jeździ samochodem.', 'Jeździ autobusem.', 'Chodzi pieszo.', 'Jeździ rowerem.'], answer: 'Chodzi pieszo.' },
      { q: 'Co się stało podczas przeprowadzki?', options: ['Firma transportowa w ogóle nie przyjechała.', 'Zginął karton z książkami.', 'Zbiło się kilka talerzy.', 'Ola spadła ze schodów.'], answer: 'Zbiło się kilka talerzy.' },
      { q: 'Po co Ola pisze do Kasi?', options: ['Żeby zaprosić ją do nowego mieszkania.', 'Żeby poprosić ją o pomoc w przeprowadzce.', 'Żeby pożyczyć od niej naczynia.', 'Żeby zamówić u niej ciasto na sprzedaż.'], answer: 'Żeby zaprosić ją do nowego mieszkania.' },
    ],
  },
  {
    id: 'r03',
    title: 'Rowery miejskie',
    type: 'Wybór wielokrotny',
    instruction: 'Przeczytaj artykuł. Wybierz właściwą odpowiedź: A, B, C lub D.',
    text: `Coraz więcej mieszkańców polskich miast wybiera rower jako środek transportu. W wielu miejscowościach działają systemy rowerów miejskich, z których można korzystać po zarejestrowaniu się w aplikacji. Rower wypożycza się na jednej stacji, a oddaje na dowolnej innej. W niektórych miastach pierwsze 20 minut jazdy jest bezpłatne, dlatego wiele osób używa rowerów na krótkich odcinkach, na przykład z dworca do pracy.

Zwolennicy rowerów miejskich podkreślają, że jazda na rowerze jest zdrowa, tania i nie zanieczyszcza powietrza. Poza tym w godzinach szczytu rowerem można dojechać do celu szybciej niż samochodem. Przeciwnicy zwracają uwagę, że w wielu miastach wciąż brakuje bezpiecznych ścieżek rowerowych, a zimą z rowerów korzysta niewiele osób. Dlatego część systemów działa tylko od marca do listopada.

Eksperci uważają, że w przyszłości rowerów będzie jeszcze więcej, szczególnie elektrycznych, które pozwalają bez wysiłku pokonywać dłuższe trasy.`,
    questions: [
      { q: 'Co trzeba zrobić, żeby wypożyczyć rower miejski?', options: ['Kupić bilet na dworcu.', 'Zarejestrować się w aplikacji.', 'Zapłacić kaucję w urzędzie.', 'Mieć własny kask.'], answer: 'Zarejestrować się w aplikacji.' },
      { q: 'Wypożyczony rower można oddać…', options: ['tylko na tej samej stacji.', 'na dowolnej stacji.', 'tylko na dworcu.', 'najpóźniej po 20 minutach.'], answer: 'na dowolnej stacji.' },
      { q: 'Według zwolenników rowerów miejskich…', options: ['w godzinach szczytu rower bywa szybszy od samochodu.', 'jazda rowerem jest droga.', 'w miastach jest za dużo ścieżek rowerowych.', 'rowery są dobre tylko latem.'], answer: 'w godzinach szczytu rower bywa szybszy od samochodu.' },
      { q: 'Dlaczego niektóre systemy nie działają zimą?', options: ['Bo rowery są wtedy naprawiane.', 'Bo zimą mało osób jeździ rowerem.', 'Bo zimą nie ma ścieżek rowerowych.', 'Bo zimą wypożyczenie jest droższe.'], answer: 'Bo zimą mało osób jeździ rowerem.' },
      { q: 'Co według ekspertów stanie się w przyszłości?', options: ['Systemy rowerów miejskich zostaną zamknięte.', 'Będzie więcej rowerów elektrycznych.', 'Rowery miejskie będą droższe.', 'Ludzie przestaną jeździć samochodami.'], answer: 'Będzie więcej rowerów elektrycznych.' },
    ],
  },
  {
    id: 'r04',
    title: 'Ogłoszenia drobne',
    type: 'Dopasowywanie',
    instruction: 'Przeczytaj ogłoszenia A–E i opisy osób. Dopasuj do każdej osoby właściwe ogłoszenie.',
    text: `A. Szkoła tańca „Rytm” – kursy salsy dla początkujących, wtorki i czwartki o 19:00. Pierwsza lekcja gratis!

B. Sprzedam używany rower górski w dobrym stanie. Cena do negocjacji. Tel. 600 123 456.

C. Przychodnia „Zdrowie” – nowy lekarz pediatra przyjmuje od poniedziałku do piątku. Rejestracja telefoniczna.

D. Oddam za darmo meble kuchenne: stół i cztery krzesła. Odbiór osobisty.

E. Szukamy osób do pracy w kawiarni w weekendy. Doświadczenie nie jest wymagane.`,
    questions: [
      { q: 'Marta studiuje w tygodniu i chce dorobić w soboty i niedziele.', options: ['A', 'B', 'C', 'D', 'E'], answer: 'E', keepOrder: true },
      { q: 'Pan Adam ma pięcioletniego syna, który od kilku dni kaszle.', options: ['A', 'B', 'C', 'D', 'E'], answer: 'C', keepOrder: true },
      { q: 'Pani Ewa chce zacząć się ruszać i lubi muzykę latynoamerykańską.', options: ['A', 'B', 'C', 'D', 'E'], answer: 'A', keepOrder: true },
      { q: 'Piotr właśnie wynajął puste mieszkanie i ma mało pieniędzy na wyposażenie.', options: ['A', 'B', 'C', 'D', 'E'], answer: 'D', keepOrder: true },
      { q: 'Tomek chce w weekendy jeździć po lasach i górach.', options: ['A', 'B', 'C', 'D', 'E'], answer: 'B', keepOrder: true },
    ],
  },
];
