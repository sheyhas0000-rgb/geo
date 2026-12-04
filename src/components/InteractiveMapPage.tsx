import React, { useMemo, useState } from 'react';
import {
  Compass,
  Layers,
  MapPin,
  Minus,
  Mountain,
  Plus,
  RotateCcw,
  Search,
  ThermometerSun,
  Waves,
  X,
} from 'lucide-react';
import { AFRICAN_COUNTRIES } from '../data/countries';
import { CLIMATE_ZONES_MAP, MAP_FEATURES } from '../data/mapLayers';
import { AfricanCountry, MapGeographicFeature } from '../types';
import { AfricaMapCanvas, MapLayerVisibility } from './AfricaMapCanvas';

interface InteractiveMapPageProps {
  initialCountryIso?: string | null;
  initialFeatureId?: string | null;
}

export const InteractiveMapPage: React.FC<InteractiveMapPageProps> = ({
  initialCountryIso,
  initialFeatureId,
}) => {
  const [layers, setLayers] = useState<MapLayerVisibility>({
    borders: true,
    countryNames: true,
    capitals: true,
    riversLakes: true,
    mountainsDeserts: true,
    climateZones: false,
  });

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedCountry, setSelectedCountry] = useState<AfricanCountry | null>(() =>
    initialCountryIso ? AFRICAN_COUNTRIES.find((c) => c.isoNumeric === initialCountryIso) ?? null : AFRICAN_COUNTRIES[15] // Misr default spotlight
  );
  const [selectedFeature, setSelectedFeature] = useState<MapGeographicFeature | null>(() =>
    initialFeatureId ? MAP_FEATURES.find((f) => f.id === initialFeatureId) ?? null : null
  );

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return AFRICAN_COUNTRIES.filter(
      (c) =>
        c.nameUz.toLowerCase().includes(q) ||
        c.capitalUz.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q)
    ).slice(0, 7);
  }, [searchQuery]);

  const toggleLayer = (key: keyof MapLayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectCountry = (country: AfricanCountry) => {
    setSelectedFeature(null);
    setSelectedCountry(country);
    setSearchQuery('');
  };

  const handleSelectFeature = (feature: MapGeographicFeature) => {
    setSelectedCountry(null);
    setSelectedFeature(feature);
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
            54 ta davlat · Tabiiy obyektlar · Iqlim qatlamlari
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 mt-1">
            Interaktiv Afrika xaritasi
          </h1>
        </div>

        {/* Country Search inside Map */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Davlat yoki poytaxt qidirish..."
            className="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              aria-label="Qidiruvni tozalash"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {filteredCountries.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-900/70 shadow-lg z-30 overflow-hidden">
              {filteredCountries.map((c) => (
                <button
                  key={c.isoNumeric}
                  onClick={() => handleSelectCountry(c)}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-stone-100 dark:hover:bg-emerald-950/60 flex items-center justify-between transition-colors"
                >
                  <span className="font-medium text-stone-900 dark:text-stone-100">{c.nameUz}</span>
                  <span className="text-xs text-stone-500 dark:text-stone-400">{c.capitalUz}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Layer Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400 flex items-center gap-1.5 mr-1">
            <Layers className="w-3.5 h-3.5" /> Qatlamlar:
          </span>
          <button
            onClick={() => toggleLayer('borders')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              layers.borders
                ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            Chegaralar
          </button>
          <button
            onClick={() => toggleLayer('countryNames')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              layers.countryNames
                ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            Davlat nomlari
          </button>
          <button
            onClick={() => toggleLayer('capitals')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              layers.capitals
                ? 'bg-emerald-900 text-white dark:bg-emerald-700'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" /> Poytaxtlar
          </button>
          <button
            onClick={() => toggleLayer('riversLakes')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              layers.riversLakes
                ? 'bg-sky-700 text-white dark:bg-sky-600'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <Waves className="w-3.5 h-3.5" /> Daryo va ko‘llar
          </button>
          <button
            onClick={() => toggleLayer('mountainsDeserts')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              layers.mountainsDeserts
                ? 'bg-amber-700 text-white dark:bg-amber-600'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <Mountain className="w-3.5 h-3.5" /> Tog‘lar va cho‘llar
          </button>
          <button
            onClick={() => toggleLayer('climateZones')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              layers.climateZones
                ? 'bg-emerald-700 text-white'
                : 'bg-stone-100 dark:bg-stone-800/70 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <ThermometerSun className="w-3.5 h-3.5" /> Iqlim va tabiat zonalari
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
            disabled={zoom <= 1}
            className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 disabled:opacity-40"
            title="Kichraytirish"
            aria-label="Kichraytirish"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono-nums w-12 text-center text-stone-600 dark:text-stone-300">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(4.2, Number((z + 0.35).toFixed(2))))}
            disabled={zoom >= 4.2}
            className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 disabled:opacity-40"
            title="Kattalashtirish"
            aria-label="Kattalashtirish"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetView}
            className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700"
            title="Xaritani tiklash"
            aria-label="Xaritani tiklash"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Workspace: Map Stage + Info Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Map Stage */}
        <div className="xl:col-span-8 h-[520px] sm:h-[620px] relative">
          <AfricaMapCanvas
            layers={layers}
            selectedCountryIso={selectedCountry?.isoNumeric}
            selectedFeatureId={selectedFeature?.id}
            onSelectCountry={handleSelectCountry}
            onSelectFeature={handleSelectFeature}
            zoom={zoom}
            pan={pan}
            onZoomChange={setZoom}
            onPanChange={setPan}
          />
          <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
            Maslahat: Xaritani sichqoncha g‘ildiragi bilan kattalashtiring, sudrab suring va istalgan davlat yoki tabiiy obyekt ustiga bosing.
          </p>
        </div>

        {/* Right Detail Panel */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          {selectedFeature ? (
            <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  Tabiiy geografik obyekt · {selectedFeature.subtitle}
                </p>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
                  {selectedFeature.nameUz}
                </h2>
              </div>

              <div className="divide-y divide-stone-100 dark:divide-emerald-950/80 border-y border-stone-100 dark:border-emerald-950/80">
                {selectedFeature.metrics.map((m) => (
                  <div key={m.label} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <span className="text-stone-500 dark:text-stone-400">{m.label}</span>
                    <span className="font-semibold font-mono-nums text-stone-900 dark:text-stone-100 text-right">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {selectedFeature.description}
              </p>
            </div>
          ) : selectedCountry ? (
            <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                  {selectedCountry.region} · {selectedCountry.nameEn}
                </p>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
                  {selectedCountry.nameUz}
                </h2>
              </div>

              <div className="divide-y divide-stone-100 dark:divide-emerald-950/80 border-y border-stone-100 dark:border-emerald-950/80">
                <div className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-stone-500 dark:text-stone-400">Poytaxti</span>
                  <span className="font-semibold text-stone-900 dark:text-stone-100">{selectedCountry.capitalUz}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-stone-500 dark:text-stone-400">Maydoni</span>
                  <span className="font-semibold font-mono-nums text-stone-900 dark:text-stone-100">
                    {selectedCountry.areaKm2.toLocaleString('uz-UZ')} km²
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-stone-500 dark:text-stone-400">Aholisi</span>
                  <span className="font-semibold font-mono-nums text-stone-900 dark:text-stone-100">
                    {selectedCountry.populationMln} mln kishi
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-sm">
                  <span className="text-stone-500 dark:text-stone-400">Hudud</span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">{selectedCountry.region}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                    Geografik joylashuvi
                  </h3>
                  <p className="text-sm text-stone-700 dark:text-stone-300 mt-1 leading-relaxed">
                    {selectedCountry.locationDesc}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F4EFE6] dark:bg-[#1B2C25]">
                  <h3 className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                    Qiziqarli ma’lumot
                  </h3>
                  <p className="text-sm text-stone-800 dark:text-stone-200 mt-1 leading-relaxed">
                    {selectedCountry.funFact}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-6 text-center space-y-2">
              <Compass className="w-8 h-8 mx-auto text-emerald-800 dark:text-emerald-400" />
              <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                Xaritadan obyekt tanlang
              </h2>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Davlat, daryo, ko‘l, tog‘ yoki cho‘l ustiga bossangiz, batafsil ma’lumotlar shu yerda ochiladi.
              </p>
            </div>
          )}

          {/* Climate Legend if Climate Layer Active */}
          {layers.climateZones && (
            <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Iqlim va tabiat zonalari afsonasi
              </h3>
              <div className="space-y-2">
                {CLIMATE_ZONES_MAP.slice(0, 4).map((band) => (
                  <div key={band.id} className="flex items-start gap-2.5 text-xs">
                    <span
                      className="w-3.5 h-3.5 rounded shrink-0 mt-0.5 border border-black/10"
                      style={{ backgroundColor: band.color }}
                    />
                    <div>
                      <span className="font-semibold text-stone-800 dark:text-stone-200">
                        {band.nameUz.replace('Shimoliy ', '')}:{' '}
                      </span>
                      <span className="text-stone-600 dark:text-stone-400">{band.summary}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Jump Buttons to Famous Landmarks */}
          <div className="rounded-xl bg-white dark:bg-[#15221D] border border-stone-200 dark:border-emerald-950 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Mashhur geografik obyektlar
            </h3>
            <div className="flex flex-wrap gap-2">
              {MAP_FEATURES.slice(0, 10).map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    if (f.type === 'river' || f.type === 'lake') {
                      setLayers((prev) => ({ ...prev, riversLakes: true }));
                    } else {
                      setLayers((prev) => ({ ...prev, mountainsDeserts: true }));
                    }
                    handleSelectFeature(f);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    selectedFeature?.id === f.id
                      ? 'bg-emerald-900 text-white border-emerald-900 dark:bg-emerald-700 dark:border-emerald-700'
                      : 'bg-stone-50 dark:bg-stone-900/50 border-stone-200 dark:border-emerald-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {f.nameUz}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
