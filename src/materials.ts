type Text = { pl: string; en: string };

export interface Material {
  /** Plik: public/dokumenty/<file>. Zamiast pliku może być `url`. */
  file?: string;
  /** Materiał innej instytucji: link do pliku PDF na jej stronie (nie kopiujemy cudzych plików bez zgody). */
  url?: string;
  label: Text;
  /** Angielska wersja pliku, jeśli jest. Bez niej strona EN podaje polski plik z dopiskiem „in Polish”. */
  fileEn?: string;
  /** Autorzy opracowania, np. „Jan Kowalski, Anna Nowak”. */
  authors?: string;
  /** Wydawca, gdy materiał nie jest nasz. */
  source?: Text;
}

export interface MaterialSection {
  /** Kotwica w adresie: /materialy/#<id> */
  id: string;
  title: Text;
  color: 'navy' | 'orange' | 'blue';
  icon: 'people' | 'swim' | 'aid' | 'report';
  files: Material[];
}

/** Działy strony „Materiały do pobrania”. Jak dodać plik lub dział: docs/materialy.md */
export const materialSections: MaterialSection[] = [
  { id: 'seniorzy', title: { pl: 'Dla seniorów', en: 'For seniors' }, color: 'navy', icon: 'people', files: [
    { file: 'seniorzy-bezpieczni-w-sieci-skrypt.pdf', label: { pl: 'Seniorzy – bezpieczni w sieci (skrypt)', en: 'Seniors – safe online (course handbook)' }, authors: 'Anna Żynda, Arkadiusz Żynda' },
  ] },
  { id: 'rodzice', title: { pl: 'Dla rodziców: bezpieczne dzieci nad wodą', en: 'For parents: keeping children safe near water' }, color: 'blue', icon: 'swim', files: [
    {
      url: 'https://www.gov.pl/attachment/abb318d9-8d98-4b13-b5aa-a14e514602ea',
      label: { pl: 'Bezpieczna woda. Zasady bezpiecznego zachowania nad wodą, w wodzie i na wodzie (broszura 2026)', en: 'Safe water. Rules for staying safe by, in and on the water (2026 brochure)' },
      source: { pl: 'Ministerstwo Sportu i Turystyki', en: 'Ministry of Sport and Tourism of Poland' },
    },
  ] },
  { id: 'pierwsza-pomoc', title: { pl: 'Pierwsza pomoc', en: 'First aid' }, color: 'orange', icon: 'aid', files: [
    {
      url: 'https://pacjent.gov.pl/print/pdf/node/4416',
      label: { pl: 'Pierwsza pomoc to Twój obowiązek', en: 'First aid is your duty' },
      source: { pl: 'Narodowy Fundusz Zdrowia', en: 'National Health Fund of Poland (NFZ)' },
    },
  ] },
];
