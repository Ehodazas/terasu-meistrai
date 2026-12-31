import { Seo } from '../components/Seo'
import { PageHead } from '../components/Ui'
import { seo } from '../data/seo'

/**
 * Tekstas atitinka DEMONSTRACINĘ svetainę: forma nieko nesiunčia, slapukų ir analitikos nėra.
 * Prijungus formą, analitiką ar tikrą įmonę, politiką reikia perrašyti pagal faktinį duomenų tvarkymą
 * (duomenų valdytojas, pagrindas, saugojimo terminas, gavėjai).
 */
const parts: [string, string[]][] = [
  ['Demonstracinė svetainė', ['„Terasų meistrai“ yra pavyzdinė įmonė. Svetainė sukurta parodyti, kaip galėtų atrodyti terasų įrengimo įmonės tinklalapis.']],
  [
    'Užklausos forma',
    [
      'Formoje prašoma vardo, telefono numerio arba el. pašto adreso ir informacijos apie terasą. Šioje svetainėje forma tik patikrina, ar laukai užpildyti teisingai. Duomenys niekam nesiunčiami ir nesaugomi.',
      'Kol naršote nuo puslapio prie puslapio, įvesti duomenys lieka atidarytame skirtuke. Jį uždarius arba perkrovus puslapį jie dingsta.',
    ],
  ],
  ['Puslapio adresas', ['Pasirinkus projektą arba atsakius į užklausos klausimus, pasirinkimai (pavyzdžiui, lentų rūšis ir plotas) įrašomi į puslapio adresą. Vardo ir kontaktų adrese nėra.']],
  ['Slapukai ir statistika', ['Slapukų, analitikos ir reklamos įrankių svetainė nenaudoja. Šriftai ir nuotraukos įkeliami iš to paties serverio.', 'Svetainė talpinama „GitHub Pages“. Paslaugos teikėjas gali registruoti techninius prisijungimo duomenis, pavyzdžiui, IP adresą.']],
  ['Tikros įmonės svetainėje', ['Prijungus užklausų siuntimą, čia turi būti nurodyta, kas tvarko duomenis, kokiu tikslu ir pagrindu, kiek laiko jie saugomi, kam perduodami ir kaip pasinaudoti savo teisėmis.']],
]

export default function Privacy() {
  return (
    <>
      <Seo entry={seo.privacy} />
      <PageHead title="Privatumo politika" />
      <div className="wrap grid gap-9 pb-16 lg:pb-24">
        {parts.map(([t, ps]) => (
          <section key={t} className="grid gap-x-10 gap-y-2 border-t border-line pt-5 lg:grid-cols-12">
            <h2 className="!text-h3 lg:col-span-4">{t}</h2>
            <div className="grid max-w-[66ch] gap-3 lg:col-span-8">
              {ps.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
