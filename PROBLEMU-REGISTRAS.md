# Problemų registras (2026-12-31)

Svarba: A – trukdo pateikti užklausą arba klaidina, B – aiškiai silpnina įspūdį, C – smulkmena.

| Nr. | Problema | Svarba | Sprendimas | Kaip patikrinta |
|---|---|---|---|---|
| 1 | Kontaktų ir klausimų puslapiuose sumirksėdavo „Įkeliama…“ | A | Puslapiai nebekraunami atskirais failais | @loading |
| 2 | Grįžus naršyklės „Atgal“ naujose „Chrome“ versijose puslapis galėjo dingti (atsirado perkuriant, pagauta testu) | A | `scrollTo` rezultatas nebegrąžinamas React efektui | @filters, @enquiry |
| 3 | Kelis kartus greitai paspaudus būtų išsiųstos kelios užklausos | A | Siuntimas užrakinamas iki atsakymo | @contact-form |
| 4 | Užklausa neperimdavo žiūrimo projekto | A | Projektas, lentos, plotas ir priedai perkeliami adresu, viską galima pašalinti | @enquiry |
| 5 | Planuoklė visiems perduodavo 30 m² | A | Plotas neperduodamas, kol neįvestas; yra „Ploto dar nežinau“ | @guide |
| 6 | Nuotraukos neatitiko pavadinimų (WPC, suolas, lauko virtuvė) | A | Pervadinti projektai, dvi nuotraukos pakeistos | Peržiūrėta po vieną |
| 7 | Išgalvoti faktai: darbų trukmė, etapų skaičius | A | Pašalinta; atskirta, kas matoma ir kas pavyzdys | Tekstų auditas |
| 8 | Medžiagų balai be šaltinio | A | Palyginimas žodžiais | Tekstų auditas |
| 9 | Šūkiai vietoj skilčių pavadinimų | B | Tikslūs pavadinimai | Tekstų auditas |
| 10 | Pradžia per ilga: 9572 px, telefone 16 985 px | B | 6222 px (−35 %), telefone apie 8900 px (−48 %) | Išmatuota |
| 11 | Hero kaip šablone: tamsinta nuotrauka, tekstas kairėje | B | Šviesus blokas pakopomis įkerpa nuotrauką | Ekrano nuotraukos |
| 12 | Vienodos kortelės, apvalūs ženkliukai, 01–06 | B | Skirtingos proporcijos ir lygiai, numeruotas tik brėžinys | Ekrano nuotraukos |
| 13 | Projektai telefone – vienodas ilgas stulpelis | B | Keičiasi vienos ir dviejų nuotraukų eilės | Ekrano nuotraukos |
| 14 | Grįžus iš projekto dingdavo filtras ir vieta | B | Filtras adrese, slinkimo vieta grąžinama | @filters |
| 15 | Konstrukcijos schema telefone sunkiai skaitoma | B | Naujas brėžinys, paaiškinimai visada matomi | @drawing |
| 16 | „Lagai“, „aliejuoti“, „žingsnis“ | B | Lagės, alyvuoti, atstumas | Tekstų auditas |
| 17 | Galimai tikras el. pašto domenas | B | Rezervuotas `.example` adresas | Peržiūrėta |
| 18 | Privatumo tekstas su neužpildytais laukais | B | Aprašo tai, ką svetainė iš tikrųjų daro | Palyginta su kodu |
| 19 | Žyma „pavyzdinis“ per blanki | B | Pašalintas skaidrumas | Prieinamumo testas |
| 20 | 320–360 ir 1024 px plotyje puslapis slinko į šoną | B | Pataisyti tinkleliai ir meniu tarpai | 9 pločiai × 9 puslapiai: 0 klaidų |
| 21 | Neįsikėlus kodui forma galėjo įrašyti vardą ir telefoną į adresą | A | Mygtukas įjungiamas tik formai pasiruošus, be JavaScript rodomas paaiškinimas | Peržiūrėta be JavaScript |
| 22 | Aukščio ribos persidengė ties 20 cm | C | Iki 20, 21–60, daugiau nei 60 cm | @guide |
| 23 | Vardas, įvestas dar neįsikrovus kodui, dingdavo (pagauta „WebKit“) | A | Forma perima tai, kas jau įvesta | @contact-form |
| 24 | Pradžios puslapio greitis telefone 76 | B | Stiliai ir šriftai anksčiau, mažiau darbo procesoriui: 91 | „Lighthouse“, 3 matavimų mediana |

## Nepriklausomo audito radiniai

| Nr. | Problema | Svarba | Kas padaryta |
|---|---|---|---|
| 25 | Brėžinio dalis paspaudus pele iškart atsižymėdavo | A | Užvedimas ir pasirinkimas atskirti, pridėtas testas pele ir pirštu |
| 26 | Projektas „Nedidelė terasa sode“ rodė staliuką, o ne terasą | B | Nuotrauka pakeista, projektas perrašytas |
| 27 | Hero lentos rausvos, nedera prie spalvų | B | Rausvas atspalvis pašalintas |
| 28 | Brėžinyje kalbama apie namą, bet jo nėra | B | Pridėta siena, viena aiški vandens rodyklė |
| 29 | Prijungus formą pastaba vis dar sakytų „nesiunčiama“ | B | Pastaba priklauso nuo tikrojo adreso |
| 30 | Du filtrai telefone nematomi | B | Filtrai išdėstyti keliomis eilutėmis |
| 31 | Klausimų grupės be pavadinimo ekrano skaitytuvui | B | Susieta su klausimo antrašte |
| 32 | Vidiniai puslapiai mažiau saviti nei pradžia | B | Projekto sprendimas rodomas pakopomis; daugiau nekeista |
| 33 | Nėra garantijos ir atsakymo termino | B | Garantija įrašyta tarp derinamų dalykų; konkretūs terminai neišgalvoti |
| 34 | „Pavyzdinis“ kartojasi kontaktuose; „5 klausimai“, bet 6 brūkšniai | C | Viena pastaba; brūkšnių tiek, kiek klausimų |

## Baigiamasis etapas (2026-12-31)

| Problema | Kas padaryta |
|---|---|
| Vidiniai puslapiai nederėjo prie naujos pradžios | Tas pats brėžinys fone, lentų tinklelis, užrašų juostos |
| Laipteliai kvietime, medžiagose, projektuose, klausimuose | Pašalinti |
| Pirmas banerio kadras – namas | Pirmas kadras – lentų klojimas |
| Tuščia medžiagų skiltis | Platus lentų paklotas ir aprašymas iškart šalia |
| Ragelis dengė tekstą | Sava juosta, puslapis baigiasi virš jos (@call) |
| Nėra pauzės (WCAG 2.2.2) | Nedidelis mygtukas įrašo kampe (@hero) |
| Skirtingos nuotraukos | Bendras šviesumas, sodrumas ir tonas |
