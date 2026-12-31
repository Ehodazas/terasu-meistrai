/** Klausimai suskirstyti pagal puslapį, kad atsakymai nesikartotų. */
export interface Question { q: string; a: string }

export const faqHome: Question[] = [
  {
    q: 'Kiek kainuoja terasos įrengimas?',
    a: 'Kainą sudaro medžiagos ir montavimo darbai. Ji priklauso nuo ploto, lentų, karkaso, terasos aukščio ir papildomų darbų. Tikslią sumą nurodome pasiūlyme, kai apžiūrime vietą.',
  },
  {
    q: 'Kiek laiko trunka darbai?',
    a: 'Trukmė priklauso nuo ploto, aukščio, grunto, oro sąlygų ir medžiagų pristatymo. Darbų pradžią ir trukmę įrašome į pasiūlymą.',
  },
  {
    q: 'Kokias medžiagas galima pasirinkti?',
    a: 'Impregnuotą medieną, maumedį, termomedieną arba WPC lentas. Pasirinkti padeda trys dalykai: biudžetas, terasos vieta ir tai, ar norite terasą alyvuoti.',
  },
  {
    q: 'Ar galima atnaujinti esamą terasą?',
    a: 'Taip, jei tvirtas karkasas. Tada pakanka pakeisti pažeistas lentas ir atnaujinti paviršių arba pakloti naują dangą. Jei supuvusios lagės ar atramos, jas reikia keisti.',
  },
]

export const faqServices: Question[] = [
  {
    q: 'Ar galite įrengti tik karkasą?',
    a: 'Taip. Įrengiame atramas ir karkasą, o lentas galite pakloti patys. Prieš montuojant reikia žinoti, kokias lentas pasirinksite, nes nuo jų priklauso atstumas tarp lagių.',
  },
  {
    q: 'Ar įrengiate terasas kavinėms ir kitiems verslo objektams?',
    a: 'Taip. Prieš darbus suderiname numatomą apkrovą, reikalavimus objektui ir laiką, kada montavimas mažiausiai trukdytų.',
  },
  {
    q: 'Ar terasai reikia statybą leidžiančio dokumento?',
    a: 'Tai priklauso nuo terasos ploto ir aukščio, jos ryšio su pastatu ir sklypo vietos. Prieš pradėdami darbus pasitikslinkite savivaldybės administracijoje arba su projektuotoju.',
  },
]

export const faqMaterials: Question[] = [
  {
    q: 'Kaip dažnai alyvuoti medinę terasą?',
    a: 'Pagal alyvos gamintojo nurodymus ir paviršiaus būklę. Saulėtoje, dažnai naudojamoje terasoje alyva nusidėvi greičiau. Jei vanduo nebesilaiko lašais, o greitai įsigeria, terasą laikas alyvuoti.',
  },
  {
    q: 'Ar WPC terasą reikia prižiūrėti?',
    a: 'Alyvuoti ir dažyti nereikia, bet plauti būtina. Lapai, riebalai ir samanos palieka dėmių ant bet kokios dangos.',
  },
]
