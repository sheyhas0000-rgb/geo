import React, { useMemo, useState } from 'react';
import {
  Compass,
  Flag,
  Gamepad2,
  Map as MapIcon,
  PawPrint,
  RotateCcw,
  Sun,
  Trophy,
  Waves,
  Zap,
} from 'lucide-react';
import { AFRICAN_COUNTRIES } from '../data/countries';
import { MAP_FEATURES } from '../data/mapLayers';
import { TEST_QUESTIONS } from '../data/questions';
import { AfricanCountry, GameScores } from '../types';
import { AfricaMapCanvas } from './AfricaMapCanvas';

interface GamesPageProps {
  gameScores: GameScores;
  onUpdateGameScore: (key: keyof GameScores, score: number) => void;
}

type GameId = 'menu' | 'find-country' | 'capitals' | 'rivers' | 'deserts' | 'zones' | 'trivia';

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

const ANIMAL_ZONE_CARDS = [
  { name: 'Gorilla va Shimpanze', zone: 'Ekvatorial o‘rmon (Gileya)', hint: 'Kongo botig‘idagi ko‘p qavatli nam o‘rmonlar' },
  { name: 'Okapi', zone: 'Ekvatorial o‘rmon (Gileya)', hint: 'Zich tropik o‘rmonda yashovchi jirafa qarindoshi' },
  { name: 'Afrika fili va Jirafa', zone: 'Savanna', hint: 'Baobab va akatsiyali keng o‘tloq tekisliklar' },
  { name: 'Sher va Gepard', zone: 'Savanna', hint: 'Zebra va antilopalar ortidan ov qiluvchi yirtqichlar' },
  { name: 'Baobab daraxti', zone: 'Savanna', hint: 'Tanasida suv saqlovchi ulkan daraxt' },
  { name: 'Fennek tulkisi', zone: 'Cho‘l va chala cho‘l', hint: 'Sahroi Kabirdagi katta quloqli kichik tulki' },
  { name: 'Velvichiya o‘simligi', zone: 'Cho‘l va chala cho‘l', hint: 'Namib cho‘lida tumanlardan suv oluvchi endemik' },
  { name: 'Bir o‘rkachli tuya va Addaks', zone: 'Cho‘l va chala cho‘l', hint: 'Suvsizlikka chidamli cho‘l jonivorlari' },
  { name: 'Halqa dumli lemur', zone: 'Madagaskar', hint: 'Hind okeanidagi orolning mashhur endemigi' },
  { name: 'Sayyohlar daraxti (Ravenala)', zone: 'Madagaskar', hint: 'Barg bandlarida yomg‘ir suvi to‘playdigan orol daraxti' },
];

const DESERT_CARDS = [
  {
    name: 'Sahroi Kabir',
    clue: 'Maydoni ~9 mln km² bo‘lgan dunyodagi eng katta issiq cho‘l; shimoli-sharqiy passatlar ta’sirida shakllangan.',
    options: ['Sahroi Kabir', 'Namib', 'Kalahari', 'Atakama'],
  },
  {
    name: 'Namib cho‘li',
    clue: 'Atlantika okeani bo‘yida sovuq Bengela oqimi sababli hosil bo‘lgan, velvichiya o‘sadigan qadimgi cho‘l.',
    options: ['Liviya cho‘li', 'Namib cho‘li', 'Sahroi Kabir', 'Nubiya cho‘li'],
  },
  {
    name: 'Kalahari',
    clue: 'Janubiy Afrikadagi Botsvana va Namibiya hududini egallagan qizil qumli cho‘l va chala cho‘l botig‘i.',
    options: ['Kalahari', 'Sahroi Kabir', 'Danakil', 'Namib'],
  },
  {
    name: 'Liviya cho‘li',
    clue: 'Sahroi Kabirning shimoli-sharqiy qismi bo‘lib, Misrning g‘arbi va Liviya sharqida joylashgan.',
    options: ['Nubiya cho‘li', 'Liviya cho‘li', 'Kalahari', 'Namib'],
  },
  {
    name: 'Nubiya cho‘li',
    clue: 'Sudanning shimoli-sharqida, Nil daryosi va Qizil dengiz oralig‘ida joylashgan toshloq cho‘l.',
    options: ['Nubiya cho‘li', 'Kalahari', 'Namib', 'Gobi'],
  },
];

export const GamesPage: React.FC<GamesPageProps> = ({ gameScores, onUpdateGameScore }) => {
  const [activeGame, setActiveGame] = useState<GameId>('menu');

  // Shared game round state
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [gameOver, setGameOver] = useState(false);

  // Game 1: Find Country on Map
  const [mapTargets, setMapTargets] = useState<AfricanCountry[]>([]);
  const [countryHighlight, setCountryHighlight] = useState<Record<string, 'correct' | 'wrong' | 'target'>>({});

  // Game 2: Capital Quiz
  const [capitalRounds, setCapitalRounds] = useState<
    { country: AfricanCountry; options: string[] }[]
  >([]);

  // Game 3: Rivers Finder
  const riverFeatures = useMemo(() => MAP_FEATURES.filter((f) => f.type === 'river'), []);
  const [riverRounds, setRiverRounds] = useState<typeof riverFeatures>([]);

  // Game 4: Deserts
  const [desertRounds, setDesertRounds] = useState<typeof DESERT_CARDS>([]);

  // Game 5: Zones
  const [zoneRounds, setZoneRounds] = useState<typeof ANIMAL_ZONE_CARDS>([]);

  // Game 6: Geo Trivia
  const [triviaRounds, setTriviaRounds] = useState<typeof TEST_QUESTIONS>([]);

  const resetCommon = () => {
    setRound(0);
    setScore(0);
    setStreak(0);
    setFeedback(null);
    setGameOver(false);
    setCountryHighlight({});
  };

  const startGame = (id: GameId) => {
    resetCommon();
    setActiveGame(id);

    if (id === 'find-country') {
      // Choose medium/large prominent African countries so they are clickable comfortably
      const prominent = AFRICAN_COUNTRIES.filter((c) => c.areaKm2 > 140000);
      setMapTargets(pickRandom(prominent, 8));
    } else if (id === 'capitals') {
      const selected = pickRandom(AFRICAN_COUNTRIES, 10);
      const rounds = selected.map((c) => {
        const distractors = pickRandom(
          AFRICAN_COUNTRIES.filter((x) => x.isoNumeric !== c.isoNumeric),
          3
        ).map((x) => x.capitalUz);
        return {
          country: c,
          options: pickRandom([c.capitalUz, ...distractors], 4),
        };
      });
      setCapitalRounds(rounds);
    } else if (id === 'rivers') {
      setRiverRounds(pickRandom(riverFeatures, 6));
    } else if (id === 'deserts') {
      setDesertRounds(pickRandom(DESERT_CARDS, DESERT_CARDS.length));
    } else if (id === 'zones') {
      setZoneRounds(pickRandom(ANIMAL_ZONE_CARDS, 10));
    } else if (id === 'trivia') {
      setTriviaRounds(pickRandom(TEST_QUESTIONS, 10));
    }
  };

  const finishGame = (scoreKey: keyof GameScores, finalScore: number) => {
    onUpdateGameScore(scoreKey, finalScore);
    setGameOver(true);
  };

  const advanceRound = (total: number, scoreKey: keyof GameScores, nextScore: number) => {
    window.setTimeout(() => {
      setFeedback(null);
      setCountryHighlight({});
      if (round + 1 >= total) {
        finishGame(scoreKey, nextScore);
      } else {
        setRound((r) => r + 1);
      }
    }, 950);
  };

  if (activeGame === 'menu') {
    const gamesList = [
      {
        id: 'find-country' as GameId,
        title: 'Davlatni xaritadan top',
        desc: 'Berilgan davlatni Afrika xaritasida topib ustiga bosing.',
        best: gameScores.findCountryBest,
        icon: MapIcon,
        accent: 'text-emerald-800 dark:text-emerald-400',
      },
      {
        id: 'capitals' as GameId,
        title: 'Poytaxtni aniqlash',
        desc: '54 ta Afrika davlatining poytaxtlarini to‘g‘ri toping.',
        best: gameScores.capitalQuizBest,
        icon: Flag,
        accent: 'text-sky-700 dark:text-sky-400',
      },
      {
        id: 'rivers' as GameId,
        title: 'Daryolarni topish',
        desc: 'Xaritada ajratib ko‘rsatilgan Afrika daryosining nomini aniqlang.',
        best: gameScores.riversFinderBest,
        icon: Waves,
        accent: 'text-sky-700 dark:text-sky-400',
      },
      {
        id: 'deserts' as GameId,
        title: 'Cho‘llarni aniqlash',
        desc: 'Geografik belgilariga ko‘ra Sahro, Namib va Kalahari cho‘llarini toping.',
        best: gameScores.desertsQuizBest,
        icon: Sun,
        accent: 'text-amber-700 dark:text-amber-400',
      },
      {
        id: 'zones' as GameId,
        title: 'Hayvonlarni zonalarga joylashtirish',
        desc: 'Hayvon va o‘simliklarni o‘z tabiat zonasiga joylashtiring.',
        best: gameScores.zoneSortingBest,
        icon: PawPrint,
        accent: 'text-emerald-800 dark:text-emerald-400',
      },
      {
        id: 'trivia' as GameId,
        title: 'Geografik viktorina',
        desc: '10 ta tezkor savol va ketma-ket to‘g‘ri javoblar uchun bonus ballar.',
        best: gameScores.geoTriviaBest,
        icon: Zap,
        accent: 'text-amber-700 dark:text-amber-400',
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
            O‘ynab o‘rganing · Har bir o‘yinda rekord ball to‘plang
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
            Geografik mini o‘yinlar
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {gamesList.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.id}
                className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 flex flex-col justify-between gap-5 hover:border-emerald-700/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950">
                      <Icon className={`w-6 h-6 ${g.accent}`} />
                    </div>
                    <span className="text-xs font-mono-nums text-stone-500 dark:text-stone-400 inline-flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      Rekord: <strong className="text-stone-900 dark:text-stone-100">{g.best}</strong>
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">{g.title}</h2>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{g.desc}</p>
                </div>

                <button
                  onClick={() => startGame(g.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Gamepad2 className="w-4 h-4" /> O‘yinni boshlash
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Game Over Screen
  if (gameOver) {
    return (
      <div className="max-w-xl mx-auto rounded-2xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-8 text-center space-y-6">
        <Trophy className="w-12 h-12 mx-auto text-amber-500" />
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">O‘yin yakunlandi!</p>
          <h2 className="text-3xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-1">
            {score} ball
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2">
            Natijangiz o‘quvchi profilingizga saqlandi.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => startGame(activeGame)}
            className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Qayta o‘ynash
          </button>
          <button
            onClick={() => setActiveGame('menu')}
            className="px-5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-sm font-medium"
          >
            O‘yinlar menyusiga qaytish
          </button>
        </div>
      </div>
    );
  }

  const headerBar = (title: string, totalRounds: number) => (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveGame('menu')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700"
        >
          ← Chiqish
        </button>
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">{title}</h2>
      </div>
      <div className="flex items-center gap-4 text-sm font-mono-nums">
        <span className="text-stone-500 dark:text-stone-400">
          Bosqich: <strong className="text-stone-900 dark:text-stone-100">{round + 1}/{totalRounds}</strong>
        </span>
        <span className="text-emerald-800 dark:text-emerald-400 font-bold">Ball: {score}</span>
        {streak > 1 && <span className="text-amber-600 dark:text-amber-400 font-semibold">Seriya: {streak}x</span>}
      </div>
    </div>
  );

  // GAME 1: FIND COUNTRY ON MAP
  if (activeGame === 'find-country' && mapTargets[round]) {
    const target = mapTargets[round];
    return (
      <div className="space-y-5">
        {headerBar('Davlatni xaritadan top', mapTargets.length)}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Xaritadan quyidagi davlatni bosing:</p>
              <h3 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">{target.nameUz}</h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Yordam: {target.region} hududida joylashgan, poytaxti — {target.capitalUz}.
              </p>
            </div>
            {feedback && (
              <div
                className={`p-3.5 rounded-xl text-sm font-medium ${
                  feedback.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                    : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
                }`}
              >
                {feedback.text}
              </div>
            )}
          </div>

          <div className="lg:col-span-8 h-[480px] sm:h-[540px]">
            <AfricaMapCanvas
              layers={{
                borders: true,
                countryNames: false,
                capitals: false,
                riversLakes: false,
                mountainsDeserts: false,
                climateZones: false,
              }}
              highlightedCountryIsos={countryHighlight}
              interactive={true}
              onSelectCountry={(clicked) => {
                if (feedback) return;
                const ok = clicked.isoNumeric === target.isoNumeric;
                if (ok) {
                  const nextScore = score + 15 + streak * 3;
                  setScore(nextScore);
                  setStreak((s) => s + 1);
                  setCountryHighlight({ [target.isoNumeric]: 'correct' });
                  setFeedback({ ok: true, text: `To‘g‘ri! Bu ${target.nameUz}.` });
                  advanceRound(mapTargets.length, 'findCountryBest', nextScore);
                } else {
                  setStreak(0);
                  setCountryHighlight({
                    [clicked.isoNumeric]: 'wrong',
                    [target.isoNumeric]: 'target',
                  });
                  setFeedback({
                    ok: false,
                    text: `Siz ${clicked.nameUz}ni bosdingiz. To‘g‘ri davlat sariq rangda ko‘rsatildi.`,
                  });
                  advanceRound(mapTargets.length, 'findCountryBest', score);
                }
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  // GAME 2: CAPITALS
  if (activeGame === 'capitals' && capitalRounds[round]) {
    const cur = capitalRounds[round];
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {headerBar('Poytaxtni aniqlash', capitalRounds.length)}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-stone-500 dark:text-stone-400">{cur.country.region}</p>
            <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              {cur.country.nameUz} davlatining poytaxti qaysi shahar?
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cur.options.map((opt) => (
              <button
                key={opt}
                disabled={Boolean(feedback)}
                onClick={() => {
                  const ok = opt === cur.country.capitalUz;
                  const nextScore = ok ? score + 10 + streak * 2 : score;
                  if (ok) {
                    setScore(nextScore);
                    setStreak((s) => s + 1);
                    setFeedback({ ok: true, text: `Barakalla! To‘g‘ri javob: ${cur.country.capitalUz}.` });
                  } else {
                    setStreak(0);
                    setFeedback({ ok: false, text: `Xato! To‘g‘ri poytaxt: ${cur.country.capitalUz}.` });
                  }
                  advanceRound(capitalRounds.length, 'capitalQuizBest', nextScore);
                }}
                className="p-4 rounded-xl border border-stone-200 dark:border-emerald-950 bg-[#FAF9F6] dark:bg-[#0D1512] hover:border-emerald-700 text-left text-sm font-semibold text-stone-900 dark:text-stone-100 transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
          {feedback && (
            <p
              className={`p-3.5 rounded-xl text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  // GAME 3: RIVERS FINDER
  if (activeGame === 'rivers' && riverRounds[round]) {
    const curRiver = riverRounds[round];
    const options = pickRandom(riverFeatures, riverFeatures.length);
    return (
      <div className="space-y-5">
        {headerBar('Daryolarni topish', riverRounds.length)}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              Xaritada sariq rangda ajratib ko‘rsatilgan daryoni aniqlang:
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Yordam: {curRiver.metrics[0].label} — {curRiver.metrics[0].value}, {curRiver.metrics[2].value} ga quyiladi.
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {options.map((r) => (
                <button
                  key={r.id}
                  disabled={Boolean(feedback)}
                  onClick={() => {
                    const ok = r.id === curRiver.id;
                    const nextScore = ok ? score + 15 : score;
                    if (ok) {
                      setScore(nextScore);
                      setStreak((s) => s + 1);
                      setFeedback({ ok: true, text: `To‘g‘ri! Bu ${curRiver.nameUz}.` });
                    } else {
                      setStreak(0);
                      setFeedback({ ok: false, text: `Noto‘g‘ri. Ajratilgan daryo — ${curRiver.nameUz}.` });
                    }
                    advanceRound(riverRounds.length, 'riversFinderBest', nextScore);
                  }}
                  className="px-4 py-3 rounded-xl border border-stone-200 dark:border-emerald-950 bg-[#FAF9F6] dark:bg-[#0D1512] hover:border-sky-600 text-left text-sm font-semibold text-stone-900 dark:text-stone-100"
                >
                  {r.nameUz}
                </button>
              ))}
            </div>
            {feedback && (
              <p
                className={`p-3 rounded-xl text-sm font-medium ${
                  feedback.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                    : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>

          <div className="lg:col-span-7 h-[460px]">
            <AfricaMapCanvas
              layers={{
                borders: true,
                countryNames: false,
                capitals: false,
                riversLakes: true,
                mountainsDeserts: false,
                climateZones: false,
              }}
              highlightedFeatureId={curRiver.id}
              compact={true}
              interactive={false}
            />
          </div>
        </div>
      </div>
    );
  }

  // GAME 4: DESERTS
  if (activeGame === 'deserts' && desertRounds[round]) {
    const cur = desertRounds[round];
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {headerBar('Cho‘llarni aniqlash', desertRounds.length)}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <Compass className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">Ta’rif bo‘yicha cho‘lni toping</p>
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mt-1 leading-relaxed">
                {cur.clue}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cur.options.map((opt) => (
              <button
                key={opt}
                disabled={Boolean(feedback)}
                onClick={() => {
                  const ok = opt === cur.name;
                  const nextScore = ok ? score + 20 : score;
                  if (ok) {
                    setScore(nextScore);
                    setStreak((s) => s + 1);
                    setFeedback({ ok: true, text: `To‘g‘ri! ${cur.name}.` });
                  } else {
                    setStreak(0);
                    setFeedback({ ok: false, text: `Noto‘g‘ri. To‘g‘ri javob: ${cur.name}.` });
                  }
                  advanceRound(desertRounds.length, 'desertsQuizBest', nextScore);
                }}
                className="p-4 rounded-xl border border-stone-200 dark:border-emerald-950 bg-[#FAF9F6] dark:bg-[#0D1512] hover:border-amber-600 text-left text-sm font-semibold text-stone-900 dark:text-stone-100"
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && (
            <p
              className={`p-3.5 rounded-xl text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  // GAME 5: ZONES SORTING
  if (activeGame === 'zones' && zoneRounds[round]) {
    const cur = zoneRounds[round];
    const zones = ['Ekvatorial o‘rmon (Gileya)', 'Savanna', 'Cho‘l va chala cho‘l', 'Madagaskar'];
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {headerBar('Hayvonlarni tabiat zonalariga joylashtirish', zoneRounds.length)}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Ushbu o‘simlik yoki hayvon qaysi tabiat zonasiga xos?
            </p>
            <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">{cur.name}</h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">Belgi: {cur.hint}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {zones.map((z) => (
              <button
                key={z}
                disabled={Boolean(feedback)}
                onClick={() => {
                  const ok = z === cur.zone;
                  const nextScore = ok ? score + 10 + streak * 2 : score;
                  if (ok) {
                    setScore(nextScore);
                    setStreak((s) => s + 1);
                    setFeedback({ ok: true, text: `To‘g‘ri! ${cur.name} — ${cur.zone} vakili.` });
                  } else {
                    setStreak(0);
                    setFeedback({ ok: false, text: `Xato! To‘g‘ri zona: ${cur.zone}.` });
                  }
                  advanceRound(zoneRounds.length, 'zoneSortingBest', nextScore);
                }}
                className="p-4 rounded-xl border border-stone-200 dark:border-emerald-950 bg-[#FAF9F6] dark:bg-[#0D1512] hover:border-emerald-700 text-left text-sm font-semibold text-stone-900 dark:text-stone-100"
              >
                {z}
              </button>
            ))}
          </div>

          {feedback && (
            <p
              className={`p-3.5 rounded-xl text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  // GAME 6: GEO TRIVIA
  if (activeGame === 'trivia' && triviaRounds[round]) {
    const q = triviaRounds[round];
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {headerBar('Geografik viktorina', triviaRounds.length)}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs text-emerald-800 dark:text-emerald-400">{q.topicTitle}</p>
            <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              {q.question}
            </h3>
          </div>
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                disabled={Boolean(feedback)}
                onClick={() => {
                  const ok = idx === q.correctIndex;
                  const nextScore = ok ? score + 12 + streak * 3 : score;
                  if (ok) {
                    setScore(nextScore);
                    setStreak((s) => s + 1);
                    setFeedback({ ok: true, text: `To‘g‘ri! ${q.explanation}` });
                  } else {
                    setStreak(0);
                    setFeedback({
                      ok: false,
                      text: `Xato. To‘g‘ri javob: ${q.options[q.correctIndex]}.`,
                    });
                  }
                  advanceRound(triviaRounds.length, 'geoTriviaBest', nextScore);
                }}
                className="w-full p-3.5 rounded-xl border border-stone-200 dark:border-emerald-950 bg-[#FAF9F6] dark:bg-[#0D1512] hover:border-emerald-700 text-left text-sm font-medium text-stone-900 dark:text-stone-100"
              >
                {String.fromCharCode(65 + idx)}) {opt}
              </button>
            ))}
          </div>
          {feedback && (
            <p
              className={`p-3.5 rounded-xl text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  return null;
};
