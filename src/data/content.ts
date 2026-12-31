export const navigation = [
  { to: '/paslaugos', label: 'Paslaugos' },
  { to: '/atlikti-darbai', label: 'Projektai' },
  { to: '/terasu-tipai', label: 'Medžiagos' },
  { to: '/patarimai', label: 'Patarimai' },
  { to: '/apie-mus', label: 'Apie mus' },
  { to: '/kontaktai', label: 'Kontaktai' },
] as const

export const QUOTE_LINK = '/kontaktai#uzklausa'
export const GUIDE_LINK = '/terasos-planuokle'

/** Užsakymo eiga. Ikonėlės – components/OrderSteps.tsx (tas pats eiliškumas). */
export const orderSteps = [
  { title: 'Konsultacija', text: 'Aptariame terasos vietą, paskirtį ir lentas.' },
  { title: 'Apžiūra ir matavimai', text: 'Išmatuojame plotą ir aukščius, įvertiname gruntą.' },
  { title: 'Pasiūlymas', text: 'Nurodome darbus, medžiagas, kainą ir terminą.' },
  { title: 'Montavimas', text: 'Įrengiame atramas ir karkasą, klojame lentas.' },
  { title: 'Darbų perdavimas', text: 'Kartu patikriname terasą ir paaiškiname, kaip ją prižiūrėti.' },
]

/** Kas sudaro terasos kainą. Be įmonės įkainių – jie dar nepatvirtinti. */
export const priceParts = {
  materials: [
    { title: 'Lentos', text: 'Didžiausia medžiagų dalis. Impregnuota pušis paprastai pigesnė už termomedieną ir WPC.' },
    { title: 'Pagrindas ir karkasas', text: 'Atramos, sijos, lagės ir tvirtinimo detalės. Aliuminio karkasas brangesnis už medinį.' },
  ],
  labour: [
    { title: 'Plotas ir forma', text: 'Mažos ir nestačiakampės terasos vieno kvadratinio metro įrengimas kainuoja daugiau.' },
    { title: 'Terasos aukštis', text: 'Pakeltai terasai reikia aukštesnių atramų, dažnai ir laiptų bei turėklų.' },
    { title: 'Papildomi darbai', text: 'Senos dangos išardymas, grunto paruošimas, laiptai, turėklai, apšvietimas.' },
  ],
}

/**
 * Rinkos orientyras – NE įmonės kainoraštis.
 * Šaltinis perskaitytas 2026-12-31: https://mdsterasos.lt/terasos-irengimo-kaina/
 */
export const marketPrice = {
  materials: '66–256 €/m²',
  labour: '25–65 €/m²',
  source: 'MDS Terasos',
  url: 'https://mdsterasos.lt/terasos-irengimo-kaina/',
  date: '2026 m. gruodis',
}

/** Terasos sluoksniai iš viršaus žemyn (schema – components/DeckDrawing.tsx). */
export const deckLayers = [
  { id: 'lentos', title: 'Terasinės lentos', text: 'Klojamos su tarpais, kad nubėgtų vanduo ir lentos galėtų plėstis.' },
  { id: 'lages', title: 'Lagės', text: 'Laiko lentas. Atstumą tarp lagių nurodo lentų gamintojas.' },
  { id: 'sijos', title: 'Sijos', text: 'Perduoda apkrovą atramoms. Žemose terasose jų gali nebūti.' },
  { id: 'atramos', title: 'Atramos', text: 'Sraigtiniai poliai, betoniniai pamatai arba reguliuojamos atramos. Tipas priklauso nuo grunto ir aukščio.' },
  { id: 'vedinimas', title: 'Vėdinimas', text: 'Po lentomis paliekamas oro tarpas, kad karkasas galėtų išdžiūti.' },
  { id: 'vanduo', title: 'Vandens nutekėjimas', text: 'Danga įrengiama su nedideliu nuolydžiu nuo namo, vanduo neturi kauptis po terasa.' },
] as const
export type LayerId = (typeof deckLayers)[number]['id']
