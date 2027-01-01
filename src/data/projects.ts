import type { ImageKey } from './images.ts'
import type { Situation } from './situations.ts'

/**
 * PROJEKTŲ PAVYZDŽIAI – vienas duomenų šaltinis galerijai, projekto puslapiui ir užklausai.
 *
 * Nuotraukos iliustracinės (Unsplash), tai NE įmonės atlikti darbai. Todėl skiriama:
 *  - `visible`  – kas iš tikrųjų matoma nuotraukoje;
 *  - `scenario` – pavyzdinis sprendimas, kokį tokiai terasai būtų galima siūlyti;
 *  - `area`     – pavyzdinis plotas, ne nuotraukos terasos matmuo.
 * Tikram klientui: įkelkite jo nuotraukas ir duomenis, nustatykite DEMO_PROJECTS = false.
 */
export const DEMO_PROJECTS = true

export interface Project {
  /** Naudojamas adresuose – nekeisti. */
  slug: string
  title: string
  /** Danga, matoma nuotraukoje. */
  cover: string
  material: 'medine' | 'wpc'
  work: 'nauja' | 'atnaujinimas'
  /** Pavyzdinis plotas, m². */
  area: number
  situation: Situation
  visible: string
  scenario: string[]
  extras?: string[]
  images: ImageKey[]
}

export const projects: Project[] = [
  {
    slug: 'wpc-terasa-prie-namo-pusyne',
    title: 'Terasa prie stiklinio fasado',
    cover: 'WPC lentos',
    material: 'wpc',
    work: 'nauja',
    area: 70,
    situation: 'prie-namo',
    visible: 'Šviesių lentų terasa eina palei du namo fasadus. Lentos paklotos statmenai stiklinėms durims.',
    scenario: [
      'Atramos parenkamos pagal gruntą, ant jų montuojamas aliuminio karkasas.',
      'Terasos aukštis derinamas su durų slenksčiu, paliekant vietos vandeniui nubėgti.',
      'WPC lentos tvirtinamos paslėptomis detalėmis pagal gamintojo instrukciją.',
    ],
    images: ['namas-stiklinis-fasadas'],
  },
  {
    slug: 'daugiapakope-sodo-terasa',
    title: 'Kelių lygių medinė terasa',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 55,
    situation: 'nuolydis',
    visible: 'Terasa pritaikyta sklypo nuolydžiui: viršuje stalas ir kėdės, žemiau laiptai ir augalų lysvė. Kraštai aptverti turėklais.',
    scenario: [
      'Kiekvienam lygiui įrengiamos atskiros atramos ir karkasas.',
      'Laiptai ir turėklai montuojami prie karkaso, ne prie lentų.',
      'Lysvės atskiriamos nuo medinio karkaso, kad drėgna žemė su juo nesiliestų.',
    ],
    extras: ['Laiptai', 'Turėklai'],
    images: ['keli-lygiai-1', 'keli-lygiai-2', 'keli-lygiai-3'],
  },
  {
    slug: 'terasa-su-placiais-laiptais',
    title: 'Pakelta terasa su laiptais',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 30,
    situation: 'nuolydis',
    visible: 'Pakelta terasa po stogu, į ją veda keturių pakopų mediniai laiptai. Aplink – skalda.',
    scenario: [
      'Atramos ir sijos įrengiamos po visa terasa, karkasas lieka vėdinamas iš šonų.',
      'Pakopų aukštis ir gylis apskaičiuojami pagal terasos aukštį.',
      'Laiptai remiasi į atskirą pagrindą.',
    ],
    extras: ['Laiptai'],
    images: ['laiptai-i-terasa'],
  },
  {
    slug: 'terasa-su-pergole',
    title: 'Terasa po metaline pergole',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 45,
    situation: 'prie-namo',
    visible: 'Ilga terasa palei stiklinį fasadą. Virš jos – tamsi metalinė pergolė, kraštas aptvertas turėklais.',
    scenario: [
      'Pergolės kolonos tvirtinamos prie savo pamatų, ne prie terasos lentų.',
      'Lentos klojamos išilgai terasos, sandūros paskirstomos per kelias lages.',
      'Pergolės konstrukciją ir tvirtinimą prie pastato turi suprojektuoti specialistas.',
    ],
    extras: ['Pergolė', 'Turėklai'],
    images: ['metaline-pergole'],
  },
  {
    slug: 'pilka-wpc-terasa-su-suolu',
    title: 'Šviesiai pilka WPC terasa',
    cover: 'WPC lentos',
    material: 'wpc',
    work: 'nauja',
    area: 40,
    situation: 'mazas-kiemas',
    visible: 'Šviesiai pilkų lentų terasa su tamsiais metaliniais turėklais, stalu ir minkštais lauko baldais. Skersinė lenta dalija dangą į dvi dalis.',
    scenario: [
      'Skersinė lenta uždengia sandūras, kai terasa ilgesnė už vieną lentą.',
      'Po ja montuojama papildoma lagė.',
      'WPC lentų galai uždengiami kraštine lenta arba gamintojo dangteliais.',
    ],
    extras: ['Turėklai'],
    images: ['wpc-poilsio-zona', 'wpc-stalas'],
  },
  {
    slug: 'erdvi-lauko-poilsio-zona',
    title: 'Didelė terasa prieš namą',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 120,
    situation: 'prie-namo',
    visible: 'Didelio ploto terasa su takeliu į namą. Viduryje paliktas žalias plotas ir žemas suolas.',
    scenario: [
      'Didelis plotas dalijamas į atskirus karkaso laukus.',
      'Prieš montuojant išlyginamas gruntas ir numatoma, kur nubėgs vanduo.',
      'Aplink žalią plotą karkasas sutvirtinamas papildomomis lagėmis.',
    ],
    images: ['didele-terasa'],
  },
  {
    slug: 'kompaktiska-sodo-terasa',
    title: 'Pakelta terasa tarp medžių',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 12,
    situation: 'mazas-kiemas',
    visible: 'Nedidelė pakelta medinė terasa po medžiu. Į ją veda akmeniniai laiptai, kraštai aptverti turėklais.',
    scenario: [
      'Nelygiame sode terasa pakeliama ant atramų, todėl žemės lyginti nereikia.',
      'Po lentomis paliekamas tarpas orui judėti.',
      'Atramos išdėstomos taip, kad nebūtų pažeistos medžių šaknys.',
    ],
    images: ['sodo-laiptai'],
  },
  {
    slug: 'terasa-su-suolu-prie-stikliniu-duru',
    title: 'Terasa su pakyla prie durų',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 35,
    situation: 'prie-namo',
    visible: 'Prie stiklinių durų įrengta pakyla, nuo jos nulipama į žemesnę terasos dalį. Miško pusėje – mediniai turėklai.',
    scenario: [
      'Pakyla išlygina durų slenksčio ir terasos aukščių skirtumą.',
      'Jos karkasas montuojamas ant pagrindinio terasos karkaso.',
      'Mediena alyvuojama, tarpai tarp lentų paliekami vandeniui nubėgti.',
    ],
    extras: ['Laiptai', 'Turėklai'],
    images: ['pakyla-prie-namo'],
  },
  {
    slug: 'wpc-terasa-su-lauko-virtuve',
    title: 'Terasa su vieta kepsninei',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'nauja',
    area: 25,
    situation: 'mazas-kiemas',
    visible: 'Rudų lentų terasa su kepsnine, kampine lauko sofa ir lempučių girlianda. Kraštą juosia medinė tvorelė.',
    scenario: [
      'Vieta kepsninei numatoma atokiau nuo sienų ir baldų, pagal jos gamintojo nurodymus.',
      'Apšvietimo kabeliai nutiesiami prieš klojant lentas.',
      'Po kepsnine klojamas nedegus kilimėlis.',
    ],
    extras: ['Apšvietimas'],
    images: ['vakaro-terasa'],
  },
  {
    slug: 'patamsejusios-terasos-atnaujinimas',
    title: 'Tamsi medinė terasa',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'atnaujinimas',
    area: 28,
    situation: 'atnaujinimas',
    visible: 'Tamsi medinė terasa su mediniais turėklais prie rąstinio namo. Terasa tik iš dalies dengta stogu.',
    scenario: [
      'Patikrinama, ar tvirtos lagės, atramos ir turėklai.',
      'Pakeičiamos suskilusios arba supuvusios lentos.',
      'Paviršius nuplaunamas, prireikus šlifuojamas ir alyvuojamas.',
    ],
    images: ['tamsi-terasa'],
  },
  {
    slug: 'terasos-dangos-ir-tureklu-keitimas',
    title: 'Pakelta terasa su turėklais',
    cover: 'Medinės lentos',
    material: 'medine',
    work: 'atnaujinimas',
    area: 22,
    situation: 'atnaujinimas',
    visible: 'Pakelta terasa prie vieno aukšto namo. Turėklai nudažyti šviesiai pilkai, po terasa auga žolė.',
    scenario: [
      'Nuimama sena danga ir įvertinamos sijos bei atramos.',
      'Tvirtas karkasas paliekamas, silpnos vietos sustiprinamos arba keičiamos.',
      'Klojama nauja danga, prireikus pakeičiami ir turėklų stulpeliai.',
    ],
    extras: ['Turėklai', 'Senos dangos išardymas'],
    images: ['pakelta-terasa'],
  },
  {
    slug: 'medines-terasos-keitimas-wpc',
    title: 'Rifliuotų lentų terasa',
    cover: 'Rifliuotos medinės lentos',
    material: 'medine',
    work: 'atnaujinimas',
    area: 32,
    situation: 'atnaujinimas',
    visible: 'Rusvos rifliuotos lentos prie lentomis apkaltos sienos. Terasos kampe kraštinė lenta paklota įstrižai.',
    scenario: [
      'Susidėvėjusios lentos keičiamos naujomis rifliuotomis medinėmis lentomis.',
      'Patikrinama, ar atstumas tarp esamų lagių tinka pasirinktoms lentoms. Jei per didelis, lagių pridedama.',
      'Naujos lentos alyvuojamos, kad saulėje lėčiau pilkėtų.',
    ],
    extras: ['Senos dangos išardymas'],
    images: ['lentos-seseliai'],
  },
]

export const getProject = (slug: string | null | undefined) => projects.find((p) => p.slug === slug)
