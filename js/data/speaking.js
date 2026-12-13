// Mówienie: rozmowa wstępna, monolog na temat, scenki sytuacyjne.

export const introQuestions = [
  'Jak się Pan/Pani nazywa i skąd Pan/Pani pochodzi?',
  'Od jak dawna uczy się Pan/Pani polskiego? Dlaczego?',
  'Co Pan/Pani robi na co dzień? Gdzie Pan/Pani pracuje lub studiuje?',
  'Jak Pan/Pani lubi spędzać wolny czas?',
  'Proszę opowiedzieć o swojej rodzinie.',
  'Jakie miasto w Polsce zna Pan/Pani najlepiej? Co się Panu/Pani w nim podoba?',
  'Jaka jest Pana/Pani ulubiona pora roku i dlaczego?',
  'Co Pan/Pani zwykle robi w weekendy?',
  'Jakie ma Pan/Pani plany na najbliższe wakacje?',
  'Co jest dla Pana/Pani najtrudniejsze w języku polskim?',
];

export const monologTopics = [
  { title: 'Moje ulubione miejsce w mieście', help: ['Gdzie jest to miejsce?', 'Jak ono wygląda?', 'Kiedy i z kim tam chodzisz?', 'Dlaczego je lubisz?'] },
  { title: 'Praca zdalna – zalety i wady', help: ['Czy pracowałeś/pracowałaś kiedyś z domu?', 'Jakie są zalety pracy zdalnej?', 'Jakie są jej wady?', 'Co wolisz i dlaczego?'] },
  { title: 'Zdrowy styl życia', help: ['Co to znaczy żyć zdrowo?', 'Jak się odżywiasz?', 'Czy uprawiasz sport?', 'Co chciałbyś/chciałabyś zmienić?'] },
  { title: 'Podróżowanie: samolot, pociąg czy samochód?', help: ['Jak najczęściej podróżujesz?', 'Zalety i wady każdego środka transportu.', 'Opowiedz o swojej ostatniej podróży.'] },
  { title: 'Zakupy w internecie', help: ['Co kupujesz przez internet?', 'Dlaczego ludzie lubią zakupy online?', 'Jakie są zagrożenia?', 'Czy miałeś/miałaś kiedyś problem z zamówieniem?'] },
  { title: 'Ekologia w życiu codziennym', help: ['Czy segregujesz śmieci?', 'Jak można oszczędzać wodę i energię?', 'Co robi twoje miasto dla środowiska?'] },
  { title: 'Święta i tradycje', help: ['Jakie święto jest najważniejsze w twoim kraju?', 'Jak się je obchodzi?', 'Czym różni się od świąt w Polsce?'] },
  { title: 'Mieszkanie w Polsce', help: ['Gdzie mieszkasz?', 'Jak szukałeś/szukałaś mieszkania?', 'Co ci się podoba w twojej okolicy, a co nie?'] },
  { title: 'Nauka języków obcych', help: ['Jakich języków się uczysz?', 'Jakie metody nauki są najlepsze?', 'Jak będziesz używać polskiego w przyszłości?'] },
  { title: 'Media społecznościowe', help: ['Z jakich portali korzystasz?', 'Ile czasu dziennie spędzasz w internecie?', 'Jakie są plusy i minusy mediów społecznościowych?'] },
];

export const roleplays = [
  { title: 'W hotelu', situation: 'Jesteś w hotelu. Twój pokój jest brudny, a klimatyzacja nie działa. Porozmawiaj z recepcjonistą.', tasks: ['Przedstaw się i podaj numer pokoju.', 'Opisz problem.', 'Poproś o zmianę pokoju.', 'Zapytaj o zniżkę lub rekompensatę.'] },
  { title: 'U lekarza', situation: 'Od trzech dni źle się czujesz. Jesteś u lekarza rodzinnego.', tasks: ['Opisz objawy (np. ból gardła, gorączka).', 'Powiedz, od kiedy jesteś chory/chora.', 'Zapytaj, jak brać leki.', 'Poproś o zwolnienie lekarskie.'] },
  { title: 'Na dworcu', situation: 'Masz bilet na pociąg na jutro rano, ale chcesz pojechać dzisiaj wieczorem. Jesteś przy kasie.', tasks: ['Wyjaśnij sytuację.', 'Zapytaj o godziny pociągów.', 'Zapytaj, czy trzeba dopłacić.', 'Poproś o miejsce przy oknie.'] },
  { title: 'Odwołanie spotkania', situation: 'Umówiłeś/umówiłaś się z kolegą na kino, ale nie możesz przyjść. Dzwonisz do niego.', tasks: ['Przeproś i wyjaśnij, dlaczego nie możesz.', 'Zaproponuj inny termin.', 'Ustalcie godzinę i miejsce.'] },
  { title: 'W sklepie odzieżowym', situation: 'Tydzień temu kupiłeś/kupiłaś kurtkę. Po pierwszym praniu zepsuł się zamek. Wracasz do sklepu.', tasks: ['Opisz problem.', 'Pokaż paragon.', 'Poproś o wymianę albo zwrot pieniędzy.', 'Zareaguj na propozycję sprzedawcy.'] },
  { title: 'Wynajem mieszkania', situation: 'Dzwonisz w sprawie ogłoszenia o wynajmie mieszkania.', tasks: ['Zapytaj o cenę i opłaty.', 'Zapytaj o lokalizację i komunikację.', 'Zapytaj, czy można mieć zwierzęta.', 'Umów się na oglądanie mieszkania.'] },
  { title: 'W urzędzie', situation: 'Jesteś w urzędzie i chcesz złożyć wniosek, ale nie wiesz, jakie dokumenty są potrzebne.', tasks: ['Powiedz, jaką sprawę chcesz załatwić.', 'Zapytaj o potrzebne dokumenty.', 'Zapytaj, ile trzeba czekać.', 'Zapytaj o godziny otwarcia urzędu.'] },
];
