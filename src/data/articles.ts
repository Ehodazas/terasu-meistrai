import type { ImageKey } from './images.ts'

export interface Article {
  /** Naudojamas adresuose – nekeisti. */
  slug: string
  title: string
  excerpt: string
  image: ImageKey
  sections: { heading: string; paragraphs: string[]; list?: string[] }[]
}

export const articles: Article[] = [
  {
    slug: 'medine-ar-wpc-terasa',
    title: 'Medinė ar WPC terasa?',
    excerpt: 'Kuo skiriasi priežiūra, atnaujinimas ir kaip lentos keičiasi lauke.',
    image: 'wpc-rifliuotos',
    sections: [
      {
        heading: 'Priežiūra',
        paragraphs: [
          'Medinę terasą reikia plauti ir alyvuoti. Nealyvuota mediena saulėje papilkėja. Tai nėra gedimas, tačiau paviršius gali greičiau skilinėti.',
          'WPC lentas pakanka plauti. Jų spalva laikui bėgant taip pat gali šiek tiek pasikeisti – kiek, nurodo gamintojas.',
        ],
      },
      {
        heading: 'Paviršiaus atnaujinimas',
        paragraphs: [
          'Įbrėžtą arba papilkėjusią medieną galima nušlifuoti ir alyvuoti iš naujo. WPC lentos paprastai nešlifuojamos, todėl stipriai pažeistą lentą tenka keisti.',
        ],
      },
      {
        heading: 'Drėgmė ir šiluma',
        paragraphs: [
          'Mediena brinksta ir traukiasi nuo drėgmės, WPC plečiasi nuo šilumos. Abiem atvejais tarp lentų paliekami tarpai. Jų dydį nurodo gamintojas.',
          'Tamsios lentos saulėje įkaista labiau už šviesias. Jei terasa bus pietinėje pusėje, paprašykite pavyzdžio ir palaikykite jį saulėje.',
        ],
      },
      {
        heading: 'Ką palyginti prieš perkant',
        paragraphs: ['Lygindami pasiūlymus žiūrėkite ne tik lentų kainą:'],
        list: [
          'koks atstumas tarp lagių reikalingas pasirinktoms lentoms',
          'ar į kainą įtrauktas karkasas ir tvirtinimo detalės',
          'ar WPC lenta pilnavidurė, ar turi apsauginį sluoksnį',
          'kokiomis sąlygomis galioja gamintojo garantija',
        ],
      },
    ],
  },
  {
    slug: 'medines-terasos-prieziura',
    title: 'Medinės terasos priežiūra',
    excerpt: 'Darbai pavasarį, vasarą, rudenį ir žiemą.',
    image: 'serksnas',
    sections: [
      {
        heading: 'Pavasarį – patikrinti ir nuplauti',
        paragraphs: [
          'Patikrinkite, ar nejuda lentos, ar neišlindę varžtai, ar tvirtai laikosi turėklai. Išvalykite tarpus tarp lentų ir nuplaukite terasą vandeniu, šepečiu ir medienai skirta priemone.',
          'Aukšto slėgio plovykla gali pakelti medienos plaušą. Jei ją naudojate, pasirinkite mažą slėgį ir laikykite antgalį toliau nuo lentų.',
        ],
      },
      {
        heading: 'Vasarą – alyvuoti',
        paragraphs: [
          'Alyvuojama sausa ir švari mediena, kai kelias dienas nenumatoma lietaus. Alyva tepama plonu sluoksniu išilgai rievių, neįsigėręs perteklius nušluostomas.',
          'Alyva suvilgytos šluostės gali savaime užsidegti. Išskleiskite jas džiūti lauke arba laikykite sandariame metaliniame inde su vandeniu.',
        ],
      },
      {
        heading: 'Rudenį – nušluoti lapus',
        paragraphs: ['Šlapi lapai palieka dėmių ir sulaiko drėgmę. Nušluokite juos nuo lentų ir iš tarpų, patraukite vazonus ir kilimėlius.'],
      },
      {
        heading: 'Žiemą – atsargiai valyti sniegą',
        paragraphs: ['Naudokite plastikinį arba medinį kastuvą ir stumkite sniegą išilgai lentų. Prieš barstydami druską pasitikrinkite, ar ją leidžia lentų ir tvirtinimo detalių gamintojai.'],
      },
    ],
  },
  {
    slug: 'terasos-pagrindas',
    title: 'Kaip parenkamos terasos atramos',
    excerpt: 'Sraigtiniai poliai, betoniniai pamatai ir reguliuojamos atramos.',
    image: 'karkaso-lentos',
    sections: [
      {
        heading: 'Nuo ko priklauso pasirinkimas',
        paragraphs: ['Atramos parenkamos pagal gruntą, terasos aukštį ir numatomą apkrovą. Todėl prieš siūlant sprendimą vietą reikia apžiūrėti.'],
      },
      {
        heading: 'Sraigtiniai poliai',
        paragraphs: ['Metaliniai poliai įsukami į gruntą, todėl nereikia kasti ir laukti, kol sukietės betonas. Juos gali būti sunku įsukti ten, kur daug akmenų, šaknų ar statybinio laužo.'],
      },
      {
        heading: 'Betoniniai pamatai',
        paragraphs: ['Tinka, kai atramoms tenka didelė apkrova, pavyzdžiui, prie laiptų ar pergolės kolonų. Reikia kasimo darbų ir laiko betonui sukietėti. Pamatų gylis derinamas su grunto įšalu.'],
      },
      {
        heading: 'Reguliuojamos atramos',
        paragraphs: ['Plastikinės atramos statomos ant tvirto pagrindo: betono, trinkelių ar sutankintos skaldos. Jų aukštis reguliuojamas, todėl patogu išlyginti nedidelius nelygumus.'],
      },
      {
        heading: 'Ką patikrinti prieš klojant lentas',
        paragraphs: ['Vėliau šias vietas pasiekti sunku:'],
        list: [
          'ar atstumas tarp lagių atitinka lentų gamintojo reikalavimą',
          'ar po terasa gali judėti oras',
          'ar vanduo nubėga nuo namo',
          'ar po terasa paklota geotekstilė, neleidžianti augti piktžolėms',
        ],
      },
    ],
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)
