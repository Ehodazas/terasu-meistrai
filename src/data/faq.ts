/** Klausimai suskirstyti pagal puslapį. Neklausiama to, kas tame pačiame puslapyje jau atsakyta kitoje skiltyje. */
export interface Question { q: string; a: string }

export const faqHome: Question[] = [
  {
    q: 'Kiek kainuoja terasos įrengimas?',
    a: 'Orientacinės rinkos kainos nurodytos šiame puslapyje prie medžiagų. Jūsų terasos kainą labiausiai keičia lentos, karkasas ir aukštis nuo žemės, o mažos terasos kvadratinis metras kainuoja brangiau. Tikslią sumą įrašome į pasiūlymą po apžiūros.',
  },
  {
    q: 'Kiek laiko trunka darbai?',
    a: 'Trukmė priklauso nuo ploto, aukščio, grunto, oro sąlygų ir medžiagų pristatymo. Darbų pradžią ir trukmę įrašome į pasiūlymą.',
  },
  {
    q: 'Ar terasą galima įrengti žiemą?',
    a: 'Galima, jei gruntas neįšalęs ir vieta be sniego. Betoniniams pamatams ir alyvavimui reikia šiltesnio oro, todėl šiuos darbus kartais tenka atidėti.',
  },
  {
    q: 'Ar galima atnaujinti esamą terasą?',
    a: 'Taip, jei tvirtas karkasas. Tada pakanka pakeisti pažeistas lentas ir atnaujinti paviršių arba pakloti naują dangą. Jei supuvusios lagės ar atramos, jas reikia keisti.',
  },
]

export const faqServices: Question[] = [
  {
    q: 'Ar išardote ir išvežate seną terasą?',
    a: 'Taip, jei dėl to sutariame iš anksto. Ar išvežti verta viską, paaiškėja per apžiūrą: tvirtą karkasą kartais galima palikti.',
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
    q: 'Ar WPC lentas galima kloti ant medinio karkaso?',
    a: 'Dažnai galima, jei tai leidžia lentų gamintojas. Karkasas turi būti tvirtas ir lygus, o atstumas tarp lagių – toks, kokio reikia pasirinktoms lentoms.',
  },
]
