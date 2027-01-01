import type { ImageKey } from './images.ts'

export interface Article {
  /** Naudojamas adresuose – nekeisti. */
  slug: string
  title: string
  excerpt: string
  image: ImageKey
  sections: { heading: string; paragraphs: string[]; list?: string[]; link?: { to: string; label: string } }[]
}

export const articles: Article[] = [
  {
    slug: 'medine-ar-wpc-terasa',
    title: 'Medinė ar WPC terasa?',
    excerpt: 'Šeši dažni atvejai: kuri danga tinka labiau ir į ką atkreipti dėmesį.',
    image: 'wpc-rifliuotos',
    sections: [
      {
        heading: 'Nenorite terasos alyvuoti',
        paragraphs: [
          'Paprasčiau bus su WPC: lentas pakanka plauti. Kitas kelias – medinė terasa, kuriai leidžiate papilkėti. Termomediena ir maumedis pilkėja ir be alyvos, tik paviršius gali greičiau skilinėti.',
        ],
      },
      {
        heading: 'Terasa bus pietinėje pusėje, vaikščiosite basomis',
        paragraphs: [
          'Čia spalva svarbesnė už medžiagą: tamsios lentos įkaista labiau už šviesias. Paprašykite pavyzdžio, palikite jį valandą saulėje ir palieskite. Jei renkatės tarp dviejų WPC spalvų, išbandykite abi.',
        ],
      },
      {
        heading: 'Terasa bus šešėlyje arba po medžiais',
        paragraphs: [
          'Lapai, žiedadulkės ir samanos kaupiasi ant bet kokios dangos. WPC plauti paprasčiau, nes nereikia saugoti alyvos. Jei renkatės medieną, palikite po terasa vietos orui: pavėsyje ji džiūsta lėčiau. Giliai rifliuotą paviršių valyti sunkiau nei lygų.',
        ],
      },
      {
        heading: 'Biudžetas ribotas',
        paragraphs: [
          'Mažiausia pradinė kaina paprastai yra impregnuotos pušies. Prie jos pridėkite alyvą ir savo laiką. Taupyti karkaso sąskaita neverta: lentas vėliau galima pakeisti, o dėl silpnų atramų tektų ardyti visą terasą.',
        ],
      },
      {
        heading: 'Terasoje stovės kepsninė ir sunkūs baldai',
        paragraphs: [
          'Iškritusi žarija WPC paviršių gali išlydyti, ir tokią lentą tenka keisti. Medyje lieka apdegusi vieta, kurią dažnai galima nušlifuoti. Abiem atvejais po kepsnine patieskite nedegų kilimėlį, o baldų kojas apklijuokite, kad nebraižytų.',
        ],
      },
      {
        heading: 'Keičiate tik dangą, karkasas lieka',
        paragraphs: [
          'Išmatuokite atstumą tarp esamų lagių. WPC lentoms jis dažnai turi būti mažesnis nei medinėms, todėl gali tekti pridėti lagių. Jei karkaso keisti nenorite, paprasčiau rinktis tokio pat storio medines lentas.',
        ],
      },
      {
        heading: 'Jei vis dar dvejojate',
        paragraphs: ['Atsakykite sau į tris klausimus:'],
        list: [
          'Ar po penkerių metų dar norėsite alyvuoti terasą?',
          'Ar patiks, jei danga laikui bėgant keisis ir atrodys natūraliai?',
          'Ar svarbiau mažesnė kaina dabar, ar mažiau darbo vėliau?',
        ],
        link: { to: '/terasu-tipai#palyginimas', label: 'Visų medžiagų palyginimo lentelė' },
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
      {
        heading: 'Kada vien priežiūros nebepakanka',
        paragraphs: ['Šiuos požymius geriau parodyti meistrui, nes problema gali būti po lentomis:'],
        list: [
          'lenta linksta po koja arba mediena minkšta, kai paspaudžiate atsuktuvu',
          'varžtas sukasi, bet nebesiveržia',
          'juda turėklai arba laiptų pakopa',
          'po lietaus toje pačioje vietoje ilgai stovi vanduo',
        ],
        link: { to: '/paslaugos#senu-terasu-atnaujinimas', label: 'Senų terasų atnaujinimas' },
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
