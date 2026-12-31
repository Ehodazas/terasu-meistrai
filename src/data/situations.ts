export type Situation = 'prie-namo' | 'mazas-kiemas' | 'nuolydis' | 'atnaujinimas'

/** Projektų grupės (filtras ?situacija=…). */
export const situations: { value: Situation; label: string; note: string }[] = [
  { value: 'prie-namo', label: 'Prie namo', note: 'Terasos paviršius derinamas su durų slenksčiu ir fasadu.' },
  { value: 'mazas-kiemas', label: 'Mažas kiemas', note: 'Nedidelis plotas, aiški vieta baldams ir augalams.' },
  { value: 'nuolydis', label: 'Sklypas su nuolydžiu', note: 'Pakelta arba kelių lygių terasa su laiptais ir turėklais.' },
  { value: 'atnaujinimas', label: 'Terasos atnaujinimas', note: 'Prieš darbus įvertinama lentų ir karkaso būklė.' },
]

export const getSituation = (v: Situation) => situations.find((s) => s.value === v)!
