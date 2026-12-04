import React from 'react';
import { Topic } from '../types';

interface TopicDiagramProps {
  type: Topic['diagramType'];
}

export const TopicDiagram: React.FC<TopicDiagramProps> = ({ type }) => {
  if (type === 'climate-symmetry') {
    const bands = [
      { label: 'Shimoliy Subtropik (30°–37° sh.k.)', desc: 'Qishi nam, yozi quruq', color: 'bg-sky-600' },
      { label: 'Shimoliy Tropik (17°–30° sh.k.)', desc: 'Sahroi Kabir — issiq va quruq', color: 'bg-amber-600' },
      { label: 'Shimoliy Subekvatorial (5°–17° sh.k.)', desc: 'Yoz nam, qish quruq (Savanna)', color: 'bg-lime-600' },
      { label: 'Ekvatorial mintaqa (5° sh.k. – 5° j.k.)', desc: 'Yil bo‘yi issiq va seryog‘in (Gileya)', color: 'bg-emerald-700' },
      { label: 'Janubiy Subekvatorial (5°–18° j.k.)', desc: 'Yoz nam, qish quruq (Savanna)', color: 'bg-lime-600' },
      { label: 'Janubiy Tropik (18°–28° j.k.)', desc: 'Namib va Kalahari cho‘llari', color: 'bg-amber-600' },
      { label: 'Janubiy Subtropik (28°–35° j.k.)', desc: 'Yumshoq qish va iliq yoz', color: 'bg-sky-600' },
    ];
    return (
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Sxema: Afrikada iqlim mintaqalarining simmetrik joylashuvi
        </h4>
        <div className="space-y-1.5">
          {bands.map((b) => (
            <div key={b.label} className="flex items-center gap-3 text-xs">
              <span className={`w-3 h-3 rounded-sm shrink-0 ${b.color}`} />
              <span className="font-semibold text-stone-800 dark:text-stone-200 min-w-[230px]">{b.label}</span>
              <span className="text-stone-600 dark:text-stone-400">{b.desc}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'relief-profile') {
    const peaks = [
      { name: 'Kilimanjaro', meters: 5895, country: 'Tanzaniya' },
      { name: 'Keniya', meters: 5199, country: 'Keniya' },
      { name: 'Ruvenzori', meters: 5109, country: 'Uganda / Kongo DR' },
      { name: 'Ras-Dashen', meters: 4550, country: 'Efiopiya' },
      { name: 'Tubkal (Atlas)', meters: 4167, country: 'Marokash' },
      { name: 'Drakon', meters: 3482, country: 'Lesoto / JAR' },
    ];
    return (
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Afrikaning eng baland cho‘qqilari (dengiz sathidan metr)
        </h4>
        <div className="space-y-2.5">
          {peaks.map((p) => (
            <div key={p.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-stone-800 dark:text-stone-200">
                  {p.name} <span className="text-stone-400">({p.country})</span>
                </span>
                <span className="font-mono-nums font-semibold text-emerald-800 dark:text-emerald-400">
                  {p.meters} m
                </span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-800 dark:bg-emerald-500"
                  style={{ width: `${Math.round((p.meters / 5895) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'rivers-comparison') {
    const rivers = [
      { name: 'Nil', length: 6671, note: 'Eng uzun (O‘rta yer dengizi)' },
      { name: 'Kongo', length: 4374, note: 'Eng sersuv (Atlantika)' },
      { name: 'Niger', length: 4180, note: 'G‘arbiy Afrika (Gvineya qo‘ltig‘i)' },
      { name: 'Zambezi', length: 2574, note: 'Viktoriya sharsharasi (Hind okeani)' },
      { name: 'Oranj', length: 2200, note: 'Janubiy Afrika (Atlantika)' },
    ];
    return (
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Afrikaning asosiy daryolari uzunligi bo‘yicha taqqoslash
        </h4>
        <div className="space-y-2.5">
          {rivers.map((r) => (
            <div key={r.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-stone-800 dark:text-stone-200">
                  {r.name} <span className="text-stone-400">· {r.note}</span>
                </span>
                <span className="font-mono-nums font-semibold text-sky-700 dark:text-sky-400">
                  {r.length.toLocaleString('uz-UZ')} km
                </span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-600 dark:bg-sky-400"
                  style={{ width: `${Math.round((r.length / 6671) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'extreme-points') {
    const pts = [
      { dir: 'Shimoliy chekka nuqta', name: 'Ras-Ben-Sekka (Al-Abyad) burni', coord: '37°21′ sh.k.', country: 'Tunis' },
      { dir: 'Janubiy chekka nuqta', name: 'Igna (Agulhas) burni', coord: '34°51′ j.k.', country: 'JAR' },
      { dir: 'G‘arbiy chekka nuqta', name: 'Almadi burni', coord: '17°33′ g‘.u.', country: 'Senegal' },
      { dir: 'Sharqiy chekka nuqta', name: 'Ras-Xafun burni', coord: '51°24′ sh.u.', country: 'Somali' },
    ];
    return (
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Jadval: Afrikaning chekka nuqtalari va koordinatalari
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 dark:border-emerald-950 text-stone-500 dark:text-stone-400">
                <th className="py-2 pr-3 font-medium">Yo‘nalish</th>
                <th className="py-2 pr-3 font-medium">Burun nomi</th>
                <th className="py-2 pr-3 font-medium">Koordinata</th>
                <th className="py-2 font-medium">Davlat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-emerald-950/70">
              {pts.map((p) => (
                <tr key={p.dir}>
                  <td className="py-2 pr-3 font-medium text-stone-800 dark:text-stone-200">{p.dir}</td>
                  <td className="py-2 pr-3 text-stone-700 dark:text-stone-300">{p.name}</td>
                  <td className="py-2 pr-3 font-mono-nums text-emerald-800 dark:text-emerald-400">{p.coord}</td>
                  <td className="py-2 text-stone-600 dark:text-stone-400">{p.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'explorers-timeline') {
    const items = [
      { year: 'Mil. avv. VI asr', who: 'Finikiyaliklar', desc: 'Qit’ani sharqdan g‘arbga ilk bor aylanib o‘tganlar.' },
      { year: 'XIV asr', who: 'Ibn Battuta', desc: 'Sahroi Kabir, Mali va Sharqiy Afrikani batafsil tasvirlagan.' },
      { year: '1488–1498', who: 'B. Diash va Vasko da Gama', desc: 'Yaxshi Umid burnini aylanib Hindistonga dengiz yo‘li ochilgan.' },
      { year: '1849–1877', who: 'D. Livingston va G. Stenli', desc: 'Zambezi, Viktoriya sharsharasi va Kongo daryosi tadqiq etilgan.' },
      { year: '1926–1927', who: 'N.I. Vavilov', desc: 'Efiopiyada qattiq bug‘doy va kofe kelib chiqish markazini aniqlagan.' },
    ];
    return (
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Afrika tadqiqotlari xronologiyasi
        </h4>
        <div className="space-y-2.5">
          {items.map((it) => (
            <div key={it.year} className="flex gap-4 text-xs border-b border-stone-100 dark:border-emerald-950/60 pb-2 last:border-0 last:pb-0">
              <span className="font-mono-nums font-semibold text-emerald-800 dark:text-emerald-400 w-24 shrink-0">
                {it.year}
              </span>
              <div>
                <span className="font-semibold text-stone-900 dark:text-stone-100">{it.who}: </span>
                <span className="text-stone-600 dark:text-stone-400">{it.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Fallback structured visual table for geology, natural zones, biosphere, demographics, ecology
  const dataByType: Record<string, { title: string; rows: { col1: string; col2: string }[] }> = {
    'geology-minerals': {
      title: 'Foydali qazilmalarning geografik taqsimoti',
      rows: [
        { col1: 'Oltin, olmos, platina', col2: 'JAR, Botsvana, Kongo DR, Gana' },
        { col1: 'Mis va kobalt (Mis mintaqasi)', col2: 'Kongo DR (Katanga), Zambiya' },
        { col1: 'Neft va tabiiy gaz', col2: 'Nigeriya, Jazoir, Liviya, Misr, Angola' },
        { col1: 'Fosforit va boksit', col2: 'Marokash (fosforit), Gvineya (boksit)' },
      ],
    },
    'natural-zones': {
      title: 'Tabiat zonalari va tuproq turlari',
      rows: [
        { col1: 'Nam ekvatorial o‘rmon (Gileya)', col2: 'Qizil-sariq ferrallit tuproq' },
        { col1: 'Savanna va siyrak o‘rmon (~40%)', col2: 'Qizil-qo‘ng‘ir tuproq' },
        { col1: 'Tropik cho‘llar (Sahro, Namib)', col2: 'Toshloq va qumli cho‘l tuproqlari' },
        { col1: 'Subtropik qattiq bargli o‘rmon', col2: 'Jigarrang tuproq' },
      ],
    },
    'biosphere-layers': {
      title: 'Zonalar bo‘yicha xos o‘simlik va hayvonlar',
      rows: [
        { col1: 'Gileya', col2: 'Moyli palma, qora daraxt, gorilla, okapi' },
        { col1: 'Savanna', col2: 'Baobab, akatsiya, fil, jirafa, sher, gepard' },
        { col1: 'Cho‘llar', col2: 'Xurmo palmasi, velvichiya, fennek tulkisi' },
        { col1: 'Madagaskar', col2: 'Lemurlar, sayyohlar daraxti (endemiklar)' },
      ],
    },
    demographics: {
      title: 'Afrikaning eng yirik davlatlari ko‘rsatkichi',
      rows: [
        { col1: 'Maydoni eng katta', col2: 'Jazoir (2,38 mln km²) · Kongo DR (2,34 mln km²)' },
        { col1: 'Aholisi eng ko‘p', col2: 'Nigeriya (~229 mln) · Efiopiya (~130 mln)' },
        { col1: 'Materikdagi eng kichik', col2: 'Gambiya (11 295 km²)' },
        { col1: 'Eng kichik orol davlat', col2: 'Seyshel orollari (459 km²)' },
      ],
    },
    'ecology-balance': {
      title: 'Asosiy ekologik muammolar va yechimlar',
      rows: [
        { col1: 'Sahel cho‘llashishi', col2: '«Buyuk Yashil Devor» daraxtzor belbog‘i' },
        { col1: 'Hayvonlar kamayishi', col2: 'Serengeti, Kryuger, Virunga milliy bog‘lari' },
        { col1: 'Chad ko‘li qurishi', col2: 'Suvni tejovchi sug‘orish va xalqaro hamkorlik' },
        { col1: 'Energiya taqchilligi', col2: 'Marokash va Sahroda quyosh elektr stansiyalari' },
      ],
    },
  };

  const block = dataByType[type];
  if (!block) return null;

  return (
    <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
      <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">{block.title}</h4>
      <div className="divide-y divide-stone-100 dark:divide-emerald-950/70">
        {block.rows.map((r) => (
          <div key={r.col1} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-semibold text-stone-800 dark:text-stone-200">{r.col1}</span>
            <span className="text-stone-600 dark:text-stone-400">{r.col2}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
