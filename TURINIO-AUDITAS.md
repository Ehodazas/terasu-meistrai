# Turinio ir spalvų auditas (2027-01-01)

Vertinta pagal naudą lankytojui, ne pagal žodžių skaičių. Žodžiai – puslapio tekstas be meniu ir poraštės.

## Puslapių paskirtis
| Puslapis | Ko lankytojas ateina | Žodžių prieš → po |
|---|---|---|
| Pradžia | Suprasti, kas daroma, ir pasirinkti kelią toliau | 551 → 547 |
| Paslaugos | Sužinoti, ką apima konkretus darbas | 258 → 396 |
| Medžiagos | Išsirinkti lentas | 751 → 790 |
| Projektai (sąrašas) | Pamatyti panašią terasą | 162 → 162 |
| Projekto puslapis (12) | Kas matoma ir kaip būtų įrengta | 97–110 → 97–110 |
| Patarimai: medinė ar WPC | Pasirinkti pagal savo situaciją | 188 → 298 |
| Patarimai: priežiūra | Ką daryti kiekvieną sezoną ir kada kviesti meistrą | 182 → 227 |
| Patarimai: atramos | Suprasti atramų skirtumus | 183 → 183 |
| Apie mus | Kaip dirbama ir dėl ko sutariama | 216 → 229 |
| Terasos užklausa | Apgalvoti projektą ir biudžetą | 47 → 53, santraukoje + kainos orientyras |
| Kontaktai | Susisiekti | 116 → 116 |

## Rasti pasikartojimai
| Kas kartojosi | Kur | Sprendimas |
|---|---|---|
| Darbų sąrašas „montuojame, klojame, įrengiame“ | Pradžios baneris, „Apie“, paslaugų blokas, „Apie mus“ | „Apie“ – kaip renkamas sprendimas; sąrašas liko baneryje ir paslaugose |
| „Kartu patikriname terasą ir paaiškiname, kaip prižiūrėti“ | Surinkimo animacija ir užsakymo eiga, beveik žodis žodin; trečią kartą „Apie“ | Animacijoje – tarpas prie sienos ir vėdinimas; eigoje – ko reikia iš kliento |
| „Atramos, karkasas, lentos“ | Animacija ir eigos 4 žingsnis | Liko tik animacijoje |
| Trys privalumai po užsakymo eiga | Kartojo paslaugas, kainą ir instrukciją | Pašalinti; „kaina dalimis“ perkelta į eigos 3 žingsnį, instrukcija – į „Apie mus“ |
| DUK „Kokias medžiagas galima pasirinkti?“ | Iškart po medžiagų skilties | Pakeistas klausimu apie žiemą |
| DUK „Ar galite įrengti tik karkasą?“ | Tas pats paslaugos aprašyme | Atsakymo esmė perkelta į aprašymą; naujas klausimas apie seną terasą |
| DUK „Ar WPC reikia prižiūrėti?“ | Tas pats palyginimo lentelėje | Pakeistas klausimu apie medinį karkasą |
| Straipsnis „Medinė ar WPC“ | Keturios dalys kartojo lentelės eilutes | Šeši pasirinkimo atvejai ir trys klausimai sau |
| „Apie mus“: kam, kaip, kada atnaujinti | Paslaugos ir pradžia | Keturi darbo principai |
| Turėklai „prie karkaso“ | Trijuose projektuose | Liko viename projekte ir paslaugoje |
| Paslaugų nuotraukos | Tos pačios trys kaip pradžioje | Trys kitos iš turimo rinkinio |

## Palikta sąmoningai
- „Gauti pasiūlymą“, kontaktai ir kvietimas puslapio gale – lankytojas gali apsispręsti bet kurioje vietoje.
- Trumpi paslaugų ir medžiagų pristatymai pradžioje – tai nuorodos į išsamesnį puslapį.
- Kainos orientyras pradžioje, medžiagų puslapyje ir užklausos santraukoje – tie patys skaičiai iš vienos vietos (`content.ts`), vis kitame sprendimo etape.
- Klausimas apie senos terasos atnaujinimą – vienas dažniausių, atsakymas trumpas.
- „Daugiau nei 14 metų“ ir skaičiai pradžioje bei „Apie mus“.
- Pastabos, kad duomenys pavyzdiniai – be jų demonstracinė svetainė klaidintų.
- Komandos nuotrauka pradžioje ir „Apie mus“ – tinkamų darbo proceso nuotraukų yra tik kelios.

## Nuoseklumas
Kaina: visur tas pats šaltinis ir data, visur parašyta, kad tai ne įmonės kainoraštis. Terminas: visur „įrašome į pasiūlymą“. Garantija: konkretaus laikotarpio niekur nėra, sutariama prieš darbus; gamintojo garantija siejama su instrukcija.

## Hero vaizdo įrašas
Priežastis: įrašo prašyta tik įkėlus visą puslapį, tada dar laukta 600 ms, o pasirodydamas jis 500 ms ryškėjo. Failo dydis beveik nelėmė.
Dabar paleidžia trumpas scenarijus pačiame HTML, nelaukdamas svetainės kodo. Po įrašu – tas pats pirmasis kadras. Failai nekeisti.

„Safari“: per anksti paprašytas įrašas testų „Safari“ variklyje neleido puslapiui baigti įsikelti, todėl ten jis paleidžiamas iškart po įkėlimo (be 600 ms laukimo ir ryškėjimo). Tikrame „iPhone“ nematuota.

Laikas nuo atvėrimo iki matomo judesio, tuščias podėlis, 3 matavimų mediana (`.qa/vstart.mjs`, vietinis serveris):
| Sąlygos | Prieš | Po | Pagrindinis vaizdas (LCP) prieš → po |
|---|---|---|---|
| Kompiuteris, be ribojimo | 2,10 s | 0,64 s | 1,04 → 0,51 s |
| Kompiuteris, 20 Mb/s | 2,18 s | 0,67 s | 0,90 → 0,60 s |
| Telefonas, 4G 9 Mb/s, lėtas procesorius | 4,23 s | 1,85 s | 2,07 → 0,86 s |
| Telefonas, 1,6 Mb/s, lėtas procesorius | 5,14 s | 2,68 s | 2,26 → 2,25 s |

## Spalvos
Paletė nekeista: eglių žalia, medaus, šviesiai žalsva dera su mediena nuotraukose ir įraše. Pataisyta tik tai, kas matuojant buvo per blanku:
| Vieta | Prieš | Po |
|---|---|---|
| Nuorodos pabraukimas geltoname bloke | 1,2:1 | 7,7:1 (tamsus) |
| „240+“ langelis tamsiame fone | 1,2:1 | 10,6:1 (šviesus), „Apie mus“ – eglių žalias |
| Aktyvus filtras, meniu punktas, klausimų eiga | 2,35:1 | 3,2:1 (`larch-line`) |
| Pasirinkimo mygtukų rėmeliai | 1,4–1,6:1 | 3,3–3,7:1 (`field`) |

Taip pat pataisyta: kompiuteryje dvi medžiagų nuotraukos buvo 545 px, kitos dvi 163 px aukščio; dabar visos vienodos.
