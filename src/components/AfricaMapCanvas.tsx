import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, GeoPermissibleObjects } from 'd3-geo';
import * as topojson from 'topojson-client';
import worldAtlas from 'world-atlas/countries-50m.json';
import { AFRICAN_COUNTRIES, COUNTRY_BY_ISO } from '../data/countries';
import { CLIMATE_ZONES_MAP, MAP_FEATURES } from '../data/mapLayers';
import { AfricanCountry, MapGeographicFeature } from '../types';

export interface MapLayerVisibility {
  borders: boolean;
  countryNames: boolean;
  capitals: boolean;
  riversLakes: boolean;
  mountainsDeserts: boolean;
  climateZones: boolean;
}

interface AfricaMapCanvasProps {
  layers: MapLayerVisibility;
  selectedCountryIso?: string | null;
  selectedFeatureId?: string | null;
  highlightedCountryIsos?: Record<string, 'correct' | 'wrong' | 'target'>;
  highlightedFeatureId?: string | null;
  onSelectCountry?: (country: AfricanCountry) => void;
  onSelectFeature?: (feature: MapGeographicFeature) => void;
  zoom?: number;
  pan?: { x: number; y: number };
  onZoomChange?: (nextZoom: number) => void;
  onPanChange?: (nextPan: { x: number; y: number }) => void;
  interactive?: boolean;
  compact?: boolean;
}

const REGION_FILL_LIGHT: Record<string, string> = {
  'Shimoliy Afrika': '#EFE4CE',
  'G‘arbiy Afrika': '#DCEAD5',
  'Markaziy Afrika': '#CDE4D0',
  'Sharqiy Afrika': '#E4ECD2',
  'Janubiy Afrika': '#EBDCC5',
};

const REGION_FILL_DARK: Record<string, string> = {
  'Shimoliy Afrika': '#2D2A20',
  'G‘arbiy Afrika': '#1E2E24',
  'Markaziy Afrika': '#192C23',
  'Sharqiy Afrika': '#233023',
  'Janubiy Afrika': '#2B281E',
};

export const AfricaMapCanvas: React.FC<AfricaMapCanvasProps> = ({
  layers,
  selectedCountryIso,
  selectedFeatureId,
  highlightedCountryIsos,
  highlightedFeatureId,
  onSelectCountry,
  onSelectFeature,
  zoom = 1,
  pan = { x: 0, y: 0 },
  onZoomChange,
  onPanChange,
  interactive = true,
  compact = false,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredCountryIso, setHoveredCountryIso] = useState<string | null>(null);
  const [hoveredFeatureId, setHoveredFeatureId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
    moved: false,
  });

  const width = 720;
  const height = 660;

  // Build GeoJSON features for Africa once
  const { africaFeatures, westernSaharaFeature, projection, pathGenerator } = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topo = worldAtlas as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const geo = topojson.feature(topo, topo.objects.countries) as any;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const africanGeometries = geo.features.filter((f: any) => {
      const iso = String(f.id).padStart(3, '0');
      return Boolean(COUNTRY_BY_ISO[iso]);
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const wsFeature = geo.features.find((f: any) => String(f.id).padStart(3, '0') === '732') || null;

    const collection = {
      type: 'FeatureCollection',
      features: africanGeometries,
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const proj = geoNaturalEarth1().fitExtent([[40, 26], [width - 40, height - 26]], collection as any);
    const generator = geoPath().projection(proj);

    return {
      africaFeatures: africanGeometries,
      westernSaharaFeature: wsFeature,
      projection: proj,
      pathGenerator: generator,
    };
  }, []);

  const latitudeLines = useMemo(() => {
    const lines = [
      { lat: 23.43, label: 'Shimoliy tropik 23,5°', isEquator: false },
      { lat: 0, label: 'Ekvator 0°', isEquator: true },
      { lat: -23.43, label: 'Janubiy tropik 23,5°', isEquator: false },
    ];
    return lines.map((line) => {
      const pts: [number, number][] = [];
      for (let lon = -25; lon <= 60; lon += 5) {
        pts.push([lon, line.lat]);
      }
      const d = pathGenerator({
        type: 'LineString',
        coordinates: pts,
      } as GeoPermissibleObjects);
      const labelPos = projection([-20, line.lat]) || [40, 300];
      return { ...line, d: d || '', labelPos };
    });
  }, [pathGenerator, projection]);

  const meridianLine = useMemo(() => {
    const pts: [number, number][] = [];
    for (let lat = -36; lat <= 38; lat += 4) {
      pts.push([0, lat]);
    }
    const d = pathGenerator({
      type: 'LineString',
      coordinates: pts,
    } as GeoPermissibleObjects);
    const labelPos = projection([0, -34]) || [200, 600];
    return { d: d || '', labelPos };
  }, [pathGenerator, projection]);

  const climateRects = useMemo(() => {
    return CLIMATE_ZONES_MAP.map((band) => {
      const top = projection([15, band.latMax])?.[1] ?? 0;
      const bottom = projection([15, band.latMin])?.[1] ?? height;
      return {
        ...band,
        y: Math.min(top, bottom),
        height: Math.abs(bottom - top),
      };
    });
  }, [projection]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || !onPanChange) return;
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !onPanChange) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    onPanChange({
      x: Math.max(-280 * zoom, Math.min(280 * zoom, dragStartRef.current.panX + dx)),
      y: Math.max(-260 * zoom, Math.min(260 * zoom, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    if (!interactive || !onZoomChange) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.18 : -0.18;
    const next = Math.max(1, Math.min(4.2, Number((zoom + delta).toFixed(2))));
    onZoomChange(next);
  };

  const hoveredCountry = hoveredCountryIso ? COUNTRY_BY_ISO[hoveredCountryIso] : null;
  const hoveredFeature = hoveredFeatureId ? MAP_FEATURES.find((f) => f.id === hoveredFeatureId) : null;

  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const rivers = MAP_FEATURES.filter((f) => f.type === 'river');
  const lakes = MAP_FEATURES.filter((f) => f.type === 'lake');
  const mountains = MAP_FEATURES.filter((f) => f.type === 'mountain');
  const deserts = MAP_FEATURES.filter((f) => f.type === 'desert');

  const centerX = width / 2;
  const centerY = height / 2;

  return (
    <div className="relative w-full h-full select-none overflow-hidden rounded-xl bg-[#E8F4FA] dark:bg-[#0D1E26] border border-stone-200 dark:border-emerald-950/70">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className={`w-full h-full ${interactive && onPanChange ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        role="img"
        aria-label="Afrika qit’asi interaktiv xaritasi"
      >
        <defs>
          <clipPath id="africa-land-clip">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {africaFeatures.map((feature: any) => (
              <path key={`clip-${feature.id}`} d={pathGenerator(feature) || ''} />
            ))}
          </clipPath>
        </defs>

        <g
          transform={`translate(${centerX + pan.x}, ${centerY + pan.y}) scale(${zoom}) translate(${-centerX}, ${-centerY})`}
        >
          {/* Ocean labels */}
          {!compact && (
            <g className="pointer-events-none select-none fill-sky-700/55 dark:fill-sky-300/40 italic font-medium">
              <text x={86} y={420} fontSize={12 / Math.sqrt(zoom)} letterSpacing="2">
                ATLANTIKA
              </text>
              <text x={96} y={438} fontSize={12 / Math.sqrt(zoom)} letterSpacing="2">
                OKEANI
              </text>
              <text x={555} y={460} fontSize={12 / Math.sqrt(zoom)} letterSpacing="2">
                HIND
              </text>
              <text x={545} y={478} fontSize={12 / Math.sqrt(zoom)} letterSpacing="2">
                OKEANI
              </text>
              <text x={290} y={42} fontSize={10 / Math.sqrt(zoom)} letterSpacing="1.5">
                O‘RTA YER DENGIZI
              </text>
              <text
                x={480}
                y={165}
                fontSize={9 / Math.sqrt(zoom)}
                transform="rotate(55, 480, 165)"
                letterSpacing="1.5"
              >
                QIZIL DENGIZ
              </text>
            </g>
          )}

          {/* Reference Lines */}
          {!compact && (
            <g className="pointer-events-none">
              {latitudeLines.map((line) => (
                <g key={line.label}>
                  <path
                    d={line.d}
                    fill="none"
                    stroke={line.isEquator ? '#0284C7' : '#94A3B8'}
                    strokeWidth={(line.isEquator ? 1.2 : 0.8) / zoom}
                    strokeDasharray={line.isEquator ? '5 4' : '3 4'}
                    opacity={line.isEquator ? 0.65 : 0.45}
                  />
                  <text
                    x={line.labelPos[0]}
                    y={line.labelPos[1] - 4 / zoom}
                    fontSize={9 / Math.sqrt(zoom)}
                    className="fill-sky-800/75 dark:fill-sky-300/70 font-medium"
                  >
                    {line.label}
                  </text>
                </g>
              ))}
              <path
                d={meridianLine.d}
                fill="none"
                stroke="#94A3B8"
                strokeWidth={0.8 / zoom}
                strokeDasharray="3 4"
                opacity={0.45}
              />
            </g>
          )}

          {/* Western Sahara neutral territory */}
          {westernSaharaFeature && (
            <path
              d={pathGenerator(westernSaharaFeature) || ''}
              fill={isDark ? '#262925' : '#E7E2D5'}
              stroke={isDark ? '#3F473E' : '#C8C0AE'}
              strokeWidth={(layers.borders ? 0.8 : 0.2) / zoom}
            />
          )}

          {/* African Countries */}
          <g>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {africaFeatures.map((feature: any) => {
              const iso = String(feature.id).padStart(3, '0');
              const country = COUNTRY_BY_ISO[iso];
              if (!country) return null;

              const isSelected = selectedCountryIso === iso;
              const isHovered = hoveredCountryIso === iso;
              const gameState = highlightedCountryIsos?.[iso];

              let fill = isDark
                ? REGION_FILL_DARK[country.region] || '#1E2E24'
                : REGION_FILL_LIGHT[country.region] || '#E2EAD8';

              if (gameState === 'correct') fill = '#16A34A';
              else if (gameState === 'wrong') fill = '#DC2626';
              else if (gameState === 'target') fill = '#D97706';
              else if (isSelected) fill = isDark ? '#15803D' : '#14532D';
              else if (isHovered) fill = isDark ? '#2D4D3B' : '#B7D7B9';

              return (
                <path
                  key={iso}
                  d={pathGenerator(feature) || ''}
                  fill={fill}
                  stroke={
                    isSelected
                      ? '#F59E0B'
                      : layers.borders
                        ? isDark
                          ? '#445C4E'
                          : '#8C9B85'
                        : 'transparent'
                  }
                  strokeWidth={(isSelected ? 1.8 : layers.borders ? 0.75 : 0) / zoom}
                  className={onSelectCountry ? 'cursor-pointer transition-colors duration-150' : ''}
                  onMouseEnter={() => setHoveredCountryIso(iso)}
                  onMouseLeave={() => setHoveredCountryIso((prev) => (prev === iso ? null : prev))}
                  onClick={() => {
                    if (dragStartRef.current.moved) return;
                    onSelectCountry?.(country);
                  }}
                />
              );
            })}
          </g>

          {/* Climate Zones Overlay Clipped to Africa Landmass */}
          {layers.climateZones && (
            <g clipPath="url(#africa-land-clip)" className="pointer-events-none">
              {climateRects.map((band) => (
                <rect
                  key={band.id}
                  x={0}
                  y={band.y}
                  width={width}
                  height={band.height}
                  fill={band.color}
                />
              ))}
            </g>
          )}

          {/* Deserts Labels/Areas */}
          {layers.mountainsDeserts && (
            <g>
              {deserts.map((desert) => {
                const pt = projection(desert.coords);
                if (!pt) return null;
                const active = selectedFeatureId === desert.id || highlightedFeatureId === desert.id;
                return (
                  <g
                    key={desert.id}
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredFeatureId(desert.id)}
                    onMouseLeave={() => setHoveredFeatureId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragStartRef.current.moved) return;
                      onSelectFeature?.(desert);
                    }}
                  >
                    <ellipse
                      rx={(desert.id === 'desert-sahara' ? 76 : 26) / Math.pow(zoom, 0.25)}
                      ry={(desert.id === 'desert-sahara' ? 28 : 14) / Math.pow(zoom, 0.25)}
                      fill={active ? 'rgba(217, 119, 6, 0.35)' : 'rgba(217, 119, 6, 0.16)'}
                      stroke="#D97706"
                      strokeDasharray="3 2"
                      strokeWidth={1 / zoom}
                    />
                    <text
                      textAnchor="middle"
                      dy={3 / zoom}
                      fontSize={10 / Math.sqrt(zoom)}
                      className="fill-amber-900 dark:fill-amber-200 font-semibold tracking-wide pointer-events-none"
                    >
                      {desert.nameUz.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Rivers */}
          {layers.riversLakes && (
            <g>
              {rivers.map((river) => {
                if (!river.pathCoords) return null;
                const d = pathGenerator({
                  type: 'LineString',
                  coordinates: river.pathCoords,
                } as GeoPermissibleObjects);
                const pt = projection(river.coords);
                const active = selectedFeatureId === river.id || highlightedFeatureId === river.id;
                const isHovered = hoveredFeatureId === river.id;
                return (
                  <g
                    key={river.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredFeatureId(river.id)}
                    onMouseLeave={() => setHoveredFeatureId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragStartRef.current.moved) return;
                      onSelectFeature?.(river);
                    }}
                  >
                    {/* Invisible wider hit target */}
                    <path d={d || ''} fill="none" stroke="transparent" strokeWidth={12 / zoom} />
                    <path
                      d={d || ''}
                      fill="none"
                      stroke={active ? '#F59E0B' : isHovered ? '#0EA5E9' : '#0284C7'}
                      strokeWidth={(active || isHovered ? 3.5 : 2.2) / zoom}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {pt && !compact && (
                      <text
                        x={pt[0] + 6 / zoom}
                        y={pt[1]}
                        fontSize={9.5 / Math.sqrt(zoom)}
                        className="fill-sky-900 dark:fill-sky-200 font-semibold pointer-events-none"
                      >
                        {river.nameUz.replace(' daryosi', '')}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Lakes */}
              {lakes.map((lake) => {
                const pt = projection(lake.coords);
                if (!pt) return null;
                const active = selectedFeatureId === lake.id || highlightedFeatureId === lake.id;
                return (
                  <g
                    key={lake.id}
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredFeatureId(lake.id)}
                    onMouseLeave={() => setHoveredFeatureId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragStartRef.current.moved) return;
                      onSelectFeature?.(lake);
                    }}
                  >
                    <circle
                      r={(lake.id === 'lake-viktoriya' ? 7 : 5) / zoom}
                      fill={active ? '#F59E0B' : '#0EA5E9'}
                      stroke="#FFFFFF"
                      strokeWidth={1.2 / zoom}
                    />
                    {!compact && (
                      <text
                        x={8 / zoom}
                        y={3 / zoom}
                        fontSize={8.5 / Math.sqrt(zoom)}
                        className="fill-sky-950 dark:fill-sky-100 font-medium pointer-events-none"
                      >
                        {lake.nameUz.replace(' ko‘li', '')}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Mountains */}
          {layers.mountainsDeserts && (
            <g>
              {mountains.map((mtn) => {
                const pt = projection(mtn.coords);
                if (!pt) return null;
                const active = selectedFeatureId === mtn.id || highlightedFeatureId === mtn.id;
                const s = 7 / zoom;
                return (
                  <g
                    key={mtn.id}
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredFeatureId(mtn.id)}
                    onMouseLeave={() => setHoveredFeatureId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragStartRef.current.moved) return;
                      onSelectFeature?.(mtn);
                    }}
                  >
                    <polygon
                      points={`0,${-s} ${s},${s * 0.8} ${-s},${s * 0.8}`}
                      fill={active ? '#F59E0B' : '#78350F'}
                      stroke="#FFFFFF"
                      strokeWidth={1 / zoom}
                    />
                    {!compact && (
                      <text
                        y={-s - 3 / zoom}
                        textAnchor="middle"
                        fontSize={8.5 / Math.sqrt(zoom)}
                        className="fill-stone-900 dark:fill-stone-100 font-semibold pointer-events-none"
                      >
                        ▲ {mtn.nameUz.replace(' tog‘i', '').replace(' tog‘lari', '')}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Capitals */}
          {layers.capitals && (
            <g>
              {AFRICAN_COUNTRIES.map((c) => {
                // Only show dense island capitals when zoomed in or selected
                if (c.areaKm2 < 25000 && zoom < 1.5 && selectedCountryIso !== c.isoNumeric) return null;
                const pt = projection(c.coords);
                if (!pt) return null;
                const isSelected = selectedCountryIso === c.isoNumeric;
                return (
                  <g
                    key={`cap-${c.isoNumeric}`}
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragStartRef.current.moved) return;
                      onSelectCountry?.(c);
                    }}
                  >
                    <circle
                      r={(isSelected ? 3.8 : 2.3) / zoom}
                      fill={isSelected ? '#F59E0B' : '#14532D'}
                      stroke="#FFFFFF"
                      strokeWidth={0.9 / zoom}
                    />
                    {(zoom >= 1.35 || isSelected || c.areaKm2 > 750000) && (
                      <text
                        x={4 / zoom}
                        y={2.5 / zoom}
                        fontSize={8 / Math.sqrt(zoom)}
                        className="fill-stone-800 dark:fill-stone-200 font-medium pointer-events-none"
                      >
                        {c.capitalUz.split(' / ')[0]}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Country Names */}
          {layers.countryNames && (
            <g className="pointer-events-none">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {africaFeatures.map((feature: any) => {
                const iso = String(feature.id).padStart(3, '0');
                const country = COUNTRY_BY_ISO[iso];
                if (!country) return null;
                // Avoid label crowding when zoomed out
                if (country.areaKm2 < 180000 && zoom < 1.6 && selectedCountryIso !== iso) return null;
                if (country.areaKm2 < 35000 && zoom < 2.3 && selectedCountryIso !== iso) return null;
                const centroid = pathGenerator.centroid(feature);
                if (!centroid || Number.isNaN(centroid[0])) return null;
                const isSelected = selectedCountryIso === iso;
                return (
                  <text
                    key={`lbl-${iso}`}
                    x={centroid[0]}
                    y={centroid[1]}
                    textAnchor="middle"
                    fontSize={(isSelected ? 9.5 : 8) / Math.sqrt(zoom)}
                    className={`font-semibold ${
                      isSelected
                        ? 'fill-white'
                        : 'fill-stone-800/85 dark:fill-stone-100/85'
                    }`}
                  >
                    {country.nameUz}
                  </text>
                );
              })}
            </g>
          )}
        </g>
      </svg>

      {/* Hover Tooltip */}
      {(hoveredCountry || hoveredFeature) && !compact && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-lg bg-white/95 dark:bg-[#15221D]/95 backdrop-blur-sm border border-stone-200 dark:border-emerald-900/60 px-3 py-2 shadow-sm">
          {hoveredFeature ? (
            <div>
              <p className="text-xs font-semibold text-stone-900 dark:text-stone-100">{hoveredFeature.nameUz}</p>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">{hoveredFeature.subtitle}</p>
            </div>
          ) : hoveredCountry ? (
            <div>
              <p className="text-xs font-semibold text-stone-900 dark:text-stone-100">{hoveredCountry.nameUz}</p>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                Poytaxti: {hoveredCountry.capitalUz} · {hoveredCountry.region}
              </p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};
