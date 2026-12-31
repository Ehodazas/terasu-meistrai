import type { ImageKey } from './images.ts'

export interface Service {
  /** Naudojamas adresuose (/paslaugos#slug) – nekeisti. */
  slug: string
  title: string
  /** Vienas sakinys pagrindiniam puslapiui. */
  short: string
  text: string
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
    text: 'Įrengiame impregnuotos pušies, maumedžio ir termomedienos terasas. Sumontuojame karkasą, klojame lentas ir alyvuojame paviršių.',
    image: 'pakyla-prie-namo',
    enquiry: { work: 'nauja', material: 'medine' },
    link: { to: '/terasu-tipai', label: 'Palyginti medieną' },
  },
  {
    slug: 'wpc-terasu-irengimas',
    title: 'WPC terasų įrengimas',
    short: 'Medienos plaušų ir polimerų lentos, kurių nereikia alyvuoti.',
    text: 'WPC lentos gaminamos iš medienos plaušų ir polimerų. Montuojame jas pagal gamintojo instrukciją: laikomės nurodyto atstumo tarp lagių ir paliekame tarpus lentoms plėstis.',
    image: 'wpc-stalas',
    enquiry: { work: 'nauja', material: 'wpc' },
    link: { to: '/terasu-tipai#wpc-kompozitas', label: 'Daugiau apie WPC lentas' },
  },
  {
    slug: 'terasu-konstrukciju-montavimas',
    title: 'Terasų konstrukcijų montavimas',
    short: 'Atramos, sijos ir lagės. Galima užsakyti atskirai.',
    text: 'Įrengiame atramas, montuojame sijas ir lages. Šį darbą galima užsakyti atskirai, jei lentas klosite patys.',
    image: 'karkasas',
    enquiry: { work: 'konstrukcija' },
    link: { to: '/patarimai/terasos-pagrindas', label: 'Kaip parenkamos atramos' },
  },
  {
    slug: 'senu-terasu-atnaujinimas',
    title: 'Senų terasų atnaujinimas',
    short: 'Pažeistų lentų keitimas, šlifavimas, alyvavimas, nauja danga.',
    text: 'Įvertiname lentų ir karkaso būklę. Pakeičiame pažeistas dalis, šlifuojame ir alyvuojame medieną arba klojame naują dangą.',
    image: 'pakelta-terasa',
    enquiry: { work: 'atnaujinimas' },
  },
  {
    slug: 'terasu-laiptai-ir-turekliai',
    title: 'Laiptų ir turėklų montavimas',
    short: 'Naujoms ir jau įrengtoms terasoms.',
    text: 'Montuojame laiptus, pakopas ir turėklus naujoms bei jau įrengtoms terasoms. Matmenis ir tvirtinimą parenkame pagal terasos aukštį.',
    image: 'laiptai-i-terasa',
    enquiry: {},
  },
  {
    slug: 'terasu-prieziura',
    title: 'Terasų priežiūra',
    short: 'Plovimas, tvirtinimo patikra, medienos alyvavimas.',
    text: 'Nuplauname terasą, patikriname tvirtinimo detales ir alyvuojame medines lentas. WPC lentas tik plauname.',
    image: 'tamsi-terasa',
    enquiry: { work: 'atnaujinimas' },
    link: { to: '/patarimai/medines-terasos-prieziura', label: 'Priežiūra pagal sezoną' },
  },
]
