import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { TEST_QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { TestAttemptRecord, TestDifficulty, TestQuestion } from '../types';

interface TestSystemPageProps {
  studentName: string;
  onSaveAttempt: (record: TestAttemptRecord) => void;
}

type DiffFilter = TestDifficulty | 'aralash';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getGradeFromPercent(pct: number): { grade: number; label: string } {
  if (pct >= 86) return { grade: 5, label: '5 (A’lo)' };
  if (pct >= 71) return { grade: 4, label: '4 (Yaxshi)' };
  if (pct >= 55) return { grade: 3, label: '3 (Qoniqarli)' };
  return { grade: 2, label: '2 (Qayta tayyorlanish kerak)' };
}

export const TestSystemPage: React.FC<TestSystemPageProps> = ({ studentName, onSaveAttempt }) => {
  const [difficulty, setDifficulty] = useState<DiffFilter>('aralash');
  const [questionLimit, setQuestionLimit] = useState<number>(20);
  const [topicFilter, setTopicFilter] = useState<number | 'all'>('all');

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [activeQuestions, setActiveQuestions] = useState<TestQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const availablePool = useMemo(() => {
    return TEST_QUESTIONS.filter((q) => {
      if (difficulty !== 'aralash' && q.difficulty !== difficulty) return false;
      if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
      return true;
    });
  }, [difficulty, topicFilter]);

  const startTest = () => {
    const pool = shuffleArray(availablePool);
    const chosen = pool.slice(0, Math.min(questionLimit, pool.length));
    if (chosen.length === 0) return;
    setActiveQuestions(chosen);
    setAnswers({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setPhase('running');
  };

  const finishTest = () => {
    const total = activeQuestions.length;
    const correct = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const { grade } = getGradeFromPercent(pct);

    onSaveAttempt({
      id: `test-${Date.now()}`,
      dateIso: new Date().toISOString(),
      difficulty,
      totalQuestions: total,
      correctCount: correct,
      percentage: pct,
      grade,
      durationSec: elapsedSec,
    });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'running' && activeQuestions[currentIdx]) {
    const currentQ = activeQuestions[currentIdx];
    const selectedOption = answers[currentQ.id];
    const isAnswered = selectedOption !== undefined;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono-nums font-bold text-emerald-900 dark:text-emerald-400">
              {currentIdx + 1} / {activeQuestions.length}
            </span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-600 dark:text-stone-300">
              {currentQ.difficulty === 'oson'
                ? 'Oson daraja'
                : currentQ.difficulty === 'orta'
                  ? 'O‘rta daraja'
                  : 'Qiyin daraja'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-mono-nums text-stone-600 dark:text-stone-300">
              <Clock className="w-4 h-4" /> {formatTime(elapsedSec)}
            </span>
            <button
              onClick={finishTest}
              className="px-4 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-xs font-semibold transition-colors"
            >
              Testni yakunlash
            </button>
          </div>
        </div>

        {/* Question Card */}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
              Mavzu: {currentQ.topicTitle}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
              {currentQ.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let cls =
                'bg-stone-50 dark:bg-[#0D1512] border-stone-200 dark:border-emerald-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-emerald-950/60';
              if (isAnswered) {
                if (isCorrect) {
                  cls =
                    'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (isSelected) {
                  cls =
                    'bg-red-50 dark:bg-red-950/70 border-red-500 text-red-900 dark:text-red-200';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 ${cls}`}
                >
                  <span>
                    <strong className="mr-2">{String.fromCharCode(65 + idx)})</strong> {opt}
                  </span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation */}
          {isAnswered && (
            <div className="p-4 rounded-xl bg-[#F4EFE6] dark:bg-[#1B2C25] border border-stone-200 dark:border-emerald-900/60 space-y-1">
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                {selectedOption === currentQ.correctIndex ? 'To‘g‘ri javob!' : 'Noto‘g‘ri javob'} · Tushuntirish:
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 text-sm font-medium disabled:opacity-40"
            >
              ← Oldingi
            </button>

            <span className="text-xs text-stone-500 dark:text-stone-400 font-mono-nums">
              Javob berildi: {answeredCount}/{activeQuestions.length}
            </span>

            {currentIdx < activeQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-sm font-medium"
              >
                Keyingi →
              </button>
            ) : (
              <button
                onClick={finishTest}
                className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
              >
                Natijani ko‘rish
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-4">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2.5">
            Savollar xaritasi
          </p>
          <div className="flex flex-wrap gap-1.5">
            {activeQuestions.map((q, idx) => {
              const ans = answers[q.id];
              const isCur = idx === currentIdx;
              let color = 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300';
              if (ans !== undefined) {
                color =
                  ans === q.correctIndex
                    ? 'bg-emerald-700 text-white'
                    : 'bg-red-600 text-white';
              }
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-mono-nums font-semibold transition-all ${color} ${
                    isCur ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-[#15221D]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const total = activeQuestions.length;
    const correct = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const wrong = total - correct;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const gradeObj = getGradeFromPercent(pct);

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Printable Certificate / Report Card */}
        <div className="print-card rounded-2xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-emerald-950 pb-5">
            <div>
              <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                AFRIKA — GEOGRAFIYA OLAMI · Test natijasi hisoboti
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
                {studentName}
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                Sana: {new Date().toLocaleDateString('uz-UZ')} · Sarflangan vaqt: {formatTime(elapsedSec)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-10 h-10 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-xs text-stone-500 dark:text-stone-400">Yakuniy baho</p>
                <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">
                  {gradeObj.label}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950">
              <p className="text-xs text-stone-500 dark:text-stone-400">Jami savollar</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-1">
                {total}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
              <p className="text-xs text-emerald-800 dark:text-emerald-300">To‘g‘ri javoblar</p>
              <p className="text-2xl font-bold font-mono-nums text-emerald-800 dark:text-emerald-300 mt-1">
                {correct}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900">
              <p className="text-xs text-red-800 dark:text-red-300">Noto‘g‘ri / javobsiz</p>
              <p className="text-2xl font-bold font-mono-nums text-red-700 dark:text-red-300 mt-1">
                {wrong}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F4EFE6] dark:bg-[#1B2C25] border border-stone-200 dark:border-emerald-900">
              <p className="text-xs text-stone-600 dark:text-stone-300">Natija foizi</p>
              <p className="text-2xl font-bold font-mono-nums text-stone-900 dark:text-stone-100 mt-1">
                {pct}%
              </p>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" /> Natijani PDF / Chop etish
            </button>
            <button
              onClick={startTest}
              className="px-5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-stone-200 dark:hover:bg-stone-700"
            >
              <RotateCcw className="w-4 h-4" /> Qayta test ishlash
            </button>
            <button
              onClick={() => setPhase('setup')}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-600 dark:text-stone-300 hover:underline"
            >
              Sozlamalarni o‘zgartirish
            </button>
          </div>
        </div>

        {/* Review All Questions */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Savollar tahlili
          </h2>
          {activeQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const ok = ans === q.correctIndex;
            return (
              <div
                key={q.id}
                className="print-card rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {idx + 1}. {q.question}
                  </p>
                  <span
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                      ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {ok ? 'To‘g‘ri' : 'Xato'}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  <strong>To‘g‘ri javob:</strong> {q.options[q.correctIndex]}
                  {!ok && ans !== undefined && (
                    <span className="ml-3 text-red-600 dark:text-red-400">
                      (Siz tanlagan: {q.options[ans]})
                    </span>
                  )}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Setup View
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
          {TEST_QUESTIONS.length} ta saralangan savol · Oson, O‘rta va Qiyin darajalar
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
          Bilimni tekshirish — Test tizimi
        </h1>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 sm:p-8 space-y-6">
        {/* Difficulty */}
        <div className="space-y-2.5">
          <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
            1. Qiyinlik darajasini tanlang
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'aralash', title: 'Aralash (barchasi)', count: 60 },
              { id: 'oson', title: 'Oson daraja', count: 20 },
              { id: 'orta', title: 'O‘rta daraja', count: 20 },
              { id: 'qiyin', title: 'Qiyin daraja', count: 20 },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setDifficulty(item.id as DiffFilter)}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  difficulty === item.id
                    ? 'bg-emerald-900 text-white border-emerald-900 dark:bg-emerald-700 dark:border-emerald-700'
                    : 'bg-[#FAF9F6] dark:bg-[#0D1512] border-stone-200 dark:border-emerald-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-emerald-950/60'
                }`}
              >
                <p className="text-sm font-semibold">{item.title}</p>
                <p
                  className={`text-xs mt-0.5 font-mono-nums ${
                    difficulty === item.id ? 'text-white/80' : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {item.count} ta savol
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Topic Filter */}
        <div className="space-y-2.5">
          <label
            htmlFor="topic-select"
            className="block text-sm font-semibold text-stone-900 dark:text-stone-100"
          >
            2. Mavzu bo‘yicha saralash
          </label>
          <select
            id="topic-select"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="w-full sm:w-96 px-4 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
          >
            <option value="all">Barcha 10 ta mavzu bo‘yicha</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id}. {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* Question Count */}
        <div className="space-y-2.5">
          <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
            3. Savollar soni
          </label>
          <div className="flex flex-wrap gap-2.5">
            {[10, 20, 30, 60].map((num) => (
              <button
                key={num}
                onClick={() => setQuestionLimit(num)}
                className={`px-4 py-2 rounded-xl text-sm font-mono-nums font-semibold border transition-colors ${
                  questionLimit === num
                    ? 'bg-emerald-900 text-white border-emerald-900 dark:bg-emerald-700 dark:border-emerald-700'
                    : 'bg-[#FAF9F6] dark:bg-[#0D1512] border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300'
                }`}
              >
                {num} ta savol
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-stone-200 dark:border-emerald-950 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Tanlangan filtrda mavjud savollar:{' '}
            <strong className="font-mono-nums text-stone-900 dark:text-stone-100">
              {Math.min(questionLimit, availablePool.length)} ta
            </strong>
          </p>
          <button
            onClick={startTest}
            disabled={availablePool.length === 0}
            className="px-6 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-semibold transition-colors disabled:opacity-40"
          >
            Testni boshlash
          </button>
        </div>
      </div>
    </div>
  );
};
