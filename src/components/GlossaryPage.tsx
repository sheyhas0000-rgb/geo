import React, { useMemo, useState } from 'react';
import { BookText, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryTerm } from '../types';

const CATEGORIES: Array<'Hammasi' | GlossaryTerm['category']> = [
  'Hammasi',
  'Geografik o‘rin va relyef',
  'Iqlim va suvlar',
  'Tabiat va ekologiya',
  'Aholi va xo‘jalik',
];

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Hammasi' | GlossaryTerm['category']>('Hammasi');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'Hammasi' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term, 'uz'));
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
            {GLOSSARY_TERMS.length} ta asosiy geografik tushuncha
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
            Geografik atamalar lug‘ati
          </h1>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Atama izlash..."
            className="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              aria-label="Tozalash"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                : 'bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-emerald-950/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-10 text-center space-y-2">
          <BookText className="w-8 h-8 mx-auto text-stone-400" />
          <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
            Mos atama topilmadi
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-400">{item.term}</h2>
                <span className="text-[11px] text-stone-500 dark:text-stone-400">{item.category}</span>
              </div>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {item.definition}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
                <strong>Misol:</strong> {item.example}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
