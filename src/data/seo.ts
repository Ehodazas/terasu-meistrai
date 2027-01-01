import { articles } from './articles.ts'
import { projects } from './projects.ts'

export interface SeoEntry {
  path: string
  title: string
  description: string
}

const brand = 'Terasų meistrai'

export const seo = {
  home: {
    path: '/',
    title: `Medinių ir WPC terasų įrengimas | ${brand}`,
    description: 'Įrengiame medines ir WPC terasas, montuojame karkasus, laiptus ir turėklus, atnaujiname esamas terasas. Projektai, medžiagos, kainos sudedamosios dalys.',
  },
  services: {
    path: '/paslaugos',
    title: `Terasų įrengimo paslaugos | ${brand}`,
    description: 'Medinių ir WPC terasų įrengimas, konstrukcijų, laiptų ir turėklų montavimas, senų terasų atnaujinimas ir priežiūra.',
  },
  materials: {
    path: '/terasu-tipai',
    title: `Terasų medžiagos: mediena ir WPC lentos | ${brand}`,
    description: 'Impregnuotos medienos, maumedžio, termomedienos ir WPC lentų palyginimas: išvaizda, priežiūra, atnaujinimas, kaina ir montavimas.',
  },
  projects: {
    path: '/atlikti-darbai',
    title: `Terasų projektai | ${brand}`,
    description: 'Medinių ir WPC terasų pavyzdžiai prie namo, mažame kieme, sklype su nuolydžiu ir atnaujinant seną terasą.',
  },
  about: {
    path: '/apie-mus',
    title: `Apie mus | ${brand}`,
    description: 'Terasas įrengiame daugiau nei 14 metų. Kaip dirbame: apžiūra prieš pasiūlymą, lentos pagal vietą, montavimas pagal instrukciją ir sutarta garantija.',
  },
  contact: {
    path: '/kontaktai',
    title: `Kontaktai ir užklausa | ${brand}`,
    description: 'Pateikite užklausą dėl terasos įrengimo arba atnaujinimo. Telefonas, el. paštas, darbo laikas ir aptarnaujama teritorija.',
  },
  privacy: {
    path: '/privatumo-politika',
    title: `Privatumo politika | ${brand}`,
    description: 'Kokius duomenis įvedate užklausos formoje ir kas su jais daroma demonstracinėje svetainėje.',
  },
  advice: {
    path: '/patarimai',
    title: `Patarimai apie terasas | ${brand}`,
    description: 'Kada rinktis medinę, kada WPC terasą, medinės terasos priežiūra pagal sezoną, terasos atramų parinkimas.',
  },
  planner: {
    path: '/terasos-planuokle',
    title: `Terasos užklausa | ${brand}`,
    description: 'Atsakykite į kelis klausimus apie planuojamą terasą. Matysite santrauką, o nurodę plotą – ir orientacinę rinkos kainą.',
  },
} satisfies Record<string, SeoEntry>

export function projectSeo(slug: string): SeoEntry | undefined {
  const p = projects.find((x) => x.slug === slug)
  return p && { path: `/atlikti-darbai/${p.slug}`, title: `${p.title} | ${brand}`, description: `${p.visible.split('. ')[0]}. Terasos pavyzdys su iliustracine nuotrauka.` }
}

export function articleSeo(slug: string): SeoEntry | undefined {
  const a = articles.find((x) => x.slug === slug)
  return a && { path: `/patarimai/${a.slug}`, title: `${a.title} | ${brand}`, description: `${a.excerpt} Praktiniai patarimai planuojantiems arba jau turintiems terasą.` }
}

export const allSeoRoutes: SeoEntry[] = [...Object.values(seo), ...projects.map((p) => projectSeo(p.slug)!), ...articles.map((a) => articleSeo(a.slug)!)]
