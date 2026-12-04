import React from 'react';
import { BookOpenCheck, ClipboardList, Printer } from 'lucide-react';
import { TOPICS } from '../data/topics';

export const TeacherPage: React.FC = () => {
  const worksheetTasks = [
    '1. Afrikaning to‘rtta chekka nuqtasini (burunlar va davlatlari bilan) yozuvsiz xaritaga tushiring.',
    '2. Nil va Kongo daryolarining quyilish havzasi, uzunligi va suv rejimini taqqoslab jadval tuzing.',
    '3. Nima uchun Namib cho‘li Atlantika okeani bo‘yida joylashgan bo‘lsa-da, qurg‘oqchil? (Sababini tushuntiring).',
    '4. Savanna va nam ekvatorial o‘rmon (gileya) zonalarining tuproq va hayvonot dunyosidagi 3 ta farqni yozing.',
    '5. Sahel mintaqasida cho‘llashishning oldini olish uchun qanday ekologik chora-tadbirlar ko‘rilmoqda?',
  ];

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
            7-sinf geografiya fani o‘qituvchilari uchun uslubiy yordam
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
            O‘qituvchi bo‘limi
          </h1>
        </div>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
        >
          <Printer className="w-4 h-4" /> Tarqatma va rejani chop etish
        </button>
      </div>

      {/* 10-hour thematic plan */}
      <section className="print-card rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
          <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            «Afrika qit’asi» bo‘limi bo‘yicha 10 soatlik taqvim-mavzu reja
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-stone-200 dark:border-emerald-950 text-stone-500 dark:text-stone-400">
                <th className="py-2.5 pr-4 font-semibold">Soat</th>
                <th className="py-2.5 pr-4 font-semibold">Dars mavzusi</th>
                <th className="py-2.5 pr-4 font-semibold">Asosiy tushunchalar</th>
                <th className="py-2.5 font-semibold">Amaliy ish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-emerald-950/70">
              {TOPICS.map((t) => (
                <tr key={t.id}>
                  <td className="py-3 pr-4 font-mono-nums font-semibold text-emerald-800 dark:text-emerald-400">
                    {t.id}-dars
                  </td>
                  <td className="py-3 pr-4 font-medium text-stone-900 dark:text-stone-100">
                    {t.title}
                  </td>
                  <td className="py-3 pr-4 text-stone-600 dark:text-stone-300">
                    {t.terms.map((x) => x.term).join(', ')}
                  </td>
                  <td className="py-3 text-stone-600 dark:text-stone-400">
                    Xarita va mini-test ({t.miniTest.length} savol)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Assessment Rubric + Printable Worksheet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="print-card rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-sky-700 dark:text-sky-400" />
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              O‘quvchilar bilimini baholash mezoni
            </h2>
          </div>

          <div className="space-y-3 text-sm">
            {[
              {
                grade: '5 (A’lo) · 86–100%',
                desc: 'Chekka nuqtalar, daryo va ko‘llar, iqlim simmetriyasi hamda 54 ta davlat joylashuvini xaritadan xatosiz ko‘rsata oladi.',
              },
              {
                grade: '4 (Yaxshi) · 71–85%',
                desc: 'Asosiy nazariy bilimlarni tushuntiradi, xaritada yirik obyektlarni topadi, kichik xatolarga yo‘l qo‘yishi mumkin.',
              },
              {
                grade: '3 (Qoniqarli) · 55–70%',
                desc: 'Asosiy atamalar va yirik davlatlarni biladi, ammo sabab-oqibat bog‘lanishlarini (masalan, oqimlar ta’sirini) tushuntirishda qiynaladi.',
              },
              {
                grade: '2 (Qoniqarsiz) · 0–54%',
                desc: 'Mavzularni qayta o‘qish va interaktiv xarita mashqlarini bajarish tavsiya etiladi.',
              },
            ].map((r) => (
              <div key={r.grade} className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950">
                <p className="font-bold text-stone-900 dark:text-stone-100">{r.grade}</p>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="print-card rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
          <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Sinf ishi uchun tarqatma topshiriqlar (7-sinf)
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            «Chop etish» tugmasi orqali o‘quvchilarga tarqatish uchun tayyor varaq chiqarishingiz mumkin.
          </p>
          <ol className="space-y-3 text-sm text-stone-800 dark:text-stone-200">
            {worksheetTasks.map((task) => (
              <li key={task} className="p-3 rounded-lg bg-[#F4EFE6] dark:bg-[#1B2C25] leading-relaxed">
                {task}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
};
