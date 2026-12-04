import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Map as MapIcon,
  RefreshCw,
  Trophy,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { AppSection, StudentProfile } from '../types';
import { AfricaMapCanvas } from './AfricaMapCanvas';

interface HomePageProps {
  profile: StudentProfile;
  onNavigate: (section: AppSection) => void;
  onOpenTopic: (topicId: number) => void;
}

const HOME_FACTS = [
  'Afrika — to‘rtala yarimsharda (Shimoliy, Janubiy, G‘arbiy va Sharqiy) joylashgan Yer yuzidagi yagona materikdir.',
  'Kongo daryosi ekvator chizig‘ini ikki marta kesib o‘tgani uchun yil davomida suvi sersuv bo‘lib oqadi.',
  'Tanzaniyadagi Kilimanjaro tog‘i (5 895 m) ekvator yaqinida joylashgan bo‘lsa-da, cho‘qqisi doimiy qor va muz bilan qoplangan.',
  'Sahroi Kabir maydoni (~9 mln km²) deyarli butun AQSh hududiga teng bo‘lib, uning atigi 20–25% ini qum barxanlari tashkil etadi.',
  'Madagaskar orolida uchraydigan o‘simlik va hayvon turlarining 80% dan ortig‘i dunyoning boshqa hech bir joyida uchramaydi.',
  'Afrikada 54 ta mustaqil davlat mavjud bo‘lib, 1960-yil tarixga 17 ta davlat ozodlik olgan "Afrika yili" sifatida kirgan.',
];

export const HomePage: React.FC<HomePageProps> = ({ profile, onNavigate, onOpenTopic }) => {
  const [factIndex, setFactIndex] = useState(0);

  const completedCount = profile.completedTopics.length;
  const progressPct = Math.round((completedCount / TOPICS.length) * 100);
  const nextTopicId =
    profile.lastTopicId && !profile.completedTopics.includes(profile.lastTopicId)
      ? profile.lastTopicId
      : TOPICS.find((t) => !profile.completedTopics.includes(t.id))?.id ?? 1;

  const avgTestPct =
    profile.testHistory.length > 0
      ? Math.round(
          profile.testHistory.reduce((acc, r) => acc + r.percentage, 0) / profile.testHistory.length
        )
      : null;

  return (
    <div className="space-y-10">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl border border-stone-200 dark:border-emerald-950 bg-stone-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 relative z-10 bg-gradient-to-br from-[#113A24] via-[#14452B] to-[#1A342B] text-white">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-amber-200/90 uppercase">
                7-sinf O‘zbekiston maktablari uchun geografiya platformasi
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance leading-[1.08]">
                AFRIKA QIT’ASI
              </h1>
              <p className="text-base sm:text-lg text-stone-200/90 max-w-xl leading-relaxed">
                Sahroi Kabirdan Kilimanjaro cho‘qqisigacha, Nil va Kongo daryolaridan 54 ta davlatning interaktiv xaritasigacha — geografiyani chuqur va qiziqarli o‘rganing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenTopic(nextTopicId)}
                className="px-6 py-3 rounded-xl bg-[#D4A373] hover:bg-[#c8935f] text-stone-950 font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                {completedCount > 0 ? 'Darsni davom ettirish' : 'Darsni boshlash'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('map')}
                className="px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-medium text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <MapIcon className="w-4 h-4" /> Interaktiv xarita
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px]">
            <img
              src="/src/assets/images/hero_africa_savanna_1796361483400.jpg"
              alt="Afrika savannasi va Kilimanjaro tog‘i"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-medium text-amber-200">Serengeti va Kilimanjaro · Sharqiy Afrika</p>
              <p className="text-sm font-semibold mt-0.5">
                Maydoni: 30,3 mln km² · 54 ta suveren davlat
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING PROGRESS STRIP */}
      <section className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 sm:p-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div className="col-span-2 lg:col-span-1 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-stone-600 dark:text-stone-300">O‘rganish jarayoni</span>
              <span className="font-mono-nums font-bold text-emerald-800 dark:text-emerald-400">
                {progressPct}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-800 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-mono-nums">
              {completedCount} / {TOPICS.length} mavzu tugallandi
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950">
              <BookOpen className="w-5 h-5 text-emerald-800 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">O‘rtacha test natijasi</p>
              <p className="text-lg font-bold font-mono-nums text-stone-900 dark:text-stone-100">
                {avgTestPct !== null ? `${avgTestPct}%` : '—'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950">
              <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">To‘plangan ballar</p>
              <p className="text-lg font-bold font-mono-nums text-stone-900 dark:text-stone-100">
                {profile.totalPoints} ball
              </p>
            </div>
          </div>

          <div className="flex items-center justify-start lg:justify-end">
            <button
              onClick={() => onNavigate('tests')}
              className="px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              Bilimni sinash (Test) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* MAP PREVIEW + NATURE GALLERY + FACTS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Mini Map Card */}
        <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">Afrika xaritasi</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">54 davlat, daryolar va cho‘llar</p>
            </div>
            <button
              onClick={() => onNavigate('map')}
              className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
            >
              Katta xarita →
            </button>
          </div>

          <div className="h-[310px]" onClick={() => onNavigate('map')}>
            <AfricaMapCanvas
              layers={{
                borders: true,
                countryNames: false,
                capitals: false,
                riversLakes: true,
                mountainsDeserts: true,
                climateZones: false,
              }}
              compact={true}
              interactive={false}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>Ekvator · Tropiklar · Nil va Kongo</span>
            <button
              onClick={() => onNavigate('games')}
              className="font-semibold text-sky-700 dark:text-sky-400 inline-flex items-center gap-1 hover:underline"
            >
              <Gamepad2 className="w-3.5 h-3.5" /> Xarita o‘yini
            </button>
          </div>
        </div>

        {/* Nature Gallery & Geographic Facts */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              {
                img: '/src/assets/images/africa_sahara_dunes_1796361483512.jpg',
                title: 'Sahroi Kabir',
                sub: 'Eng katta issiq cho‘l',
              },
              {
                img: '/src/assets/images/africa_victoria_falls_1796361484388.jpg',
                title: 'Viktoriya sharsharasi',
                sub: 'Zambezi daryosi',
              },
              {
                img: '/src/assets/images/africa_wildlife_savanna_1796361483906.jpg',
                title: 'Hayvonot dunyosi',
                sub: 'Savanna ekotizimi',
              },
            ].map((card) => (
              <div
                key={card.title}
                onClick={() => onNavigate('encyclopedia')}
                className="group cursor-pointer rounded-xl overflow-hidden border border-stone-200 dark:border-emerald-950 relative aspect-[4/3]"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-bold">{card.title}</p>
                  <p className="text-[11px] text-white/80">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Geographic Facts Box */}
          <div className="rounded-xl bg-[#F4EFE6] dark:bg-[#1B2C25] border border-stone-200 dark:border-emerald-900/60 p-6 flex flex-col justify-between gap-4 flex-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
                <Compass className="w-4 h-4" />
                Qiziqarli geografik faktlar ({factIndex + 1}/{HOME_FACTS.length})
              </div>
              <button
                onClick={() => setFactIndex((i) => (i + 1) % HOME_FACTS.length)}
                className="px-3 py-1.5 rounded-lg bg-white/80 dark:bg-[#0D1512]/70 text-xs font-medium text-stone-800 dark:text-stone-200 hover:bg-white dark:hover:bg-[#0D1512] inline-flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Keyingi fakt
              </button>
            </div>
            <p className="text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100 leading-relaxed">
              {HOME_FACTS[factIndex]}
            </p>
            <div className="flex gap-1.5">
              {HOME_FACTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setFactIndex(idx)}
                  aria-label={`Fakt ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === factIndex
                      ? 'w-7 bg-emerald-800 dark:bg-emerald-400'
                      : 'w-2 bg-stone-300 dark:bg-stone-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 CURRICULUM TOPICS GRID */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
              To‘liq 7-sinf geografiya kursi
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-0.5">
              O‘quv mavzulari
            </h2>
          </div>
          <button
            onClick={() => onNavigate('topics')}
            className="text-sm font-semibold text-emerald-800 dark:text-emerald-400 hover:underline"
          >
            Barcha mavzularni ko‘rish →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TOPICS.map((topic) => {
            const done = profile.completedTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => onOpenTopic(topic.id)}
                className="group text-left rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-4 hover:border-emerald-700/70 dark:hover:border-emerald-600/70 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-nums font-semibold text-emerald-800 dark:text-emerald-400">
                      {String(topic.id).padStart(2, '0')}-dars
                    </span>
                    {done && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 leading-snug">
                    {topic.title}
                  </h3>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-mono-nums">
                  {topic.readTimeMinutes} daqiqa · Mini-test
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
