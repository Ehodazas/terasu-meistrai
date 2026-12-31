# Terasų meistrai – svetainė

Daugiapuslapė terasų įrengimo įmonės svetainė lietuvių kalba.
React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router.

Dizaino sprendimai: [DESIGN.md](DESIGN.md) · tekstai: [TEKSTU-AUDITAS.md](TEKSTU-AUDITAS.md) · problemos: [PROBLEMU-REGISTRAS.md](PROBLEMU-REGISTRAS.md)

> **Svarbu.** „Terasų meistrai“ – išgalvota įmonė. Kontaktai, darbo zona ir projektai yra **pavyzdiniai**,
> o užklausos forma veikia **demonstraciniu režimu**, kol neprijungiamas siuntimo servisas. Prieš paleidžiant
> svetainę – žr. skyrių [Kontrolinis sąrašas prieš paleidimą](#kontrolinis-sąrašas-prieš-paleidimą).

---

## 1. Paleidimas kompiuteryje

Reikia Node.js 20.11 ar naujesnės versijos.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # gamybinė versija į dist/
npm run preview      # peržiūrėti dist/ versiją
npm run lint         # oxlint patikra
npm run gate         # tarpinė patikra (testai, prieinamumas)
npm run gate:final   # galutinė patikra: build, Chromium ir WebKit, Lighthouse
```

## 2. Struktūra

```
src/data/        visas turinys
  site.ts        kontaktai, darbo laikas, teritorija, svetainės adresas
  services.ts    šešios paslaugos
  materials.ts   keturios medžiagos ir palyginimo eilutės
  projects.ts    projektai (dabar pavyzdiniai)
  situations.ts  projektų filtro situacijos
  faq.ts         klausimai pagal puslapius
  articles.ts    patarimai
  content.ts     meniu, užsakymo eiga, kainos dalys, konstrukcijos dalys
  photos.json    nuotraukos: aprašas, matmenys, šaltinis
  seo.ts         puslapių pavadinimai ir aprašymai
src/lib/         enquiry.ts (užklausos pasirinkimai adrese), validation.ts, flip.ts
src/components/  Header, Footer, QuoteForm, DeckDrawing, ProjectTile, Price ir kt.
src/pages/       puslapiai
tests/           Playwright testai
```

Užklausos pasirinkimai (projektas, lentos, plotas) laikomi tik puslapio adrese, todėl veikia „Atgal“ ir puslapio
perkrovimas. Vardo ir kontaktų adrese nėra.

## 3. Įmonės informacijos keitimas

Atidarykite `src/data/site.ts`:

- `phone`, `phoneHref`, `email`, `hours`, `region`, `serviceArea` – tikri duomenys;
- `url` – tikras domenas (canonical, Open Graph, sitemap);
- `isPlaceholder: false` – paslepia žymas „pavyzdinis“.

Jei kainos rėžiai nebereikalingi arba turite savo, pakeiskite `marketPrice` faile `content.ts`.

Tekstai puslapiuose yra `src/pages/*.tsx`, paslaugos ir medžiagos – `src/data/`. Privatumo politika
(`src/pages/Privacy.tsx`) aprašo demonstracinę svetainę – prijungus formą ją reikia perrašyti.

## 4. Nuotraukų keitimas

Visos dabartinės nuotraukos – iliustracinės, iš [Unsplash](https://unsplash.com/license) (nemokamos komercinei
veiklai, autoriaus nurodyti nebūtina). Jų ID nurodyti `src/data/photos.json` (`unsplash` laukas).
Jos **nėra** įmonės darbai, todėl prieš paleidžiant rekomenduojama naudoti savo objektų nuotraukas.

Visos aplinkos nuotraukos automatiškai suvienodinamos (šviesumas, sodrumas, tonas), medžiagų pavyzdžiai – ne.

1. Originalą (bent 1600 px pločio) įdėkite į `.qa/orig/<raktas>.jpg`.
2. `src/data/photos.json` pridėkite arba pataisykite įrašą su lietuvišku `alt`.
   (`"neutral": true` pašalina rausvą atspalvį.)
3. Paleiskite `npm run img` – bus sukurtos AVIF ir WebP versijos.

Socialinių tinklų paveikslėlis – `public/images/og-image.jpg` (1200×630).

### Banerio vaizdo įrašas

`public/video/terasos-960` (kompiuteriui) ir `terasos-640` (telefonui), po du formatus: WebM ir MP4. 18 s montažas be garso
iš nemokamų [Pexels](https://www.pexels.com/license/) įrašų (ID 8820341, 8829710, 8829711, 8829530, 5973223, 10614138) ir dviejų
projektų nuotraukų. Pirmas kadras turi sutapti su nuotrauka `lentu-klojimas`. Turėdami savo darbų filmuotą medžiagą, pakeiskite failus tais pačiais pavadinimais (5:4, iki ~3 MB).

## 5. Projektų (atliktų darbų) keitimas

`src/data/projects.ts`: pakeiskite pavyzdinius įrašus tikrais. `visible` – kas matoma nuotraukoje, `scenario` –
kaip įrengta. Pakeitus visus projektus nustatykite `DEMO_PROJECTS = false` – pastabos apie pavyzdžius dings.
Puslapiai, sitemap ir paieškos žymos sukuriami automatiškai.

## 6. Užklausos formos prijungimas

Be konfigūracijos forma tikrina laukus, bet **nieko nesiunčia** ir aiškiai praneša, kad užklausa neišsiųsta.
Sėkmės pranešimas rodomas tik tada, kai serveris atsako sėkmingai.

Forma siunčia JSON `POST` užklausą į adresą iš `VITE_FORM_ENDPOINT`. Su [Formspree](https://formspree.io):

1. Susikurkite formą Formspree paskyroje, gausite adresą `https://formspree.io/f/xxxxxxx`.
2. Sukurkite failą `.env` (pagal `.env.example`):
   ```
   VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
   ```
3. Talpinimo platformoje (Netlify / Vercel / GitHub Actions secrets) nurodykite tą patį kintamąjį ir perkurkite svetainę.

Siunčiami laukai: `vardas`, `telefonas` arba `email`, `vieta`, `danga`, `plotas_m2`, `zinute` ir pasirinkimai iš
projekto ar klausimų. Tinka bet kuris servisas, priimantis JSON. Serveryje laukus būtina patikrinti dar kartą.

Apsauga nuo šlamšto: paslėptas laukas `_gotcha` (Formspree jį atpažįsta), 
kliento pusės validacija. Esant dideliam šlamšto kiekiui, įjunkite servisų siūlomą apsaugą
(pvz., Formspree reCAPTCHA / Cloudflare Turnstile) – tada atnaujinkite privatumo politiką.

## 7. Diegimas

Prieš diegiant nustatykite `VITE_SITE_URL` (tikras adresas) – kitaip canonical ir sitemap rodys pavyzdinį domeną.

### Netlify
Prijunkite repozitoriją – `netlify.toml` jau nurodo `npm run build` ir `dist`. `public/_redirects` užtikrina,
kad visi maršrutai veiktų. Environment variables: `VITE_SITE_URL`, `VITE_FORM_ENDPOINT`.

### Vercel
Importuokite projektą (Framework: Vite). `vercel.json` sutvarko maršrutus. Nustatykite tuos pačius kintamuosius.

### GitHub Pages
1. Įkelkite kodą į GitHub repozitoriją (šaka `main`).
2. Settings → Pages → Source: **GitHub Actions**.
3. (Neprivaloma) Settings → Secrets → Actions: `VITE_FORM_ENDPOINT`.
4. Workflow `.github/workflows/deploy-pages.yml` automatiškai nustato `BASE_PATH=/<repozitorija>/`.
   Jei naudojate savo domeną – workflow faile pakeiskite `BASE_PATH` į `/` ir `VITE_SITE_URL` į savo adresą.

Kiekvienam puslapiui build metu sukuriamas atskiras `index.html`, todėl tiesioginės nuorodos veikia ir
GitHub Pages, o `404.html` naudojamas nežinomiems adresams.

## 8. SEO

- **Puslapiai iš anksto sugeneruoti (SSG):** `npm run build` kiekvieną maršrutą atvaizduoja į pilną HTML
  (`src/entry-server.tsx`, `scripts/prerender.mjs`). Turinys matomas ir be JavaScript – paieškos sistemoms,
  AI įrankiams ir nuorodų peržiūroms. Naršyklėje React šį HTML tik „pažadina“ (hydrate). Kode, kuris vykdomas
  atvaizduojant, nenaudokite `window` ar `document` – tik `useEffect` viduje.
- Unikalūs `<title>`, `meta description`, canonical ir Open Graph – `src/data/seo.ts`, statiškai įrašomi į kiekvieno
  maršruto HTML build metu ir atnaujinami naršant.
- `sitemap.xml` ir `robots.txt` generuojami automatiškai (`vite.config.ts`).
- Semantinė struktūra: vienas `h1` puslapyje, nuoseklūs `h2`/`h3`, aprašomieji lietuviški alt tekstai.
- Nėra išgalvotų adresų, atsiliepimų ar `LocalBusiness` duomenų. Kai turėsite tikrus rekvizitus, galite pridėti
  `LocalBusiness` JSON-LD ir Google Business profilį.

## 9. Privatumas ir slapukai

Svetainė nenaudoja slapukų, analitikos ar išorinių šriftų/CDN (šriftai ir nuotraukos talpinami kartu su svetaine),
todėl slapukų sutikimo juosta nereikalinga. Įdiegus analitiką (pvz., Google Analytics), reikės sutikimo mechanizmo
ir privatumo politikos atnaujinimo.

## 10. Prieinamumas ir judesys

Klaviatūros navigacija, matomi fokusavimo žymekliai, „Pereiti prie turinio“ nuoroda, fokusas mobiliame meniu,
formos klaidos susietos su laukais (`aria-describedby`). Animacijos išjungiamos, jei sistemoje pasirinkta
„sumažinti judesį“ (`prefers-reduced-motion`).

## Kontrolinis sąrašas prieš paleidimą

- [ ] `src/data/site.ts`: tikri kontaktai, darbo zona, `url`, `isPlaceholder: false`
- [ ] `VITE_FORM_ENDPOINT` nustatytas ir išbandytas tikru pateikimu
- [ ] Demonstraciniai projektai pakeisti tikrais, `DEMO_PROJECTS = false`
- [ ] Nuotraukos pakeistos savomis (ypač projektų)
- [ ] Privatumo politika perrašyta pagal tikrą duomenų tvarkymą
- [ ] `VITE_SITE_URL` nustatytas talpinimo platformoje
