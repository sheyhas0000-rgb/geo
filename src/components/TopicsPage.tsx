import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { StudentProfile, Topic } from '../types';
import { TopicDiagram } from './TopicDiagram';

interface TopicsPageProps {
  profile: StudentProfile;
  selectedTopicId: number | null;
  onSelectTopic: (topicId: number | null) => void;
  onToggleComplete: (topicId: number) => void;
  onToggleBookmark: (topicId: number) => void;
  onMiniTestPassed: (topicId: number) => void;
}

type TopicFilter = 'all' | 'completed' | 'remaining' | 'bookmarked';

export const TopicsPage: React.FC<TopicsPageProps> = ({
  profile,
  selectedTopicId,
  onSelectTopic,
  onToggleComplete,
  onToggleBookmark,
  onMiniTestPassed,
}) => {
  const [filter, setFilter] = useState<TopicFilter>('all');
  const [miniAnswers, setMiniAnswers] = useState<Record<string, number>>({});
  const [miniSubmitted, setMiniSubmitted] = useState(false);

  const activeTopic: Topic | null = useMemo(
    () => (selectedTopicId ? TOPICS.find((t) => t.id === selectedTopicId) ?? null : null),
    [selectedTopicId]
  );

  const filteredTopics = useMemo(() => {
    return TOPICS.filter((t) => {
      const done = profile.completedTopics.includes(t.id);
      const saved = profile.bookmarkedTopics.includes(t.id);
      if (filter === 'completed') return done;
      if (filter === 'remaining') return !done;
      if (filter === 'bookmarked') return saved;
      return true;
    });
  }, [filter, profile.bookmarkedTopics, profile.completedTopics]);

  const handleOpenTopic = (id: number) => {
    setMiniAnswers({});
    setMiniSubmitted(false);
    onSelectTopic(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeTopic) {
    const isCompleted = profile.completedTopics.includes(activeTopic.id);
    const isBookmarked = profile.bookmarkedTopics.includes(activeTopic.id);
    const prevTopic = TOPICS.find((t) => t.id === activeTopic.id - 1) || null;
    const nextTopic = TOPICS.find((t) => t.id === activeTopic.id + 1) || null;

    const correctCount = activeTopic.miniTest.filter(
      (q) => miniAnswers[q.id] === q.correctIndex
    ).length;

    const handleCheckMiniTest = () => {
      setMiniSubmitted(true);
      if (correctCount >= 3) {
        onMiniTestPassed(activeTopic.id);
      }
    };

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onSelectTopic(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-300 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Barcha mavzularga qaytish
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onToggleBookmark(activeTopic.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300'
                  : 'bg-white dark:bg-[#15221D] border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {isBookmarked ? 'Saqlangan' : 'Saqlash'}
            </button>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" /> Chop etish
            </button>

            <button
              onClick={() => onToggleComplete(activeTopic.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-emerald-900 text-white hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'O‘rganildi' : 'O‘rganildi deb belgilash'}
            </button>
          </div>
        </div>

        {/* Topic Header */}
        <header className="space-y-3 border-b border-stone-200 dark:border-emerald-950 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span className="font-semibold text-emerald-800 dark:text-emerald-400">
              {String(activeTopic.id).padStart(2, '0')}-mavzu
            </span>
            <span aria-hidden="true">·</span>
            <span>7-sinf geografiya</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {activeTopic.readTimeMinutes} daqiqa o‘qish
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
            {activeTopic.title}
          </h1>
          <p className="text-base text-stone-600 dark:text-stone-300 max-w-2xl">
            {activeTopic.subtitle}
          </p>
        </header>

        {/* Hero Photo if present */}
        {activeTopic.image && (
          <figure className="rounded-xl overflow-hidden border border-stone-200 dark:border-emerald-950 bg-white dark:bg-[#15221D]">
            <div className="aspect-[16/9] max-h-[380px] w-full overflow-hidden">
              <img
                src={activeTopic.image}
                alt={activeTopic.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            {activeTopic.imageCaption && (
              <figcaption className="px-4 py-2.5 text-xs text-stone-600 dark:text-stone-400">
                {activeTopic.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Theory Sections */}
        <div className="space-y-8">
          {activeTopic.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[15px] sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {sec.keyPoints && (
                <ul className="mt-3 p-4 rounded-xl bg-[#F4EFE6] dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 space-y-1.5 text-sm text-stone-800 dark:text-stone-200">
                  {sec.keyPoints.map((kp) => (
                    <li key={kp} className="flex items-start gap-2">
                      <span className="text-emerald-800 dark:text-emerald-400 font-bold">•</span>
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Diagram / Structured Visual */}
        <TopicDiagram type={activeTopic.diagramType} />

        {/* Key Terms */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">Muhim atamalar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeTopic.terms.map((item) => (
              <div
                key={item.term}
                className="p-4 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950"
              >
                <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-400">{item.term}</h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interesting Facts & Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 space-y-3">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">Qiziqarli faktlar</h2>
            <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300">
              {activeTopic.facts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="font-mono-nums text-xs font-semibold text-amber-700 dark:text-amber-400 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-5 rounded-xl bg-[#EFE8DA] dark:bg-[#1B2C25] border border-stone-200 dark:border-emerald-900/60 space-y-3 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Eslab qolish uchun qisqa xulosa
              </h2>
              <p className="text-sm text-stone-800 dark:text-stone-200 mt-2 leading-relaxed">
                {activeTopic.summary}
              </p>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Darsni mustahkamlash uchun quyidagi mini-testni ishlang.
            </p>
          </section>
        </div>

        {/* Topic Mini-Test */}
        <section className="no-print rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">Mavzuga oid mini-test</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Bilimingizni tekshiring (4 ta savol)
              </p>
            </div>
            {miniSubmitted && (
              <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-400 font-mono-nums">
                Natija: {correctCount} / {activeTopic.miniTest.length}
              </span>
            )}
          </div>

          <div className="space-y-6">
            {activeTopic.miniTest.map((q, qIdx) => {
              const chosen = miniAnswers[q.id];
              return (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = chosen === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let btnStyle =
                        'bg-stone-50 dark:bg-[#0D1512] border-stone-200 dark:border-emerald-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-emerald-950/50';
                      if (miniSubmitted) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-medium';
                        } else if (isChosen && !isCorrect) {
                          btnStyle =
                            'bg-red-50 dark:bg-red-950/60 border-red-500 text-red-900 dark:text-red-200';
                        }
                      } else if (isChosen) {
                        btnStyle =
                          'bg-emerald-900 text-white border-emerald-900 dark:bg-emerald-700 dark:border-emerald-700';
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={miniSubmitted}
                          onClick={() => setMiniAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors ${btnStyle}`}
                        >
                          {String.fromCharCode(65 + oIdx)}) {opt}
                        </button>
                      );
                    })}
                  </div>
                  {miniSubmitted && (
                    <p className="text-xs text-stone-600 dark:text-stone-300 bg-stone-50 dark:bg-[#0D1512] p-3 rounded-lg">
                      <strong>Izoh:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!miniSubmitted ? (
              <button
                onClick={handleCheckMiniTest}
                disabled={Object.keys(miniAnswers).length < activeTopic.miniTest.length}
                className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium disabled:opacity-45 transition-colors"
              >
                Javoblarni tekshirish
              </button>
            ) : (
              <button
                onClick={() => {
                  setMiniAnswers({});
                  setMiniSubmitted(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-stone-200 dark:hover:bg-stone-700"
              >
                <RotateCcw className="w-4 h-4" /> Qayta yechish
              </button>
            )}
          </div>
        </section>

        {/* Prev / Next Topic Footer */}
        <div className="no-print flex items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-emerald-950">
          {prevTopic ? (
            <button
              onClick={() => handleOpenTopic(prevTopic.id)}
              className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-emerald-800 dark:hover:text-emerald-400 text-left"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>
                <span className="block text-[11px] text-stone-400">Oldingi mavzu</span>
                {prevTopic.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextTopic && (
            <button
              onClick={() => handleOpenTopic(nextTopic.id)}
              className="flex items-center gap-2 text-sm font-medium text-emerald-900 dark:text-emerald-400 hover:underline text-right"
            >
              <span>
                <span className="block text-[11px] text-stone-400">Keyingi mavzu</span>
                {nextTopic.title}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Topics Hub List
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
            7-sinf O‘zbekiston maktablari dasturi · {profile.completedTopics.length} / {TOPICS.length} o‘rganildi
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
            Geografiya darslari (10 ta mavzu)
          </h1>
        </div>

        {/* Filter Segmented Control */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950">
          {[
            { id: 'all', label: 'Hammasi' },
            { id: 'remaining', label: 'O‘rganilmagan' },
            { id: 'completed', label: 'O‘rganilgan' },
            { id: 'bookmarked', label: 'Saqlanganlar' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as TopicFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white dark:bg-emerald-800 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-10 text-center space-y-2">
          <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
            Tanlangan bo‘limda hozircha mavzular yo‘q
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Barcha darslarni ko‘rish uchun «Hammasi» filtrini tanlang.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTopics.map((topic) => {
            const done = profile.completedTopics.includes(topic.id);
            const saved = profile.bookmarkedTopics.includes(topic.id);
            return (
              <div
                key={topic.id}
                onClick={() => handleOpenTopic(topic.id)}
                className="group cursor-pointer rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 hover:border-emerald-700/60 dark:hover:border-emerald-600/60 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-mono-nums font-semibold text-emerald-800 dark:text-emerald-400">
                      {String(topic.id).padStart(2, '0')}. Mavzu · {topic.readTimeMinutes} daqiqa
                    </span>
                    <div className="flex items-center gap-2">
                      {done && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> O‘rganildi
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(topic.id);
                        }}
                        className="p-1 rounded-md hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 hover:text-amber-600"
                        title={saved ? 'Saqlanganlardan olish' : 'Saqlash'}
                        aria-label={saved ? 'Saqlanganlardan olish' : 'Saqlash'}
                      >
                        {saved ? (
                          <BookmarkCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                    {topic.title}
                  </h2>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {topic.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 dark:border-emerald-950/70 flex items-center justify-between text-xs">
                  <span className="text-stone-500 dark:text-stone-400">
                    {topic.terms.length} ta atama · {topic.miniTest.length} ta mini-savol
                  </span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-400 inline-flex items-center gap-1">
                    Darsni ochish <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
