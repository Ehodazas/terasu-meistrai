# DESIGN.md – Terasų meistrai (demonstracinė svetainė)

> Vienintelis dizaino sprendimų šaltinis. Puslapių paskirtis ir turinio paskirstymas – [TURINIO-AUDITAS.md](TURINIO-AUDITAS.md). Tekstų pakeitimai – [TEKSTU-AUDITAS.md](TEKSTU-AUDITAS.md), problemos – [PROBLEMU-REGISTRAS.md](PROBLEMU-REGISTRAS.md).

## Project passport
- Type: service – parduodamas darbas, ne prekė.
- Site model: service/leads – tikslas yra užklausa dėl terasos įrengimo.
- Design variance V 6/10 – pakopomis paslinktos nuotraukos ir įkirptas hero; navigacija, formos ir skaitymo tvarka įprastos.
- Motion intensity M 4/10 – vienas įvadinis judesys, brėžinio nubrėžimas, kitur tik atsakas į veiksmą.
- Visual density D 4/10 – sprendimui reikia palyginimo ir kainos duomenų, bet jie duodami dalimis.

## Business
- Offer / area: medinių ir WPC terasų įrengimas, konstrukcijos, laiptai, turėklai, atnaujinimas, priežiūra. Regionas pavyzdinis: Vilniaus, Kauno ir Klaipėdos apskritys.
- Goal: užklausa. Vienintelis pagrindinis veiksmas visoje svetainėje – „Gauti pasiūlymą“.
- Audience: namų savininkai, dažnai telefonu; rūpi kaina, medžiaga, priežiūra, ar sena terasa dar tinkama.
- Content status: demo site. Įmonė, kontaktai, projektai ir plotai pavyzdiniai; nuotraukos – Unsplash (sąrašas `src/data/photos.json`).

## Research (2026-12-31, naršyklėje atverta 1440 ir 390 px)
- Depth: standard – paslaugų svetainė be sudėtingų integracijų, sena versija jau turėjo struktūrą.
- Sources (visi verified, jei nenurodyta kitaip):
  - S1 https://terasu.eu/ – H1 „Svajonių terasa prasideda čia“ 56 px ant patamsintos nuotraukos, skaičių juosta, du CTA; 10 857 px aukščio.
  - S2 https://mdsterasos.lt/ – parduotuvė: žinutės juosta, karuselė, plaukiojantis „konsultantas“.
  - S3 https://mdsterasos.lt/terasos-irengimo-kaina/ – vieši kainų rėžiai: medžiagos 66–256 €/m², darbas 25–65 €/m². Naudingiausias kainos paaiškinimas rinkoje.
  - S4 https://terasosirengimas.lt/ – „Jūsų svajonių terasa“, tamsi nuotrauka, bendro pobūdžio pastraipa vietoj faktų.
  - S5 https://timberoasis.lt/ – trumpas vieno ekrano puslapis.
  - S6 https://avprojects.lt/terasos-planas/ – techniškas konstrukcijos aprašymas, bet be aiškaus brėžinio.
  - S7 https://2mbaltic.lt/ – platus tiekėjo katalogas.
  - S8 https://svajoniuterasos.lt/ – trumpa vizitinė svetainė.
  - S9 https://woodoutlet.lt/duk – išsamiausi klausimai: alyvavimas, tarpai, lagės.
  - S10 https://thermory.com/ – hero iš penkių vertikalių kategorijų plokščių; medžiaga rodoma stambiai.
  - S11 https://www.timbertech.com/ – lentos spalva pirma, techniniai duomenys antri.
  - S12 https://www.deckorators.com/ – projektai pagal situaciją.
  - S13 https://www.andysturgeon.com/ – sodo architektūra: didelės nuotraukos, labai mažai teksto.
  - S14 https://lucianogiubbilei.com/ – nuotraukų mastelio kaita vietoj vienodų kortelių.
- Neatsidarė: msterasos.lt, terasa.lt/terasos-irengimas, millboard.co.uk (403), kebony.com (saugumo patikra). Trex plano puslapis matytas tik 1440 px.
- Competitor scores (evaluation.md; greitis, prieinamumas ir priežiūra nematuoti, todėl jiems įrašytas vidurinis 2 kaip assumption):
  - S1 terasu.eu – 33/52: stiprūs faktai, garantijos ir kainos skaičiuoklės kelias; silpna – šabloninis hero ir šūkis.
  - S4 terasosirengimas.lt – 17/52: tekstas be faktų, šūkis vietoj paslaugos, prastas kontrastas.
- Market does well: telefonas matomas iš karto; S1 ir S3 kalba apie kainą atvirai.
- Everyone repeats: tamsinta nuotrauka su baltu tekstu, „svajonių terasa“, skaičių juosta, vienodos paslaugų kortelės.
- Buyer's questions: kiek kainuoja, kuo skiriasi mediena ir WPC, kiek priežiūros, ar galima atnaujinti seną (S3, S9).
- Terminai 9 LT svetainėse: „lagės“ 6 prieš „lagai“ 1; „alyvuoti“ 8 prieš „aliejuoti“ 1.
- Technology: React + Vite, iš anksto sugeneruotas HTML, CSS ir WAAPI judesiui. GSAP pašalinta: jos judesius atstoja CSS. Trečiųjų šalių skriptų nėra, kaina 0 €.
- The one difference: konstrukcija ir medžiaga rodomos kaip architektūros brėžinyje, o pakopos – pačios terasos forma – yra puslapio struktūra.

### Papildomi pavyzdžiai (2027-01-01, atverti 1440 px, tik pradžios puslapiai)
- bandbcabinets.net – kategorijų sąrašas tekstu, šalia dvi nuotraukos → paslaugų pavadinimai visada matomi, vaizdas papildo.
- fevelectrical.co.uk – elektros skydelis kaip meniu; prie projekto lentelė „apimtis“ → lentų stovas kaip meniu; projektuose eilutė „Darbai“.
- tucksjoinery.co.uk – projektas aprašytas medžiagomis ir matmenimis, be šūkių → trumpi faktai vietoj pažadų.
- giltedgebathrooms.co.uk – neatsivėrė (adresas nerastas), not verified.

### Research → decisions
| Finding (S# or URL; verified / assumption) | Applied to | Decision in this design |
|---|---|---|
| S1, S4: tamsinta nuotrauka su baltu tekstu kairėje (verified) | composition | Nuotrauka netamsinama: šviesus blokas įkerpa ją pakopomis, tekstas ant vientiso fono |
| S14, S13: mastelio kaita vietoj kortelių tinklelio (verified) | composition, layout | Projektai 7/5 → 4/4/4 → 5/7, kiekvienas vienu lygiu žemiau; be rėmelių ir šešėlių |
| S2, S4: geltona, ruda, juoda viena ant kitos (verified) | colour | Žalsvai pilkas fonas, eglių žalia konstrukcijai, maumedžio spalva tik veiksmui |
| S10: neutralus groteskas ir stambi medžiaga (verified) | type | Vienas šriftas Schibsted Grotesk su lietuviškomis raidėmis; hierarchija dydžiu, ne antru šriftu |
| S12: projektai pagal situaciją; S3: kaina dalimis (verified) | functions | Situacijos ir medžiagos filtras, užklausa pagal projektą, kaina atskirta į medžiagas ir darbą |
| S6: konstrukcija tik tekstu (verified) | functions, motion | Aksonometrinis brėžinys, nubrėžiamas statybos tvarka: atramos → sijos → lagės → lentos |
| S2: karuselė ir plaukiojantys langai trukdo skaityti (verified) | motion | Nieko nejuda savaime; judesys tik įkėlus, pasirodžius brėžiniui arba po veiksmo |

### Ką perėmėme ir ko atsisakėme
| Šaltinis | Pastebėta | Pritaikyta | Sąmoningai atmesta |
|---|---|---|---|
| Thermory | Medžiaga stambiai, vertikaliomis plokštėmis | Keturi medžiagų pavyzdžiai kaip skirtingo ilgio lentos | Juodas fonas, plokštės hero vietoje |
| Luciano Giubbilei | Skirtingi nuotraukų dydžiai, ramybė | Pakopomis paslinkti projektai | Beveik be teksto: mūsų lankytojui reikia faktų |
| MDS Terasos (kaina) | Medžiagos ir darbas atskirai | Kainos skiltis su šaltiniu ir data | Parduotuvės juostos, karuselė, iššokantis konsultantas |
| terasu.eu | Kaina ir nuotraukos įkėlimas – antras veiksmas | Antras kelias „Atsakyti į klausimus“ | Skaičių juosta, šūkis, tamsintas hero |

## Business functionality
| Feature | Behaviour | Data / integration | Test tag |
|---|---|---|---|
| Navigacija | Meniu, telefono meniu, inkarai, grąžinama slinkimo vieta | – | @navigation, @loading |
| Projektų filtrai | Situacija × medžiaga, būsena adrese, tuščias rezultatas su dviem išeitimis | `projects.ts` | @filters |
| Užklausa pagal projektą | Projektas, danga, pavyzdinis plotas ir priedai perkeliami adresu; viską galima pašalinti | `lib/enquiry.ts` | @enquiry |
| Terasos užklausa | 5–6 klausimai, tik tinkami pasirinktam darbui; plotas, matmenys arba „nežinau“; naujai terasai santraukoje – rinkos kainos orientyras pagal plotą | ta pati, `marketPrice` | @guide |
| Lentų katalogas | Pradžioje: pasirinkus lentą atsiveria terasa, privalumai, trūkumai, priežiūra, kaina žodžiais; lentos perkeliamos į formą (`lenta=`) | `materials.ts` | @boards |
| Paslaugų eilutės | Šešios eilutės atsiveria žemyn; paslauga perkeliama į formą (`paslauga=`) | `services.ts` | @services |
| Kontaktų forma | Vardas ir telefonas arba el. paštas; demo režime nesiunčia | `VITE_FORM_ENDPOINT` (tuščia) | @contact-form |
| Nuotraukų peržiūra | Naršyklės `dialog`, rodyklės, braukimas, Escape | – | @gallery |
| Konstrukcijos brėžinys | Numeris ar eilutė išryškina dalį; visi paaiškinimai matomi ir be to | `content.ts` | @drawing |
- Skambinimo mygtukas (@call): telefone vien juoda ragelio ikona apačioje dešinėje, be juostos ir numerio (savininko sprendimas). Numeris iš `site.ts`.
- Atsisakyta: 3D planuoklės ir įmonės kainos skaičiuoklės (nėra tikrų įkainių; rodomas tik rinkos orientyras), žemėlapio (nėra adreso), atsiliepimų ir skaičių juostos (nėra faktų), analitikos.

## Brand
- 3 adjectives: konkretus, ramus, meistriškas.
- Tone: „jūs“. Taip: „Klojame lentas ir alyvuojame paviršių.“ Ne: „Terasos, kuriose norisi būti“.

## Concept
- Sentence: svetainė sudėta iš lentų – nuotraukos ir medžiagos guli greta su siaurais tarpais, o viena terasa eina per visus puslapius: kontūru fone ir surenkama slenkant.
- Hero: kairėje antraštė ir du veiksmai ant blankaus terasos brėžinio, dešinėje 18 s vaizdo montažas iki ekrano krašto. Pirmas kadras – lentų klojimas. Be rėmelio ir laiptelių; įrašas sukasi nuolat, be valdymo.
- Signature element: terasa, kuri slenkant surenkama – atramos → sijos → lagės → lentos → baigta terasa (`DeckAssembly.tsx`). Atsako į klausimą „už ką moku, jei lentų dar nematyti?“
- Skirtumas nuo registro: iki šiol buvo tamsus foto hero, Manrope + Inter, skyriai 01–06. Visa tai pašalinta.

### Skirtumas nuo „Ąžuolo Baldai“ V1 ir kitų portfelio darbų
| | Ąžuolo Baldai V1 | Terasų meistrai |
|---|---|---|
| Hero | Interjero nuotrauka ir balta persidengianti kortelė | Šviesi plokštuma, kuri pakopomis įkerpa lauko nuotrauką |
| Šriftas | Playfair Display + Manrope | Schibsted Grotesk |
| Spalvos | Kreminė, ąžuolo žalia, šilta ruda | Žalsvai pilka, eglių žalia, maumedžio geltona |
| Mygtukai | Apvalūs | Stačiakampiai su „lentos briauna“ |
| Projektai | Vienodų langelių baldų katalogas | Skirtingų proporcijų pakopos |
| Struktūra | Gaminių grupės → dirbtuvės | Paslaugos → projektai → medžiagos → konstrukcija → kaina |
| Judesys | Nuotraukų pasirodymas | Pakopų pakilimas ir brėžinio nubrėžimas |
| Nuotaika | Paveldas, interjeras | Statyba, sodo architektūra |
- Atpažinimo testas be logotipo: Ąžuolo V1 išduoda serifas ir baldai kambaryje, šią – pakopų kontūras ir brėžinys.
- Bendra ir palikta sąmoningai: mygtukas „Gauti pasiūlymą“ (pageidauta užduotyje), užsakymo eiga su linijinėmis ikonomis (pageidauta užduotyje), DUK.
- Sąmoningai nekartota: persidengianti balta kortelė, serifas, apvalūs mygtukai, vienodų kortelių tinklelis, skaičiai ir užrašai virš antraščių.

## Tokens
| Token | Value | Note |
|---|---|---|
| paper / lichen / line | #f3f4ef / #e2e7db / #c9d0c0 | fonai ir skirtukai |
| ink / ink-2 | #18221d / #47524b | tekstas; ink-2 ant lichen 6,5:1 |
| spruce / spruce-2 | #20332a / #2c4438 | konstrukcija ir poraštė |
| larch / larch-2 / larch-deep | #e6a653 / #d8923a / #87500f | veiksmas; tekstas ant larch – ink 7,7:1 |
| larch-line / field | #bf771f / #7d897f | būsenų linijos ir pasirinkimų rėmeliai, ≥3:1 ant šviesaus fono; larch-2 – tik mygtuko užvedimui |
| error | #a3271b | formų klaidos |
| type | sm 15, base 17, lg 20, h3 21–26, h2 30–46, h1 36–72 px | viena skalė |
| radius / shadow | 0 / tik mygtuko 4 px briauna | lentos forma |

## Art direction
- Nuotraukos: terasa dienos šviesoje, matoma danga ir ryšys su namu arba sodu. Be žmonių, žiūrinčių į kamerą. Viena atmesta kaip dirbtinai sugeneruota, viena – nes grindys buvo plytelės.
- Projektuose atskirta „kas matoma nuotraukoje“ ir „pavyzdinis sprendimas“.
- Pirmas telefono ekranas: nuotrauka, H1, vienas sakinys, du veiksmai.

## Motion plan (personality: tvirtas ir ramus, kaip dedama lenta; leading lens: product UI; amount follows the concept)
| Animation | Interaction thesis | Trigger | Tool | Reduced-motion fallback |
|---|---|---|---|---|
| Hero vaizdo įrašas | Rodo, kaip terasa atsiranda: nuo matavimo iki baigto vaizdo | iš karto, scenarijus pačiame HTML (nelaukia kodo), kartojasi nuolat; nematomas pristabdomas | `<video>`, be garso | rodoma nuotrauka, įrašas nesiunčiamas |
| Terasos surinkimas | Slenkant kiekviena konstrukcijos dalis nusileidžia į vietą | slinkimas, etapo mygtukas | CSS sticky + klasės, 0,45 s | sumontuotas brėžinys ir visi paaiškinimai iš karto |
| Nuotraukų atidengimas | Nuotrauka atsidengia kaip klojama lenta | slinkimas, tik nuo 1024 px | CSS view timeline | pilna nuotrauka |
| Filtrai | Likę projektai nuslenka į naują vietą | pasirinkimas | WAAPI FLIP 280 ms | keičiasi iš karto |
| Klausimų žingsnis | Pirmyn – iš dešinės, atgal – iš kairės | mygtukas | WAAPI 200 ms | keičiasi iš karto |
| DUK, meniu, peržiūra, mygtukas | Parodo, kas pasikeitė | veiksmas | CSS 150–200 ms | be judesio |
- Allowed patterns: išvardyti lentelėje, kitų nėra.
- Motion pass: animate – nuotraukų priartinimas paliktas tik pelei ir sutrumpintas iki 0,3 s, DUK išsiskleidžia per 0,2 s vietoj šuolio, peržiūra atsiranda per 0,18 s; choreograph – hero pakopų tarpai mažėjantys (80, 50 ms) vietoj vienodų, brėžinio lentos sutankintos iki 22 ms, kad visa eilė būtų viena banga.

## Pages & sections
- Pradžia: hero → apie mus su skaičiais (@numbers) → kokios terasos ieškote → paslaugos → terasos surinkimas → medžiagos ir kainos → užsakymo eiga → klausimai ir trumpa užklausa. Kainos sudedamosios dalys – „Terasų medžiagos“ puslapyje.
- Paslaugos, Projektai (12) + projektas, Medžiagos, Patarimai (3), Apie mus, Kontaktai, Terasos užklausa, Privatumo politika, 404. Senieji adresai nepakeisti.

## Decisions log
- 2027-01-01 – lėtu ryšiu (iki 3 Mb/s) hero įrašas paleidžiamas po „load“ ir mažesnis: 1 Mb/s ryšiu puslapis įsikelia per 3,7 s vietoj 6,1 s, įrašas taip pat ankstesnis.
- 2027-01-01 – katalogas ir paslaugos sąmoningai skirtingi: lentos stačios ir prasiskiria į šonus (viena atverta), paslaugos gulsčios ir atsiveria žemyn (gali būti kelios). Atsisakyta plačios paslaugų panoramos: ji užėmė vietą, bet nieko nepaaiškino.
- 2027-01-01 – paslaugų eilutės viena kitos nesuskleidžia: kitaip paspausta eilutė pašoktų aukštyn.
- 2027-01-01 – „prieš ir po“ palyginimas ir medžiagos stambūs planai projektuose nedaromi: tikrų to paties objekto nuotraukų nėra.
- 2027-01-01 – pradžios puslapyje kiekviena nuotrauka rodoma vieną kartą.
- 2027-01-01 – turinys paskirstytas pagal puslapio paskirtį: animacija aiškina techniką, užsakymo eiga – kliento kelią; trys privalumai po eiga pašalinti kaip pakartojimas.
- 2027-01-01 – užklausos santraukoje rodomas rinkos kainos orientyras (savininko prašymas padėti planuoti biudžetą); ne įmonės įkainiai, šaltinis ir data nurodyti.
- 2027-01-01 – hero įrašo prašoma kartu su pirmuoju kadru: LCP nepablogėjo, judesys telefone matomas 2,4 s anksčiau.
- 2026-12-31 – GSAP, Manrope, Inter ir lucide pašalinti – judesiui ir ikonoms pakanka CSS ir kelių SVG.
- 2026-12-31 – puslapiai nebeskaidomi į atskirus failus – taip dingo „Įkeliama…“; kodas mažas.
- 2026-12-31 – adresai palikti, nors keli projektai pervadinti (pvz., `wpc-terasa-su-lauko-virtuve` rodo medinę) – senos nuorodos turi veikti.
- 2026-12-31 – kainos orientyras iš vieno viešo šaltinio su data – savo įkainių demonstracinė įmonė neturi.
- 2026-12-31 – demonstracinė svetainė lieka indeksuojama, kaip ir buvo – sprendimą dėl `noindex` priima savininkas.
- 2026-12-31 – registro „vengtini“ sutapimai: „Gauti pasiūlymą“ ir užsakymo eiga palikti, nes nurodyti užduotyje.
- 2026-12-31 – testų serveris suspaudžia tekstinius failus kaip „GitHub Pages“ – be to „Lighthouse“ matavo aplinką, kokios lankytojai negauna.
- 2026-12-31 – puslapis hidratuojamas dalimis, stiliai įrašyti į HTML, šriftai siunčiami iš karto, atidengimas slenkant telefone išjungtas – pradžios greitis telefone nuo 83 iki 91 (tas pats serveris, 3 matavimų mediana).
- 2026-12-31 – eksperimentas šakoje `eksperimentas-judantis-hero`: išbandytos keičiamos nuotraukos (`/?hero=foto`), persidengiantis blokas ir plati juosta (atmesti). Pasirinkta kryptis – vaizdo montažas pagal savininko pavyzdį. TimberTech ir Deckorators taip pat rodo 14–15 s įrašą.
- 2026-12-31 – banerio įrašas be pauzės mygtuko, ragelis be juostos: galutinis savininko sprendimas. Žinomas nukrypimas nuo WCAG 2.2.2; pasirinkus mažiau judesio rodoma nuotrauka.
- 2026-12-31 – savininko prašymu įdėti įmonės skaičiai: 14+ metų patirtis (nurodė savininkas) ir 240+ projektų (PAVYZDINIS, laukiama tikro). Prie jų matoma pastaba.
- 2026-12-31 – pradžia perdaryta pagal savininko patvirtintą antrą maketą (`portfelis/maketas-2`): idėjos iš terasustatyba.lt, terasosirengimas.lt, emkoprojects.lt ir montis.lt, struktūra ir vaizdas savi. Išgalvoti skaičiai ir netikra „prieš“ nuotrauka neįkelti.
- 2026-12-31 – laiptelių motyvas pašalintas visoje svetainėje (kvietimas, medžiagos, projektai, klausimai); liko tik ženkle. Nuotraukos suvienodintos ruošiant failus (`scripts/images.mjs`, `grade`), medžiagų pavyzdžių spalvos nekeistos.

## Evaluation (2026-12-31)
Nepriklausomas auditas (atskira sesija, pagal kodą ir ekrano nuotraukas) **prieš** paskutinį taisymų ratą. Po jo pakartotinai nevertinta, todėl balai nepakelti.

| Kriterijus | /10 | Pastaba |
|---|---|---|
| Bendras dizainas | 8 | Vientisa sistema, aiškus hero |
| Originalumas | 7 | Pradžia ir brėžinys saviti, vidiniai puslapiai ramesni |
| Profesionalumas | 7,5 | Buvo brėžinio klaida ir netinkama nuotrauka – ištaisyta |
| Tipografija | 8,5 | Viena skalė, lietuviškos raidės tvarkingos |
| Fotografija | 6 | Skirtingi klimatai ir tonai; pakeista viena nuotrauka ir hero tonas |
| Spalvų dermė | 8 | Rausvas hero atspalvis pašalintas |
| Informacijos struktūra | 8,5 | Logiški puslapiai, palyginimas, kaina dalimis |
| Lietuvių kalba ir terminologija | 8,5 | Dvi neįprastos frazės – ištaisytos |
| Mobilusis dizainas | 8 | Paslėpti filtrai – ištaisyta |
| Funkcionalumas | 7,5 | Brėžinio paspaudimas – ištaisytas |
| Animacijų kokybė | 7 | Vertinta tik iš kodo |
| Našumas | 7,5 | Vėliau: visi matuoti puslapiai 90–98 |
| Pasitikėjimas | 6,5 | Demonstracinėje svetainėje nėra tikrų įrodymų |
| Vertė portfelyje | 7,5 | Patikima, bet įsimena daugiausia pradžia |

## Pre-launch security
| Patikra | Rezultatas |
|---|---|
| Slapti raktai kode | passed |
| HTTPS ir HSTS (GitHub Pages) | passed |
| `npm audit`, siunčiamos bibliotekos | passed – 0; tik testų įrankiuose 4 vidutinės |
| Trečiųjų šalių skriptai | passed – nėra |
| Formos tikrinimas serveryje, apsauga nuo šlamšto | n/a – demonstracinė forma nesiunčia |
| Saugumo antraštės (CSP ir kt.) | failed – GitHub Pages jų nustatyti neleidžia; demonstracijai rizika maža |
| Privatumo tekstas | passed – atitinka tikrą veikimą |

## Skills log
| Skill / reference | Step | Problem it solved | Benefit (evidence) | Cost |
|---|---|---|---|---|
| art-direction | koncepcija | Sena versija atrodė kaip šablonas | Pakopų sistema, registro skirtumai | vieną kartą |
| lt-copywriting | tekstai | Šūkiai ir vertiniai | TEKSTU-AUDITAS.md | vieną kartą |
| animate | judesys | Hover judesys telefone, DUK šuolis | trys pataisymai | trumpas |
| qa-reviewer | auditas | Ko autorius nepastebėjo | 13 radinių, 11 ištaisyta (PROBLEMU-REGISTRAS.md) | vienas paleidimas |
| choreograph | judesys | Vienodi tarpai atrodė mechaniškai | hero ir brėžinio eilė | trumpas |
