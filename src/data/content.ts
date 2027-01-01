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

/** Kliento kelias: kas vyksta ir ko reikia iš jo. Techniniai statybos etapai – tik buildStages. */
export const orderSteps = [
  { title: 'Konsultacija', text: 'Papasakojate, kur bus terasa ir kam ją naudosite. Pravers vietos nuotraukos ir apytiksliai matmenys.' },
  { title: 'Apžiūra ir matavimai', text: 'Atvykstame sutartu laiku. Parodykite, kur po žeme eina vamzdžiai ir kabeliai.' },
  { title: 'Pasiūlymas', text: 'Gaunate darbų terminą ir kainą, kurioje medžiagos ir darbai nurodyti atskirai.' },
  { title: 'Montavimas', text: 'Sutariame pradžios dieną ir kur sudėti medžiagas. Jums lieka atlaisvinti vietą.' },
  { title: 'Darbų perdavimas', text: 'Terasą apžiūrime kartu. Paaiškiname, kaip prižiūrėti jūsų pasirinktas lentas.' },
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
  /** Tie patys rėžiai skaičiais – užklausos santraukos orientyrui. */
  range: { materials: [66, 256], labour: [25, 65] },
  source: 'MDS Terasos',
  url: 'https://mdsterasos.lt/terasos-irengimo-kaina/',
  date: '2026 m. gruodis',
}

/** Kaip surenkama konstrukcija – tik technika, be užsakymo eigos (components/DeckAssembly.tsx, tas pats eiliškumas). */
export const buildStages = [
  { title: 'Atramos', text: 'Sraigtiniai poliai, betoniniai pamatai arba reguliuojamos atramos – pagal gruntą ir aukštį.' },
  { title: 'Sijos', text: 'Perduoda apkrovą atramoms. Žemose terasose jų gali nebūti.' },
  { title: 'Lagės', text: 'Laiko lentas. Atstumą tarp jų nurodo lentų gamintojas.' },
  { title: 'Lentos', text: 'Klojamos su tarpais ir nedideliu nuolydžiu nuo namo, kad nubėgtų vanduo.' },
  { title: 'Baigta terasa', text: 'Ties namo siena lieka tarpas, po lentomis juda oras, todėl konstrukcija po lietaus išdžiūsta.' },
]
