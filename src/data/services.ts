import type { ImageKey } from './images.ts'

export interface Service {
  /** Naudojamas adresuose (/paslaugos#slug) – nekeisti. */
  slug: string
  title: string
  /** Vienas sakinys pagrindiniam puslapiui. */
  short: string
  text: string
  /** Ką paslauga apima – rodoma tik paslaugų puslapyje. */
  includes: string[]
  /** Ką verta nurodyti užklausoje – rodoma tik pradžioje. */
  prepare: string[]
  image: ImageKey
  /** Užpildo užklausos formą. */
  enquiry: { work?: 'nauja' | 'atnaujinimas' | 'konstrukcija'; material?: 'medine' | 'wpc' }
  link?: { to: string; label: string }
}

export const services: Service[] = [
  {
    slug: 'mediniu-terasu-irengimas',
    title: 'Medinių terasų įrengimas',
    short: 'Impregnuotos pušies, maumedžio ir termomedienos lentos.',
    text: 'Klojame impregnuotos pušies, maumedžio ir termomedienos lentas. Jei dar nežinote, kurios tinka, aptariame, kiek saulės gaus terasa ir ar norėsite ją alyvuoti.',
    includes: [
      'Atramos ir medinis arba aliuminio karkasas',
      'Skylės varžtams ties lentų galais, kad mediena neskiltų',
      'Tarpai tarp lentų vandeniui nubėgti',
      'Alyvavimas, kai mediena pakankamai sausa',
    ],
    prepare: ['Apytikslis plotas arba matmenys', 'Aukštis nuo žemės iki durų slenksčio', 'Ar terasa bus saulėje, ar pavėsyje'],
    image: 'didele-terasa',
    enquiry: { work: 'nauja', material: 'medine' },
    link: { to: '/terasu-tipai', label: 'Palyginti medieną' },
  },
  {
    slug: 'wpc-terasu-irengimas',
    title: 'WPC terasų įrengimas',
    short: 'Medienos plaušų ir polimerų lentos, kurių nereikia alyvuoti.',
    text: 'Klojame pagal gamintojo instrukciją, nes jos nesilaikant gali nebegalioti lentų garantija. Nuo instrukcijos priklauso ir karkasas.',
    includes: [
      'Atstumas tarp lagių pagal pasirinktas lentas',
      'Tvirtinimas paslėptomis detalėmis, jei jos tinka lentoms',
      'Tarpai lentoms plėstis nuo šilumos',
      'Lentų galų ir terasos kraštų apdaila',
    ],
    prepare: ['Apytikslis plotas arba matmenys', 'Pagrindas: gruntas, betonas ar trinkelės', 'Norima lentų spalva'],
    image: 'wpc-poilsio-zona',
    enquiry: { work: 'nauja', material: 'wpc' },
    link: { to: '/terasu-tipai#wpc-kompozitas', label: 'Daugiau apie WPC lentas' },
  },
  {
    slug: 'terasu-konstrukciju-montavimas',
    title: 'Terasų konstrukcijų montavimas',
    short: 'Atramos, sijos ir lagės. Galima užsakyti atskirai.',
    text: 'Įrengiame atramas, sijas ir lages, o lentas galite pakloti patys. Prieš pradedant reikia žinoti, kokios tai bus lentos: nuo jų priklauso atstumas tarp lagių.',
    includes: [
      'Atramos pagal gruntą ir terasos aukštį',
      'Medinis arba aliuminio karkasas',
      'Nuolydis nuo namo ir tarpas orui po terasa',
      'Tvirtinimo vietos laiptams ir turėklams',
    ],
    prepare: ['Kokias lentas klosite ir koks jų storis', 'Ar sklypas lygus, ar su nuolydžiu', 'Ar bus laiptai, turėklai arba pergolė'],
    image: 'karkasas',
    enquiry: { work: 'konstrukcija' },
    link: { to: '/patarimai/terasos-pagrindas', label: 'Kaip parenkamos atramos' },
  },
  {
    slug: 'senu-terasu-atnaujinimas',
    title: 'Senų terasų atnaujinimas',
    short: 'Pažeistų lentų keitimas, šlifavimas, alyvavimas, nauja danga.',
    text: 'Pirmiausia patikriname karkasą. Nuo jo priklauso, ar užteks atnaujinti paviršių, ar reikės daugiau darbų.',
    includes: [
      'Pažeistų lentų keitimas',
      'Šlifavimas ir alyvavimas',
      'Nauja danga ant esamo karkaso',
      'Supuvusių lagių ir atramų keitimas',
    ],
    prepare: ['Kiek terasai metų ir kokios lentos', 'Kurios vietos linksta arba pūva', 'Ar norite palikti tą pačią dangą'],
    image: 'pakelta-terasa',
    enquiry: { work: 'atnaujinimas' },
  },
  {
    slug: 'terasu-laiptai-ir-turekliai',
    title: 'Laiptų ir turėklų montavimas',
    short: 'Naujoms ir jau įrengtoms terasoms.',
    text: 'Laiptų ir turėklų reikia, kai terasa pakelta nuo žemės. Montuojame juos kartu su nauja terasa arba prie jau esamos.',
    includes: [
      'Pakopų aukštis ir gylis pagal terasos aukštį',
      'Atskiras pagrindas laiptams',
      'Turėklų stulpeliai, tvirtinami prie karkaso, ne prie lentų',
    ],
    prepare: ['Terasos aukštis nuo žemės', 'Kur reikia laiptų ir kokio pločio', 'Medinių ar metalinių turėklų norite'],
    image: 'laiptai-i-terasa',
    enquiry: {},
  },
  {
    slug: 'terasu-prieziura',
    title: 'Terasų priežiūra',
    short: 'Plovimas, tvirtinimo patikra, medienos alyvavimas.',
    text: 'Tinka terasai, kurios karkasas tvirtas, bet paviršius nešvarus, išblukęs arba atsilaisvino varžtai.',
    includes: [
      'Plovimas ir tarpų tarp lentų valymas',
      'Varžtų, turėklų ir laiptų patikra',
      'Medinių lentų alyvavimas',
      'Dėmių valymas nuo WPC lentų',
    ],
    prepare: ['Plotas ir lentų rūšis', 'Kada terasa paskutinį kartą alyvuota', 'Ar yra dėmių arba judančių lentų'],
    image: 'lentos-seseliai',
    enquiry: { work: 'atnaujinimas' },
    link: { to: '/patarimai/medines-terasos-prieziura', label: 'Priežiūra pagal sezoną' },
  },
]
