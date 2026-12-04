import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  BookText,
  Compass,
  Gamepad2,
  GraduationCap,
  Home,
  Library,
  Map as MapIcon,
  Menu,
  Moon,
  Search,
  Sun,
  User,
  X,
  CheckSquare,
} from 'lucide-react';
import { AFRICAN_COUNTRIES } from './data/countries';
import { ENCYCLOPEDIA_ITEMS } from './data/encyclopedia';
import { GLOSSARY_TERMS } from './data/glossary';
import { TOPICS } from './data/topics';
import { AppSection, StudentProfile, TestAttemptRecord, GameScores } from './types';
import {
  DEFAULT_PROFILE,
  loadStudentProfile,
  loadThemePreference,
  saveStudentProfile,
  saveThemePreference,
} from './utils/storage';
import { EncyclopediaPage } from './components/EncyclopediaPage';
import { GamesPage } from './components/GamesPage';
import { GlossaryPage } from './components/GlossaryPage';
import { HomePage } from './components/HomePage';
import { InteractiveMapPage } from './components/InteractiveMapPage';
import { ProfilePage } from './components/ProfilePage';
import { TeacherPage } from './components/TeacherPage';
import { TestSystemPage } from './components/TestSystemPage';
import { TopicsPage } from './components/TopicsPage';

interface NavItem {
  id: AppSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Bosh sahifa', icon: Home },
  { id: 'topics', label: 'Mavzular (10 dars)', icon: BookOpen },
  { id: 'map', label: 'Interaktiv xarita', icon: MapIcon },
  { id: 'tests', label: 'Test tizimi', icon: CheckSquare },
  { id: 'games', label: 'Mini o‘yinlar', icon: Gamepad2 },
  { id: 'encyclopedia', label: 'Ensiklopediya', icon: Library },
  { id: 'glossary', label: 'Geografik lug‘at', icon: BookText },
  { id: 'profile', label: 'O‘quvchi profili', icon: User },
  { id: 'teacher', label: 'O‘qituvchi bo‘limi', icon: GraduationCap },
];

export default function App() {
  const [section, setSection] = useState<AppSection>('home');
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [mapTargetCountryIso, setMapTargetCountryIso] = useState<string | null>(null);
  const [mapTargetFeatureId, setMapTargetFeatureId] = useState<string | null>(null);
  const [encyclopediaTargetId, setEncyclopediaTargetId] = useState<string | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadThemePreference());
  const [profile, setProfile] = useState<StudentProfile>(() => loadStudentProfile());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  useEffect(() => {
    saveStudentProfile(profile);
  }, [profile]);

  const navigateTo = (next: AppSection) => {
    setSection(next);
    if (next !== 'topics') {
      setSelectedTopicId(null);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopic = (topicId: number) => {
    setSection('topics');
    setSelectedTopicId(topicId);
    setProfile((prev) => ({ ...prev, lastTopicId: topicId }));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTopicComplete = (topicId: number) => {
    setProfile((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      const nextCompleted = exists
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId];
      const pointDelta = exists ? -20 : 20;
      return {
        ...prev,
        completedTopics: nextCompleted,
        totalPoints: Math.max(0, prev.totalPoints + pointDelta),
      };
    });
  };

  const handleToggleBookmark = (topicId: number) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedTopics.includes(topicId);
      return {
        ...prev,
        bookmarkedTopics: exists
          ? prev.bookmarkedTopics.filter((id) => id !== topicId)
          : [...prev.bookmarkedTopics, topicId],
      };
    });
  };

  const handleMiniTestPassed = (topicId: number) => {
    setProfile((prev) => {
      const completedTopics = prev.completedTopics.includes(topicId)
        ? prev.completedTopics
        : [...prev.completedTopics, topicId];
      const miniTestsPassed = prev.miniTestsPassed.includes(topicId)
        ? prev.miniTestsPassed
        : [...prev.miniTestsPassed, topicId];
      const bonus = prev.miniTestsPassed.includes(topicId) ? 0 : 25;
      return {
        ...prev,
        completedTopics,
        miniTestsPassed,
        totalPoints: prev.totalPoints + bonus,
      };
    });
  };

  const handleSaveTestAttempt = (record: TestAttemptRecord) => {
    setProfile((prev) => ({
      ...prev,
      testHistory: [record, ...prev.testHistory],
      totalPoints: prev.totalPoints + record.correctCount * 5,
    }));
  };

  const handleUpdateGameScore = (key: keyof GameScores, score: number) => {
    setProfile((prev) => ({
      ...prev,
      gameScores: {
        ...prev.gameScores,
        [key]: Math.max(prev.gameScores[key], score),
      },
      totalPoints: prev.totalPoints + Math.round(score / 2),
    }));
  };

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (q.length < 2) return [];

    const topicMatches = TOPICS.filter(
      (t) => t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((t) => ({
        kind: 'Mavzu',
        title: `${t.id}. ${t.title}`,
        sub: t.subtitle,
        action: () => openTopic(t.id),
      }));

    const countryMatches = AFRICAN_COUNTRIES.filter(
      (c) => c.nameUz.toLowerCase().includes(q) || c.capitalUz.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((c) => ({
        kind: 'Davlat',
        title: c.nameUz,
        sub: `Poytaxti: ${c.capitalUz} · ${c.region}`,
        action: () => {
          setMapTargetFeatureId(null);
          setMapTargetCountryIso(c.isoNumeric);
          navigateTo('map');
        },
      }));

    const encMatches = ENCYCLOPEDIA_ITEMS.filter(
      (e) => e.title.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((e) => ({
        kind: 'Ensiklopediya',
        title: e.title,
        sub: e.category,
        action: () => {
          setEncyclopediaTargetId(e.id);
          navigateTo('encyclopedia');
        },
      }));

    const glossaryMatches = GLOSSARY_TERMS.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((g) => ({
        kind: 'Lug‘at',
        title: g.term,
        sub: g.definition,
        action: () => navigateTo('glossary'),
      }));

    return [...topicMatches, ...countryMatches, ...encMatches, ...glossaryMatches].slice(0, 9);
  }, [globalSearch]);

  const progressPct = Math.round((profile.completedTopics.length / TOPICS.length) * 100);

  return (
    <div className="min-h-screen flex bg-[#FAF9F6] dark:bg-[#0D1512] text-stone-900 dark:text-stone-100">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-white dark:bg-[#111D18] border-r border-stone-200 dark:border-emerald-950 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Brand */}
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-900 dark:bg-emerald-700 text-amber-200 flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-sm tracking-tight text-stone-900 dark:text-stone-100 leading-tight">
                AFRIKA
                <span className="block text-[11px] font-medium text-emerald-800 dark:text-emerald-400">
                  GEOGRAFIYA OLAMI
                </span>
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
              aria-label="Menyuni yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                      : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-emerald-950/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Progress + Theme Toggle */}
        <div className="p-4 border-t border-stone-200 dark:border-emerald-950 space-y-3">
          <div className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-700 dark:text-stone-300 truncate max-w-[140px]">
                {profile.name}
              </span>
              <span className="font-mono-nums font-bold text-emerald-800 dark:text-emerald-400">
                {progressPct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-800 dark:bg-emerald-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 font-mono-nums">
              {profile.completedTopics.length}/10 mavzu · {profile.totalPoints} ball
            </p>
          </div>

          <button
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            className="w-full px-3.5 py-2 rounded-xl border border-stone-200 dark:border-emerald-950 bg-white dark:bg-[#15221D] text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-emerald-950/60 flex items-center justify-between transition-colors"
          >
            <span>{theme === 'light' ? 'Tungi rejim (Dark)' : 'Kunduzgi rejim (Light)'}</span>
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP UTILITY BAR */}
        <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 dark:bg-[#0D1512]/90 backdrop-blur-md border-b border-stone-200 dark:border-emerald-950 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-200"
              aria-label="Menyuni ochish"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100 truncate">
              AFRIKA — GEOGRAFIYA OLAMI
            </span>
          </div>

          {/* Global Search */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Sayt bo‘ylab qidirish (davlat, mavzu, atama)..."
              className="w-full pl-10 pr-8 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
            />
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                aria-label="Qidiruvni tozalash"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-900 shadow-xl z-50 overflow-hidden">
                {searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setGlobalSearch('');
                      res.action();
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-stone-100 dark:hover:bg-emerald-950/60 border-b last:border-0 border-stone-100 dark:border-emerald-950/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                        {res.title}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-800 dark:text-emerald-400 shrink-0">
                        {res.kind}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">{res.sub}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => openTopic(profile.lastTopicId ?? 1)}
              className="px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Darsni davom ettirish
            </button>
          </div>
        </header>

        {/* PAGE BODY */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1360px] w-full mx-auto">
          {section === 'home' && (
            <HomePage profile={profile} onNavigate={navigateTo} onOpenTopic={openTopic} />
          )}

          {section === 'topics' && (
            <TopicsPage
              profile={profile}
              selectedTopicId={selectedTopicId}
              onSelectTopic={(id) => {
                setSelectedTopicId(id);
                if (id) setProfile((prev) => ({ ...prev, lastTopicId: id }));
              }}
              onToggleComplete={handleToggleTopicComplete}
              onToggleBookmark={handleToggleBookmark}
              onMiniTestPassed={handleMiniTestPassed}
            />
          )}

          {section === 'map' && (
            <InteractiveMapPage
              initialCountryIso={mapTargetCountryIso}
              initialFeatureId={mapTargetFeatureId}
            />
          )}

          {section === 'tests' && (
            <TestSystemPage studentName={profile.name} onSaveAttempt={handleSaveTestAttempt} />
          )}

          {section === 'games' && (
            <GamesPage
              gameScores={profile.gameScores}
              onUpdateGameScore={handleUpdateGameScore}
            />
          )}

          {section === 'encyclopedia' && (
            <EncyclopediaPage
              initialItemId={encyclopediaTargetId}
              onOpenOnMap={(_coords, featureId) => {
                setMapTargetCountryIso(null);
                setMapTargetFeatureId(featureId ?? null);
                navigateTo('map');
              }}
            />
          )}

          {section === 'glossary' && <GlossaryPage />}

          {section === 'profile' && (
            <ProfilePage
              profile={profile}
              onUpdateProfileInfo={(name, gradeClass, school) =>
                setProfile((prev) => ({ ...prev, name, gradeClass, school }))
              }
              onOpenTopic={openTopic}
              onResetProgress={() => setProfile(DEFAULT_PROFILE)}
            />
          )}

          {section === 'teacher' && <TeacherPage />}
        </main>

        <footer className="no-print border-t border-stone-200 dark:border-emerald-950 px-6 py-5 text-xs text-stone-500 dark:text-stone-400 flex flex-wrap items-center justify-between gap-3">
          <span>AFRIKA — GEOGRAFIYA OLAMI · 7-sinf O‘zbekiston maktablari uchun ta’lim platformasi</span>
          <span>Oflayn ishlovchi interaktiv geografiya tizimi</span>
        </footer>
      </div>
    </div>
  );
}
