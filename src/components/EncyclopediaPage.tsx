import React, { useMemo, useState } from 'react';
import { Compass, MapPin, Mountain, Palmtree, Sparkles, Waves, X } from 'lucide-react';
import { ENCYCLOPEDIA_ITEMS } from '../data/encyclopedia';
import { EncyclopediaItem } from '../types';

interface EncyclopediaPageProps {
  initialItemId?: string | null;
  onOpenOnMap: (coords?: [number, number], itemId?: string) => void;
}

const CATEGORIES: Array<'Hammasi' | EncyclopediaItem['category']> = [
  'Hammasi',
  'Cho‘llar',
  'Daryo va sharsharalar',
  'Ko‘llar',
  'Tog‘lar',
  'Orol va qo‘riqxonalar',
  'Hayvonot dunyosi',
];

const THEME_GRADIENT: Record<EncyclopediaItem['visualTheme'], string> = {
  sand: 'from-amber-700 via-amber-600 to-stone-700',
  water: 'from-sky-800 via-cyan-700 to-emerald-900',
  forest: 'from-emerald-900 via-green-800 to-teal-900',
  mountain: 'from-stone-800 via-slate-700 to-emerald-950',
  savanna: 'from-amber-800 via-emerald-900 to-stone-800',
};

const ThemeIcon: React.FC<{ theme: EncyclopediaItem['visualTheme']; className?: string }> = ({
  theme,
  className = 'w-10 h-10',
}) => {
  if (theme === 'water') return <Waves className={className} />;
  if (theme === 'mountain') return <Mountain className={className} />;
  if (theme === 'forest') return <Palmtree className={className} />;
  if (theme === 'sand') return <Compass className={className} />;
  return <Sparkles className={className} />;
};

export const EncyclopediaPage: React.FC<EncyclopediaPageProps> = ({ initialItemId, onOpenOnMap }) => {
  const [activeCategory, setActiveCategory] = useState<'Hammasi' | EncyclopediaItem['category']>('Hammasi');
  const [selectedItem, setSelectedItem] = useState<EncyclopediaItem | null>(() =>
    initialItemId ? ENCYCLOPEDIA_ITEMS.find((i) => i.id === initialItemId) ?? null : null
  );

  const items = useMemo(() => {
    if (activeCategory === 'Hammasi') return ENCYCLOPEDIA_ITEMS;
    return ENCYCLOPEDIA_ITEMS.filter((i) => i.category === activeCategory);
  }, [activeCategory]);

  const mapFeatureIdByEncyclopediaId: Record<string, string> = {
    'sahroi-kabir': 'desert-sahara',
    'nil-daryosi': 'river-nil',
    'kongo-daryosi': 'river-kongo',
    'viktoriya-koli': 'lake-viktoriya',
    kilimanjaro: 'mtn-kilimanjaro',
    'atlas-toghlari': 'mtn-atlas',
    'viktoriya-sharsharasi': 'river-zambezi',
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
          Afrikaning eng mashhur tabiiy mo‘jizalari va hayvonlari
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
          Afrika ensiklopediyasi
        </h1>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === cat
                ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                : 'bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-emerald-950/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Encyclopedia Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group cursor-pointer rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 overflow-hidden hover:border-emerald-700/60 dark:hover:border-emerald-600/60 transition-all flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative bg-stone-100 dark:bg-stone-900">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${THEME_GRADIENT[item.visualTheme]} flex flex-col items-center justify-center p-6 text-white/90`}
                >
                  <ThemeIcon theme={item.visualTheme} className="w-12 h-12 opacity-85 mb-2" />
                  <span className="font-display font-bold text-lg text-center">{item.title}</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
              <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white/95">
                {item.category}
              </p>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">{item.subtitle}</p>
                <p className="text-sm text-stone-700 dark:text-stone-300 mt-3 line-clamp-3 leading-relaxed">
                  {item.description[0]}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-emerald-950/70 flex items-center justify-between text-xs">
                <span className="font-mono-nums text-stone-500 dark:text-stone-400">
                  {item.specs[0].label}: <strong className="text-stone-800 dark:text-stone-200">{item.specs[0].value}</strong>
                </span>
                <span className="font-semibold text-emerald-800 dark:text-emerald-400">
                  Batafsil →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-stone-900 overflow-hidden">
              {selectedItem.image ? (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${THEME_GRADIENT[selectedItem.visualTheme]} flex flex-col items-center justify-center p-8 text-white`}
                >
                  <ThemeIcon theme={selectedItem.visualTheme} className="w-16 h-16 opacity-85 mb-3" />
                  <h2 className="text-3xl font-bold">{selectedItem.title}</h2>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
                aria-label="Yopish"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-xs font-medium text-white/80">
                  {selectedItem.category} · {selectedItem.subtitle}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold mt-1">{selectedItem.title}</h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Geographic Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedItem.specs.map((s) => (
                  <div
                    key={s.label}
                    className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#0D1512] border border-stone-200 dark:border-emerald-950"
                  >
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">{s.label}</p>
                    <p className="text-sm font-semibold font-mono-nums text-stone-900 dark:text-stone-100 mt-1">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {selectedItem.description.map((para, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#F4EFE6] dark:bg-[#1B2C25]">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-300">Qiziqarli fakt</p>
                <p className="text-sm text-stone-800 dark:text-stone-200 mt-1">{selectedItem.funFact}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => {
                    const featureId = mapFeatureIdByEncyclopediaId[selectedItem.id];
                    setSelectedItem(null);
                    onOpenOnMap(selectedItem.coords, featureId);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Xaritada ko‘rish
                </button>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 text-sm font-medium hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
