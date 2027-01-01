// Svetainės funkcijos, žr. DESIGN.md „Business functionality“.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const CFG = JSON.parse(readFileSync('qa.config.json', 'utf8'));

const form = page => page.getByTestId('contact-form');
const context = page => page.getByTestId('enquiry-context');
const submit = page => form(page).getByRole('button', { name: /pateikti užklausą|siunčiama/i });
const fill = async page => {
  await form(page).getByLabel('Vardas').fill('Testas');
  await form(page).getByLabel('Telefono numeris').fill('+370 600 00000');
  await form(page).getByRole('checkbox', { name: /sutinku/i }).check();
};
/** Siuntimo adresas testams: puslapyje nurodomas <meta>, užklausą sulaiko testas. Į tinklą niekas neišeina. */
const withEndpoint = async (page, handler) => {
  await page.addInitScript(() => {
    const add = () => { const m = document.createElement('meta'); m.name = 'form-endpoint'; m.content = 'https://forma.invalid/siusti'; document.head.append(m); };
    document.head ? add() : document.addEventListener('DOMContentLoaded', add);
  });
  await page.route('https://forma.invalid/**', handler);
};

test.describe('projektų filtrai @filters', () => {
  test('situacija ir medžiaga derinamos, tuščias rezultatas turi išeitį', async ({ page }) => {
    await page.goto('atlikti-darbai/');
    const tiles = page.getByTestId('projects').locator('li');
    await expect(tiles).toHaveCount(12);
    const mat = page.getByTestId('filter-material');
    await mat.selectOption('wpc');
    await expect(tiles).toHaveCount(2);
    for (const t of await tiles.all()) await expect(t).toContainText('WPC');
    await page.getByRole('button', { name: 'Sklypas su nuolydžiu' }).click();
    await expect(page.getByTestId('empty')).toBeVisible();
    await page.getByRole('button', { name: 'Rodyti visas medžiagas' }).click();
    await expect(tiles).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Sklypas su nuolydžiu' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('grįžus iš projekto lieka filtras ir vieta puslapyje', async ({ page }) => {
    await page.goto('atlikti-darbai/?situacija=prie-namo');
    const last = page.getByTestId('projects').locator('li a').last();
    await last.scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const y = await page.evaluate(() => scrollY);
    expect(y).toBeGreaterThan(200);
    await last.click();
    await expect(page.locator('h1')).not.toHaveText('Terasų projektai');
    await page.goBack();
    await expect(page.getByTestId('projects').locator('li')).toHaveCount(4);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(y - 60);
    // Nuoroda „Visi projektai“ taip pat išlaiko filtrą
    await last.click();
    await page.getByTestId('back').click();
    await expect(page).toHaveURL(/situacija=prie-namo/);
  });

  test('greitai perjungiant filtrus lieka paskutinis pasirinkimas', async ({ page }) => {
    await page.goto('atlikti-darbai/');
    for (const n of ['Mažas kiemas', 'Prie namo', 'Terasos atnaujinimas', 'Mažas kiemas']) await page.getByRole('button', { name: n, exact: true }).click({ delay: 0 });
    await expect(page.getByTestId('projects').locator('li')).toHaveCount(3);
    await expect(page).toHaveURL(/situacija=mazas-kiemas/);
    await expect.poll(() => page.evaluate(() => document.querySelector('[data-testid=projects]').getAnimations({ subtree: true }).filter(a => a.effect.getTiming().duration === 280).length)).toBe(0);
  });
});

test.describe('užklausa pagal projektą @enquiry', () => {
  test('perkeliamas projektas, danga ir pavyzdinis plotas; kitas projektas pakeičia pirmą', async ({ page }) => {
    await page.goto('atlikti-darbai/daugiapakope-sodo-terasa/');
    await page.getByTestId('project-quote').click();
    await expect(context(page)).toContainText('Kelių lygių medinė terasa');
    await expect(form(page).getByLabel(/Terasos lentos/)).toHaveValue('medine');
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('55');
    await expect(page.getByTestId('area-hint')).toBeVisible();
    await form(page).getByLabel('Vardas').fill('Testas');

    // „Atgal“ ir pakartotinis paspaudimas nieko nedubliuoja
    await page.goBack();
    await page.getByTestId('project-quote').click();
    await expect(context(page).getByText('Kelių lygių medinė terasa')).toHaveCount(1);

    // Kitas projektas: kontekstas naujas, įvestas vardas lieka
    await page.goBack();
    await page.getByRole('link', { name: 'Pakelta terasa su laiptais' }).click();
    await page.getByTestId('project-quote').click();
    await expect(context(page)).toContainText('Pakelta terasa su laiptais');
    await expect(context(page)).not.toContainText('Kelių lygių');
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('30');
    await expect(form(page).getByLabel('Vardas')).toHaveValue('Testas');
  });

  test('pašalinus projektą dingsta ir pavyzdinis plotas, o savo plotas lieka', async ({ page }) => {
    await page.goto('atlikti-darbai/daugiapakope-sodo-terasa/');
    await page.getByTestId('project-quote').click();
    await context(page).getByRole('button', { name: 'Pašalinti: Projektas' }).click();
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('');
    await page.goto('atlikti-darbai/daugiapakope-sodo-terasa/');
    await page.getByTestId('project-quote').click();
    await form(page).getByLabel(/plotas/i).fill('18,5');
    await context(page).getByRole('button', { name: 'Pašalinti: Projektas' }).click();
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('18,5');
  });

  test('klaidingi adreso parametrai ignoruojami', async ({ page }) => {
    await page.goto('kontaktai/?projektas=nera&danga=toString&plotas=-5&papildomai=<b>');
    await expect(context(page)).toHaveCount(0);
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('');
  });
});

test.describe('užklausos klausimai @guide', () => {
  test('nauja terasa: ilgis × plotis, santrauka, keitimas ir forma', async ({ page }) => {
    await page.goto('terasos-planuokle/');
    await expect(page.getByRole('button', { name: 'Toliau' })).toBeDisabled();
    await page.getByLabel('Nauja terasa').check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await page.getByLabel(/WPC lentos/).check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await page.getByLabel('Žinau ilgį ir plotį').check();
    await page.getByLabel('Ilgis, m').fill('6');
    await page.getByLabel('Plotis, m').fill('3,5');
    await expect(page.getByText('Apie 21 m²')).toBeVisible();
    await page.getByLabel('21–60 cm').check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await page.getByLabel('Laiptai').check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await page.getByRole('button', { name: 'Praleisti' }).click();
    const sum = page.getByTestId('summary');
    await expect(sum).toContainText('apie 21 m², aukštis: 21–60 cm');
    await sum.getByRole('button', { name: 'Keisti: Lentos' }).click();
    await page.getByLabel(/Medinės lentos/).check();
    // Naršyklės „Atgal“ grąžina į santrauką, pakeitimas jau galioja tame pačiame žingsnyje
    for (let i = 0; i < 4; i++) await page.getByRole('button', { name: /Toliau|Praleisti/ }).click();
    await expect(sum).toContainText('Medinės lentos');
    await page.getByTestId('to-form').click();
    await expect(context(page)).toContainText('Laiptai');
    await expect(form(page).getByLabel(/Terasos lentos/)).toHaveValue('medine');
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('21');
  });

  test('nežinomas plotas neperduodamas, konstrukcijai lentų neklausiama', async ({ page }) => {
    await page.goto('terasos-planuokle/');
    await page.getByLabel(/Tik konstrukcija/).check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await expect(page.getByRole('heading', { name: 'Koks terasos dydis?' })).toBeVisible();
    await page.getByLabel('Plotas, m²').fill('40');
    await page.getByLabel('Ploto dar nežinau').check();
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /Toliau|Praleisti/ }).click();
    await expect(page.getByTestId('summary')).toContainText(/plotas nenurodytas/i);
    await expect(page.getByTestId('summary')).not.toContainText('Lentos');
    await page.getByTestId('to-form').click();
    await expect(page).not.toHaveURL(/plotas/);
  });

  test('pakeitus darbų rūšį nebetinkami atsakymai išmetami; veikia naršyklės „Atgal“', async ({ page }) => {
    await page.goto('terasos-planuokle/');
    await page.getByLabel('Esamos terasos atnaujinimas').check();
    await page.getByRole('button', { name: 'Toliau' }).click();
    await page.getByLabel('Pažeistas ir karkasas').check();
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Kokių darbų reikia?' })).toBeVisible();
    await page.getByLabel('Nauja terasa').check();
    await expect(page).not.toHaveURL(/bukle/);
  });
});

test.describe('kontaktų forma @contact-form', () => {
  test('tai, kas įvesta dar neįkėlus kodo, neišnyksta', async ({ page }) => {
    await page.route(/assets\/.*\.js/, async r => { await new Promise(x => setTimeout(x, 1500)); await r.continue(); });
    await page.goto('kontaktai/', { waitUntil: 'commit' });
    await form(page).getByLabel('Vardas').fill('Testas');
    await expect(submit(page)).toBeDisabled();
    await form(page).getByRole('checkbox', { name: /sutinku/i }).check();
    await expect(submit(page)).toBeEnabled();
    await form(page).getByLabel('Telefono numeris').fill('+370 600 00000');
    await submit(page).click();
    await expect(page.getByTestId('form-result')).toContainText('užklausa neišsiųsta');
  });

  test('klaidos lietuviškos, fokusas pirmame klaidingame lauke', async ({ page }) => {
    await page.goto('kontaktai/');
    await submit(page).click();
    await expect(form(page).getByTestId('form-error')).toHaveText(['Įveskite vardą.', 'Įveskite telefono numerį.', /Pažymėkite/]);
    await expect(form(page).getByLabel('Vardas')).toBeFocused();
    await form(page).getByLabel('Vardas').fill('Jonas');
    await expect(form(page).getByText('Įveskite vardą.')).toHaveCount(0);
    await form(page).getByLabel('El. paštu').check();
    await form(page).getByLabel('El. pašto adresas').fill('jonas@');
    await submit(page).click();
    await expect(form(page).getByLabel('El. pašto adresas')).toHaveAttribute('aria-invalid', 'true');
  });

  test('demonstracinė forma nieko nesiunčia ir taip pasako; duomenys lieka', async ({ page }) => {
    const sent = [];
    page.on('request', r => r.method() !== 'GET' && sent.push(r.url()));
    await page.goto('kontaktai/');
    await fill(page);
    await submit(page).click();
    await expect(page.getByTestId('form-result')).toContainText('užklausa neišsiųsta');
    await expect(page.getByTestId('form-result')).toBeFocused();
    expect(sent).toEqual([]);
    await page.getByRole('button', { name: 'Grįžti į formą' }).click();
    await expect(form(page).getByLabel('Vardas')).toHaveValue('Testas');
  });

  test('prijungus siuntimą: viena užklausa net spaudžiant kelis kartus, sėkmės būsena', async ({ page }) => {
    const got = [];
    await withEndpoint(page, async r => { got.push(r.request().postDataJSON()); await new Promise(x => setTimeout(x, 400)); await r.fulfill({ status: 200, json: {}, headers: { 'access-control-allow-origin': '*' } }); });
    await page.goto('kontaktai/?projektas=daugiapakope-sodo-terasa&danga=medine&plotas=55');
    await fill(page);
    await submit(page).evaluate(b => { b.click(); b.click(); b.click(); });
    await expect(page.getByTestId('form-result')).toContainText('Užklausą gavome');
    expect(got.filter(Boolean)).toHaveLength(1);
    expect(got.find(Boolean)).toMatchObject({ vardas: 'Testas', telefonas: '+370 600 00000', danga: 'Medinės lentos', plotas_m2: '55', Projektas: 'Kelių lygių medinė terasa' });
  });

  test('serverio klaida: pranešimas, duomenys išlieka, galima kartoti', async ({ page }) => {
    let ok = false;
    await withEndpoint(page, r => r.fulfill({ status: ok ? 200 : 500, json: {}, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } }));
    await page.goto('kontaktai/');
    await fill(page);
    await submit(page).click();
    await expect(page.getByTestId('form-alert')).toContainText('nepavyko');
    await expect(form(page).getByLabel('Vardas')).toHaveValue('Testas');
    ok = true;
    await submit(page).click();
    await expect(page.getByTestId('form-result')).toContainText('Užklausą gavome');
  });
});

test.describe('nuotraukų peržiūra @gallery', () => {
  test('atidaroma, verčiama klaviatūra, Escape grąžina fokusą', async ({ page }) => {
    await page.goto('atlikti-darbai/daugiapakope-sodo-terasa/');
    const opener = page.getByRole('button', { name: /Padidinti/ }).first();
    await opener.focus();
    await page.keyboard.press('Enter');
    const box = page.getByRole('dialog');
    await expect(box).toBeVisible();
    await expect(box).toContainText('Nuotrauka 1 iš 3');
    await page.keyboard.press('ArrowLeft');
    await expect(box).toContainText('Nuotrauka 3 iš 3');
    await page.keyboard.press('Escape');
    await expect(box).toBeHidden();
    await expect(opener).toBeFocused();
  });
});

test.describe('terasos surinkimas @drawing', () => {
  const box = page => page.getByTestId('assembly');
  test('slenkant terasa surenkama etapais ir grįžta slenkant atgal', async ({ page }) => {
    await page.goto('');
    const at = k => page.evaluate(k => { const e = document.querySelector('[data-testid=assembly]'); const top = e.getBoundingClientRect().top + scrollY; scrollTo({ top: top + k * (e.offsetHeight - innerHeight), behavior: 'instant' }); }, k);
    await box(page).scrollIntoViewIfNeeded();
    for (const [k, stage] of [[0.05, '0'], [0.5, '2'], [0.95, '4'], [0.3, '1']]) {
      await expect.poll(async () => { await at(k); return box(page).getAttribute('data-stage'); }).toBe(stage);
      await expect(box(page).getByRole('heading')).toBeInViewport();
    }
  });
  test('paspaudus etapą puslapis nuslenka prie jo', async ({ page }) => {
    await page.goto('');
    await box(page).scrollIntoViewIfNeeded();
    await box(page).getByRole('button', { name: /4\. Lentos/ }).click();
    await expect(box(page)).toHaveAttribute('data-stage', '3', { timeout: 8000 });
  });
});

test.describe('lentų katalogas pradžioje @boards', () => {
  test('pasirinkus keičiasi aprašymas, aukštis lieka tas pats, lentos perkeliamos į formą', async ({ page }) => {
    await page.goto('');
    const box = page.getByTestId('boards');
    await box.scrollIntoViewIfNeeded();
    const height = () => box.evaluate(e => e.offsetHeight);
    const before = await height();
    await expect(box.getByText('Apsaugota nuo puvinio')).toBeVisible();
    for (const [name, text] of [['Maumedis', 'Tankesnis už pušį'], ['Termomediena', 'Mažiau sugeria drėgmės'], ['WPC lentos', 'Nereikia alyvuoti ir dažyti']]) {
      await box.getByRole('radio', { name }).check();
      await expect(box.getByText(text)).toBeVisible();
      await expect(box.getByText('Apsaugota nuo puvinio')).toBeHidden();
      expect(await height()).toBe(before);
    }
    await box.getByRole('radio', { name: 'Maumedis' }).check();
    await box.getByRole('link', { name: 'Gauti pasiūlymą: Maumedis' }).click();
    await expect(page).toHaveURL(/danga=medine&lenta=maumedis/);
    await expect(context(page)).toContainText('Maumedis');
    const cover = form(page).getByLabel(/Terasos lentos/);
    await expect(cover).toHaveValue('medine');
    // Pakeitus dangą, maumedis nebetinka
    await cover.selectOption('wpc');
    await expect(context(page)).toHaveCount(0);
  });

  test('veikia klaviatūra', async ({ page }) => {
    await page.goto('');
    const box = page.getByTestId('boards');
    await box.getByRole('radio', { name: 'Impregnuota mediena' }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(box.getByRole('radio', { name: 'Maumedis' })).toBeChecked();
    await expect(box.getByText('Tankesnis už pušį')).toBeVisible();
  });
});

test.describe('paslaugos pradžioje @services', () => {
  test('visos šešios matomos, atsivėrusi eilutė nepasislenka, paslauga perkeliama į formą', async ({ page }) => {
    await page.goto('');
    const box = page.getByTestId('services');
    await box.scrollIntoViewIfNeeded();
    await expect(box.locator('summary')).toHaveCount(6);
    for (const s of await box.locator('summary').all()) await expect(s).toBeVisible();
    const row = box.locator('summary', { hasText: 'Laiptų ir turėklų' });
    await row.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const y = (await row.boundingBox()).y;
    await row.click();
    await expect(box.getByText('Terasos aukštis nuo žemės')).toBeVisible();
    expect(Math.abs((await row.boundingBox()).y - y)).toBeLessThan(2);
    await box.getByRole('link', { name: 'Gauti pasiūlymą: Laiptų ir turėklų montavimas' }).click();
    await expect(context(page)).toContainText('Laiptų ir turėklų montavimas');
    await context(page).getByRole('button', { name: 'Pašalinti: Paslauga' }).click();
    await expect(context(page)).toHaveCount(0);
  });

  test('paslaugos pasirinkimas užpildo lentas ir pašalinamas kartu su darbų rūšimi', async ({ page }) => {
    await page.goto('kontaktai/?paslauga=wpc-terasu-irengimas&darbai=nauja&danga=wpc');
    await expect(context(page)).toContainText('WPC terasų įrengimas');
    await expect(context(page)).not.toContainText('Nauja terasa');
    await expect(form(page).getByLabel(/Terasos lentos/)).toHaveValue('wpc');
    await context(page).getByRole('button', { name: 'Pašalinti: Paslauga' }).click();
    await expect(page).not.toHaveURL(/darbai=/);
  });
});

test.describe('orientacinė kaina santraukoje @guide', () => {
  test('naujai terasai skaičiuojama iš ploto, be ploto ar kitam darbui nerodoma', async ({ page }) => {
    await page.goto('terasos-planuokle/?darbai=nauja&plotas=20&zingsnis=santrauka');
    const b = page.getByTestId('budget');
    // 20 × (66+25) = 1820; 20 × (256+65) = 6420
    await expect(b).toContainText(/1.800–6.400 €/);
    await expect(b).toContainText(/Medžiagos 1.300–5.100 €, montavimas 500–1.300 €/);
    await expect(b).toContainText('ne mūsų pasiūlymas');
    await page.goto('terasos-planuokle/?darbai=nauja&zingsnis=santrauka');
    await expect(page.getByText('Nurodę plotą, čia matytumėte')).toBeVisible();
    await expect(b).toHaveCount(0);
    await page.goto('terasos-planuokle/?darbai=atnaujinimas&plotas=20&zingsnis=santrauka');
    await expect(page.getByTestId('summary')).toBeVisible();
    await expect(b).toHaveCount(0);
  });
});

test.describe('trumpa užklausa pradžioje @quick', () => {
  test('pasirinkimai perkeliami į kontaktų formą', async ({ page }) => {
    await page.goto('');
    const q = page.getByTestId('quick-quote');
    await q.scrollIntoViewIfNeeded();
    await q.getByLabel('Nauja terasa').check();
    await q.getByLabel('WPC lentos').check();
    await q.getByLabel(/plotas/i).fill('18,5');
    await q.getByRole('button', { name: 'Toliau į užklausą' }).click();
    await expect(page).toHaveURL(/kontaktai\?.*darbai=nauja/);
    await expect(context(page)).toContainText('Nauja terasa');
    await expect(form(page).getByLabel(/Terasos lentos/)).toHaveValue('wpc');
    await expect(form(page).getByLabel(/plotas/i)).toHaveValue('18,5');
  });
});

test.describe('įkėlimas @loading', () => {
  test('pereinant į puslapius nėra „Įkeliama…“, konsolė švari', async ({ page }) => {
    const errors = [];
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto('');
    await page.evaluate(() => { window.__seen = false; new MutationObserver(() => { if (document.body.innerText.includes('Įkeliama')) window.__seen = true; }).observe(document.body, { subtree: true, childList: true, characterData: true }); });
    await page.getByTestId('primary-cta').click();
    await expect(page).toHaveURL(/kontaktai#uzklausa/);
    await page.getByRole('link', { name: /Atsakyti į klausimus/ }).click();
    await expect(page.locator('h1')).toHaveText('Terasos užklausa');
    expect(await page.evaluate(() => window.__seen)).toBe(false);
    expect(errors).toEqual([]);
  });

  test('neįsikėlus nuotraukai lieka vieta, peržiūros spalvos ir aprašas', async ({ page }) => {
    await page.route(/images\/.*(avif|webp)/, r => r.abort());
    await page.goto('atlikti-darbai/');
    const img = page.getByTestId('projects').locator('img').first();
    expect((await img.boundingBox()).height).toBeGreaterThan(150);
    expect(await img.getAttribute('alt')).toBeTruthy();
  });

  test('tiesioginė nuoroda į paslaugą atveria reikiamą vietą po antrašte', async ({ page }) => {
    await page.goto('paslaugos/#terasu-prieziura');
    await expect.poll(() => page.locator('#terasu-prieziura').evaluate(e => Math.round(e.getBoundingClientRect().top))).toBeLessThan(500);
    expect(await page.locator('#terasu-prieziura').evaluate(e => e.getBoundingClientRect().top)).toBeGreaterThan(50);
  });
});

test.describe('sumažintas judesys @reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('turinys matomas iš karto, filtrai ir klausimai nejuda', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('h1')).toBeVisible();
    const drawing = page.getByRole('img', { name: 'Terasos konstrukcijos schema' });
    await drawing.scrollIntoViewIfNeeded();
    await expect(page.getByTestId('assembly')).toHaveAttribute('data-stage', '3');
    await expect(page.getByText('Laiko lentas. Atstumą tarp jų')).toBeVisible();
    expect(await page.getByTestId('assembly').evaluate(e => e.offsetHeight < innerHeight * 1.8)).toBe(true);
    await page.goto('atlikti-darbai/');
    await page.getByRole('button', { name: 'Mažas kiemas' }).click();
    await expect(page.getByTestId('projects').locator('li')).toHaveCount(3);
    expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect.getComputedTiming().duration > 50 && !(a.timeline instanceof (window.ViewTimeline ?? class {}))).length)).toBe(0);
  });
});

test.describe('banerio vaizdo įrašas @hero', () => {
  test('sukasi nuolat be mygtukų, grįžus prie jo tęsiasi pats', async ({ page }, info) => {
    test.skip(info.project.name === 'webkit', 'testų WebKit be vaizdo kodekų; tikrinama Chromium');
    await page.goto('');
    const video = page.locator('[data-testid=hero-video] video');
    const paused = () => video.evaluate(v => v.paused);
    await expect.poll(paused, { timeout: 12000 }).toBe(false);
    expect(await video.evaluate(v => v.muted && v.loop && v.playsInline && !v.controls)).toBe(true);
    await expect(page.getByTestId('hero-video').getByRole('button')).toHaveCount(0);
    await page.evaluate(() => scrollTo(0, 2500));
    await expect.poll(paused).toBe(true);
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(paused).toBe(false);
  });

  test('prasideda nelaukdamas svetainės kodo, po juo – tas pats kadras', async ({ page }, info) => {
    test.skip(info.project.name === 'webkit', 'testų WebKit be vaizdo kodekų; tikrinama Chromium');
    await page.route(/assets\/.*\.js/, r => r.abort());
    await page.goto('');
    const video = page.locator('[data-testid=hero-video] video');
    await expect.poll(() => video.evaluate(v => !v.paused && v.readyState > 2 && getComputedStyle(v).opacity === '1'), { timeout: 8000 }).toBe(true);
    await expect(page.locator('[data-testid=hero-video] img')).toBeVisible();
  });

  test('pasileidžia ir grįžus į pradžią iš kito puslapio', async ({ page }, info) => {
    test.skip(info.project.name === 'webkit', 'testų WebKit be vaizdo kodekų; tikrinama Chromium');
    await page.goto('patarimai/');
    await page.getByRole('banner').getByRole('link', { name: /Terasų meistrai/ }).click();
    const video = page.locator('[data-testid=hero-video] video');
    await expect.poll(() => video.evaluate(v => !v.paused && getComputedStyle(v).opacity === '1'), { timeout: 8000 }).toBe(true);
  });

  test('neįsikėlus įrašui lieka nuotrauka', async ({ page }) => {
    await page.route(/video\//, r => r.abort());
    await page.goto('');
    await expect(page.locator('[data-testid=hero-video] img')).toBeVisible();
    await page.waitForTimeout(1500);
    expect(await page.locator('[data-testid=hero-video] video').evaluate(v => getComputedStyle(v).opacity)).toBe('0');
  });
});

test.describe('baneris be judesio @hero @reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('įrašas savaime nepasileidžia ir nesiunčiamas', async ({ page }) => {
    const got = [];
    page.on('request', r => /video\//.test(r.url()) && got.push(r.url()));
    await page.goto('');
    await page.waitForTimeout(2500);
    expect(await page.locator('[data-testid=hero-video] video').evaluate(v => v.paused)).toBe(true);
    expect(got).toEqual([]);
  });
});

test.describe('skambinimo mygtukas telefone @call', () => {
  test('vien ikona, matoma visuose puslapiuose, skambina svetainės numeriu', async ({ page }, info) => {
    const call = page.getByTestId('call-button');
    for (const path of ['', 'kontaktai/', 'atlikti-darbai/', 'terasos-planuokle/']) {
      await page.goto(path);
      if (info.project.name === 'desktop') { await expect(call).toBeHidden(); continue; }
      await expect(call).toBeInViewport({ ratio: 1 });
      await expect(call).toHaveText('');
      await expect(call).toHaveAttribute('href', 'tel:+37060000000');
      await page.evaluate(() => scrollTo(0, 900));
      await expect(call).toBeInViewport({ ratio: 1 });
    }
  });
});

test.describe('ekrano pločiai @responsive', () => {
  for (const path of CFG.pages) {
    test(`/${path}: 360–1920 px be šoninio slinkimo`, async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'pločiai nustatomi pačiame teste');
      const bad = [];
      for (const width of [360, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
        await page.goto(path);
        await expect(page.locator('h1')).toBeVisible();
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (over > 0) bad.push(`${width}px: +${over}`);
      }
      expect(bad).toEqual([]);
    });
  }
});

test.describe('nuorodos @links', () => {
  test('visos vidinės nuorodos ir inkarai veikia', async ({ page, request, baseURL }, info) => {
    test.skip(info.project.name !== 'desktop', 'užtenka vieno karto');
    test.setTimeout(90000);
    const seen = new Map(), anchors = new Set(), queue = [new URL('', baseURL).href], bad = [];
    while (queue.length) {
      const url = queue.shift();
      if (seen.has(url)) continue;
      const res = await request.get(url);
      const html = res.ok() ? await res.text() : '';
      seen.set(url, html);
      if (!res.ok()) bad.push(`${res.status()} ${url}`);
      for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
        const u = new URL(href.replace(/&amp;/g, '&'), url);
        if (u.origin !== new URL(baseURL).origin) continue;
        if (u.hash) anchors.add(u.href);
        const clean = u.origin + u.pathname.replace(/\/?$/, '/');
        if (!seen.has(clean)) queue.push(clean);
      }
    }
    for (const a of anchors) {
      const u = new URL(a);
      const html = seen.get(u.origin + u.pathname.replace(/\/?$/, '/')) || '';
      if (!html.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) bad.push(`nėra inkaro ${u.pathname}${u.hash}`);
    }
    expect(seen.size).toBeGreaterThan(20);
    expect(bad).toEqual([]);
  });
});

/** Slenka kaip lankytojas; WebKit scrollIntoViewIfNeeded neveikia su content-visibility skiltimis. */
const scrollToNumbers = page => page.evaluate(async () => {
  const n = document.querySelector('[data-testid=numbers]');
  for (let i = 0; i < 80 && n.getBoundingClientRect().bottom > innerHeight * 0.9; i++) { scrollBy({ top: 300, behavior: 'instant' }); await new Promise(r => setTimeout(r, 40)); }
});

test.describe('įmonės skaičiai @numbers', () => {
  for (const path of ['', 'apie-mus/']) {
    test(`/${path}: suskaičiuoja iki galutinių reikšmių`, async ({ page }) => {
      await page.goto(path);
      const n = page.getByTestId('numbers');
      await scrollToNumbers(page);
      const values = () => n.getByTestId('count').allTextContents();
      await expect.poll(values, { timeout: 8000 }).toEqual(['14+', '240+']);
      await expect(page.getByText('Terasas įrengiame daugiau nei 14 metų')).toBeVisible();
    });
  }
  test('pradžioje skaičiuoja nuo mažesnės reikšmės', async ({ page }) => {
    await page.goto('');
    const last = page.getByTestId('numbers').getByTestId('count').last();
    await expect.poll(() => last.textContent()).toBe('0+');
    await scrollToNumbers(page);
    await expect(last).toHaveText('240+', { timeout: 8000 });
  });
});

test.describe('skaičiai be judesio @numbers @reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('iš karto galutiniai', async ({ page }) => {
    await page.goto('');
    await expect(page.getByTestId('numbers').getByTestId('count')).toHaveText(['14+', '240+']);
  });
});
