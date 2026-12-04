import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Gamepad2,
  Medal,
  RotateCcw,
  Save,
  User,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { StudentProfile } from '../types';

interface ProfilePageProps {
  profile: StudentProfile;
  onUpdateProfileInfo: (name: string, gradeClass: string, school: string) => void;
  onOpenTopic: (topicId: number) => void;
  onResetProgress: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  onUpdateProfileInfo,
  onOpenTopic,
  onResetProgress,
}) => {
  const [name, setName] = useState(profile.name);
  const [gradeClass, setGradeClass] = useState(profile.gradeClass);
  const [school, setSchool] = useState(profile.school);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfileInfo(
      name.trim() || '7-sinf o‘quvchisi',
      gradeClass.trim() || '7-sinf',
      school.trim() || 'Umumta’lim maktabi'
    );
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const bestTest =
    profile.testHistory.length > 0
      ? Math.max(...profile.testHistory.map((t) => t.percentage))
      : 0;

  const achievements = [
    {
      id: 'first-topic',
      title: 'Birinchi qadam',
      desc: 'Kamida 1 ta mavzuni to‘liq o‘rganish',
      unlocked: profile.completedTopics.length >= 1,
    },
    {
      id: 'half-course',
      title: 'Afrika sayyohi',
      desc: '5 ta mavzuni o‘rganish',
      unlocked: profile.completedTopics.length >= 5,
    },
    {
      id: 'full-course',
      title: 'Afrika tadqiqotchisi',
      desc: 'Barcha 10 ta mavzuni tugatish',
      unlocked: profile.completedTopics.length === TOPICS.length,
    },
    {
      id: 'grade-five',
      title: 'A’lochi geograf',
      desc: 'Test tizimida 86% dan yuqori (5 baho) olish',
      unlocked: bestTest >= 86,
    },
    {
      id: 'map-master',
      title: 'Xarita bilimdoni',
      desc: '«Davlatni xaritadan top» o‘yinida 60+ ball to‘plash',
      unlocked: profile.gameScores.findCountryBest >= 60,
    },
    {
      id: 'points-300',
      title: 'Oltin kompas sohibi',
      desc: 'Jami 250+ ball to‘plash',
      unlocked: profile.totalPoints >= 250,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
          Ma’lumotlar brauzeringizda (LocalStorage) xavfsiz saqlanadi
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
          O‘quvchi profili va yutuqlar
        </h1>
      </div>

      {/* Edit Profile + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-emerald-900 dark:bg-emerald-700 text-white flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Shaxsiy ma’lumotlar
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Test hisobotlarida ko‘rinadigan ism
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1">
                O‘quvchi ismi va familiyasi
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950 text-sm text-stone-900 dark:text-stone-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1">
                  Sinfi
                </label>
                <input
                  type="text"
                  value={gradeClass}
                  onChange={(e) => setGradeClass(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950 text-sm text-stone-900 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1">
                  Maktab
                </label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950 text-sm text-stone-900 dark:text-stone-100"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" /> Saqlash
            </button>
            {savedNotice && (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Saqlandi!
              </span>
            )}
          </div>
        </form>

        {/* Stats Cards */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-col justify-between">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
            <div className="mt-4">
              <p className="text-xs text-stone-500 dark:text-stone-400">Mavzular</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-0.5">
                {profile.completedTopics.length}/10
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-col justify-between">
            <Award className="w-6 h-6 text-sky-700 dark:text-sky-400" />
            <div className="mt-4">
              <p className="text-xs text-stone-500 dark:text-stone-400">Eng yaxshi test</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-0.5">
                {bestTest}%
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-col justify-between">
            <Gamepad2 className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <div className="mt-4">
              <p className="text-xs text-stone-500 dark:text-stone-400">Umumiy ball</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-0.5">
                {profile.totalPoints}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-col justify-between">
            <Medal className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <div className="mt-4">
              <p className="text-xs text-stone-500 dark:text-stone-400">Medallar</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-0.5">
                {unlockedCount}/{achievements.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements / Medals */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          Yutuqlar va medallar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-xl border p-4 flex items-start gap-3.5 transition-colors ${
                ach.unlocked
                  ? 'bg-[#F4EFE6] dark:bg-[#1B2C25] border-amber-300 dark:border-amber-700/60'
                  : 'bg-white dark:bg-[#15221D] border-stone-200 dark:border-emerald-950 opacity-65'
              }`}
            >
              <Medal
                className={`w-7 h-7 shrink-0 mt-0.5 ${
                  ach.unlocked ? 'text-amber-600 dark:text-amber-400' : 'text-stone-400'
                }`}
              />
              <div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">{ach.title}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">{ach.desc}</p>
                <p className="text-[11px] font-semibold mt-1.5 text-emerald-800 dark:text-emerald-400">
                  {ach.unlocked ? 'Qo‘lga kiritildi' : 'Hali ochilmagan'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bookmarked & Completed Topics + Test History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Saqlangan mavzular ({profile.bookmarkedTopics.length})
            </h2>
          </div>

          {profile.bookmarkedTopics.length === 0 ? (
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Hali saqlangan mavzular yo‘q. Dars sahifasidan «Saqlash» tugmasini bosing.
            </p>
          ) : (
            <div className="space-y-2">
              {profile.bookmarkedTopics.map((id) => {
                const t = TOPICS.find((item) => item.id === id);
                if (!t) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onOpenTopic(id)}
                    className="w-full text-left p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#0D1512] hover:bg-stone-100 dark:hover:bg-emerald-950/60 flex items-center justify-between text-sm font-medium text-stone-800 dark:text-stone-200"
                  >
                    <span>
                      {t.id}. {t.title}
                    </span>
                    <span className="text-xs text-emerald-800 dark:text-emerald-400">Ochish →</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-4">
          <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
            Test natijalari tarixi
          </h2>
          {profile.testHistory.length === 0 ? (
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Hali test topshirilmagan.
            </p>
          ) : (
            <div className="divide-y divide-stone-100 dark:divide-emerald-950/70">
              {profile.testHistory.slice(0, 6).map((item) => (
                <div key={item.id} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <p className="font-semibold text-stone-800 dark:text-stone-200">
                      {item.totalQuestions} ta savol ({item.difficulty})
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {new Date(item.dateIso).toLocaleDateString('uz-UZ')}
                    </p>
                  </div>
                  <div className="text-right font-mono-nums">
                    <p className="font-bold text-emerald-800 dark:text-emerald-400">
                      {item.percentage}% ({item.grade} baho)
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {item.correctCount}/{item.totalQuestions} to‘g‘ri
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Reset Progress */}
      <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            Natijalarni tozalash
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Barcha o‘rganilgan mavzular, ballar va test tarixini boshidan boshlash.
          </p>
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-xl border border-red-300 dark:border-red-900 text-red-700 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/40 inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Natijalarni tiklash
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold"
            >
              Ha, barchasini o‘chirish
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 text-xs font-medium"
            >
              Bekor qilish
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
