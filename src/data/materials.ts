import type { ImageKey } from './images.ts'

export interface Material {
  /** Naudojamas adresuose (/terasu-tipai#slug) – nekeisti. */
  slug: string
  name: string
  short: string
  text: string
  /** Katalogui pradžioje: po vieną sakinį, išsamiau – palyginimo lentelėje. */
  pros: string
  cons: string
  /** Tęsia „Rinkitės, jei …“. */
  fit: string
  image: ImageKey
  material: 'medine' | 'wpc'
  facts: { look: string; care: string; renew: string; price: string; install: string; check: string }
}

/**
 * Savybės aprašytos bendrai. Šaltiniai (DESIGN.md „Research“): Thermory ir Lunawood
 * montavimo instrukcijos, Trex montavimo instrukcija, MDS Terasos kainos.
 */
export const materials: Material[] = [
  {
    slug: 'impregnuota-mediena',
    name: 'Impregnuota mediena',
    short: 'Pušies lentos, apsaugotos nuo puvinio. Paprastai pigiausias pasirinkimas.',
    text: 'Dažniausiai tai pušis, slėgio kameroje įmirkyta apsauginiu tirpalu. Tirpalas saugo nuo puvinio, bet mediena ir toliau brinksta, traukiasi ir saulėje keičia spalvą.',
    pros: 'Apsaugota nuo puvinio, paviršių galima šlifuoti.',
    cons: 'Džiūdama traukiasi, reikia periodiškai alyvuoti.',
    fit: 'svarbiausia pradinė kaina ir terasą alyvuoti nesunku.',
    image: 'pavyzdys-pusis',
    material: 'medine',
    facts: {
      look: 'Matomos šakos ir rievės. Nauja lenta dažnai žalsva arba rusva.',
      care: 'Plauti ir periodiškai alyvuoti.',
      renew: 'Galima šlifuoti, paskui paviršių reikia vėl apsaugoti.',
      price: 'Paprastai mažiausia iš keturių.',
      install: 'Drėgna lenta džiūdama susitraukia, todėl tarpai parenkami pagal medienos drėgmę.',
      check: 'Impregnavimo klasę: lentoms ir su gruntu besiliečiančioms atramoms ji skiriasi.',
    },
  },
  {
    slug: 'maumedis',
    name: 'Maumedis',
    short: 'Tankesnė už pušį mediena su ryškiomis rievėmis.',
    text: 'Maumedžio mediena tankesnė už pušies ir sakinga. Lentos gali skilinėti, iš jų gali išsiskirti sakai, ypač pirmaisiais metais.',
    pros: 'Tankesnis už pušį, paviršių galima atnaujinti.',
    cons: 'Gali skilinėti, iš pradžių išsiskiria sakai.',
    fit: 'patinka ryškus medienos raštas ir netrukdo smulkūs įtrūkimai.',
    image: 'pavyzdys-maumedis',
    material: 'medine',
    facts: {
      look: 'Gelsvai arba rausvai ruda. Neapsaugota saulėje pilkėja.',
      care: 'Plauti. Alyvuoti, jei norima išlaikyti spalvą.',
      renew: 'Galima šlifuoti ir alyvuoti iš naujo.',
      price: 'Paprastai didesnė nei impregnuotos pušies.',
      install: 'Skylės varžtams gręžiamos iš anksto, kad lentų galai neskiltų.',
      check: 'Lentų rūšį ir drėgmę.',
    },
  },
  {
    slug: 'termomediena',
    name: 'Termomediena',
    short: 'Karščiu ir garais apdorota mediena, mažiau brinksta ir traukiasi.',
    text: 'Mediena, dažniausiai pušis arba uosis, kaitinama aukštoje temperatūroje naudojant garus. Po apdorojimo ji sugeria mažiau drėgmės, bet tampa trapesnė.',
    pros: 'Mažiau sugeria drėgmės, brinksta ir traukiasi.',
    cons: 'Trapesnė už neapdorotą medieną.',
    fit: 'norite tolygios spalvos ir medienos, kuri mažiau deformuojasi.',
    image: 'pavyzdys-termo',
    material: 'medine',
    facts: {
      look: 'Tolygiai ruda. Neapsaugota saulėje pilkėja.',
      care: 'Plauti. Spalvai išlaikyti – alyva su pigmentu.',
      renew: 'Galima atsargiai šlifuoti ir alyvuoti iš naujo.',
      price: 'Pušies termomediena brangesnė už impregnuotą pušį.',
      install: 'Atstumas tarp lagių – pagal gamintojo instrukciją. Naudojami nerūdijančiojo plieno varžtai.',
      check: 'Medienos rūšį ir apdorojimo klasę: lentos turi būti skirtos lauko sąlygoms.',
    },
  },
  {
    slug: 'wpc-kompozitas',
    name: 'WPC lentos',
    short: 'Medienos plaušų ir polimerų kompozitas. Alyvuoti nereikia.',
    text: 'WPC (angl. wood-plastic composite) – medienos plaušų ir polimerų kompozitas. Lentos būna tuščiavidurės ir pilnavidurės, su apsauginiu sluoksniu arba be jo.',
    pros: 'Nereikia alyvuoti ir dažyti.',
    cons: 'Paprastai nešlifuojama, tamsi saulėje įkaista.',
    fit: 'nenorite alyvuoti ir patinka vienodas paviršius.',
    image: 'wpc-lentos',
    material: 'wpc',
    facts: {
      look: 'Vienoda spalva, paviršius rifliuotas arba su medienos raštu.',
      care: 'Plauti, riebalų dėmes valyti iš karto.',
      renew: 'Paprastai nešlifuojama. Tinka tik gamintojo nurodyti būdai.',
      price: 'Labai skiriasi, pilnavidurės lentos paprastai brangesnės.',
      install: 'Lentos plečiasi nuo šilumos, todėl paliekami gamintojo nurodyti tarpai.',
      check: 'Garantijos sąlygas ir lentos sandarą. Tamsios lentos saulėje įkaista labiau.',
    },
  },
]

export const comparisonRows: { key: keyof Material['facts']; label: string }[] = [
  { key: 'look', label: 'Išvaizda' },
  { key: 'care', label: 'Priežiūra' },
  { key: 'renew', label: 'Paviršiaus atnaujinimas' },
  { key: 'price', label: 'Lentų kaina' },
  { key: 'install', label: 'Montavimas' },
  { key: 'check', label: 'Ką patikrinti perkant' },
]
