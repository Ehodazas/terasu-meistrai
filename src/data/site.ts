/**
 * ĮMONĖS DUOMENYS
 * Visi kontaktai yra PAVYZDINIAI. Prieš paleidžiant svetainę klientui įrašykite
 * tikrus duomenis ir nustatykite `isPlaceholder: false` – dings „pavyzdinis“ žymos.
 */
export const site = {
  name: 'Terasų meistrai',
  /** Svetainės adresas be brūkšnio gale (canonical, sitemap, Open Graph). */
  url: 'https://ehodazas.github.io/terasu-meistrai',
  isPlaceholder: true,

  /** Patirtis metais ir įgyvendintų projektų skaičius (rodoma su „+“ pradžioje ir „Apie mus“). */
  experience: 14,
  /** PAVYZDINIS skaičius – pakeiskite tikru. */
  projectsDone: 240,

  phone: '+370 600 00000',
  phoneHref: 'tel:+37060000000',
  email: 'info@terasu-meistrai.example',

  hours: [
    { days: 'Pirmadienis–penktadienis', time: '8.00–18.00 val.' },
    { days: 'Šeštadienis', time: 'susitarus' },
  ],

  region: 'Vilniaus, Kauno ir Klaipėdos apskrityse',
  serviceArea: ['Vilniaus apskritis', 'Kauno apskritis', 'Klaipėdos apskritis'],
} as const
