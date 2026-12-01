import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, MapPin, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Attraction, AttractionCategory, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionVisual } from './AttractionVisual';
import { AudioNarrationBar } from './AudioNarrationBar';

interface OmanInteractiveMapProps {
  attractions: Attraction[];
  language: Language;
  speechRate: number;
  initialSelectedId?: string | null;
  onOpenDetails: (attraction: Attraction) => void;
}

export const OmanInteractiveMap: React.FC<OmanInteractiveMapProps> = ({
  attractions,
  language,
  speechRate,
  initialSelectedId,
  onOpenDetails,
}) => {
  const t = TRANSLATIONS[language];
  const [filter, setFilter] = useState<'all' | AttractionCategory>('all');
  const [zoom, setZoom] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedId || attractions[0]?.id || null
  );

  const visibleAttractions = attractions.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const selectedAttraction =
    visibleAttractions.find((a) => a.id === selectedId) ||
    attractions.find((a) => a.id === selectedId) ||
    null;

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="space-y-5">
      {/* Header & Map Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18211D] hc:text-white">
            {t.map.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5952] hc:text-neutral-200">
            {t.map.subtitle}
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DC] border border-[#DED5C4] hc:bg-neutral-900 hc:border-white self-start">
          {(
            [
              { id: 'all', label: t.map.allPins },
              { id: 'nature', label: t.home.exploreNature },
              { id: 'heritage', label: t.home.exploreHeritage },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
                  : 'text-[#3F4D46] hover:bg-white/60 hc:text-white hc:hover:bg-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map + Inspector Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Map Canvas */}
        <div className="lg:col-span-7 relative rounded-3xl border border-[#DED5C4] bg-[#DCEAF0] overflow-hidden hc:bg-black hc:border-2 hc:border-white">
          {/* Zoom Controls */}
          <div
            className={`absolute top-3 ${
              language === 'ar' ? 'left-3' : 'right-3'
            } z-20 flex flex-col gap-1.5`}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(1))))}
              aria-label={t.map.zoomIn}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/95 border border-[#CFC4B0] text-[#18211D] flex items-center justify-center shadow-sm hover:bg-white hc:bg-black hc:text-white hc:border-2 hc:border-white"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))))}
              aria-label={t.map.zoomOut}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/95 border border-[#CFC4B0] text-[#18211D] flex items-center justify-center shadow-sm hover:bg-white hc:bg-black hc:text-white hc:border-2 hc:border-white"
            >
              <ZoomOut className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label={t.map.resetView}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/95 border border-[#CFC4B0] text-[#18211D] flex items-center justify-center shadow-sm hover:bg-white hc:bg-black hc:text-white hc:border-2 hc:border-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Zoomable SVG Map */}
          <div className="w-full overflow-auto max-h-[540px] flex items-center justify-center p-2 sm:p-4">
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
                transition: 'transform 220ms ease-out',
              }}
              className="w-full max-w-[480px]"
            >
              <svg
                viewBox="0 0 500 620"
                className="w-full h-auto select-none"
                role="img"
                aria-label={t.map.title}
              >
                {/* Sea backdrop */}
                <rect width="500" height="620" rx="20" className="fill-[#D6E8EE] hc:fill-[#071318]" />

                {/* Subtle compass rose */}
                <g transform="translate(65, 85)" opacity="0.55">
                  <circle cx="0" cy="0" r="24" fill="none" stroke="#0E5A72" strokeWidth="1.2" className="hc:stroke-[#00E5FF]" />
                  <path d="M0 -20 L5 0 L0 20 L-5 0 Z" className="fill-[#0E5A72] hc:fill-[#00E5FF]" />
                  <path d="M-20 0 L0 -5 L20 0 L0 5 Z" className="fill-[#B8862D] hc:fill-[#FFD600]" />
                </g>

                {/* Sea Labels */}
                <text x="415" y="135" textAnchor="middle" className="fill-[#0E5A72] hc:fill-[#00E5FF] text-[12px] font-semibold">
                  {t.map.seaOfOman}
                </text>
                <text x="395" y="470" textAnchor="middle" className="fill-[#0E5A72] hc:fill-[#00E5FF] text-[12px] font-semibold">
                  {t.map.arabianSea}
                </text>

                {/* Neighboring Arabian Peninsula landmass silhouette (muted) */}
                <path
                  d="M0 0 H290 L275 110 L235 160 L205 225 L165 360 L100 490 L80 620 H0 Z"
                  className="fill-[#EDE7D9] hc:fill-[#141414]"
                />

                {/* Sultanate of Oman Mainland Silhouette */}
                <path
                  d="M272 115 L292 128 L338 168 L385 196 L432 232 L462 258 L442 296 L402 330 L372 372 L348 424 L310 462 L252 496 L206 534 L166 558 L112 572 L106 520 L125 462 L152 390 L184 316 L210 245 L242 185 L260 142 Z"
                  className="fill-[#F8F3E8] stroke-[#14533C] hc:fill-[#1D2421] hc:stroke-[#FFD600]"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Musandam Peninsula Exclave (North) */}
                <path
                  d="M294 34 L316 42 L322 68 L302 82 L286 64 Z"
                  className="fill-[#F8F3E8] stroke-[#14533C] hc:fill-[#1D2421] hc:stroke-[#FFD600]"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Al Hajar Mountain Spine Visual Relief */}
                <path
                  d="M268 158 Q305 210 355 225 T420 244"
                  fill="none"
                  stroke="#C7B69B"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.45"
                />

                {/* Governorate Subtle Guide Labels */}
                <text x="304" y="25" textAnchor="middle" className="fill-[#5E6B64] hc:fill-neutral-300 text-[10px] font-semibold">
                  {t.governorates.musandam}
                </text>
                <text x="392" y="180" textAnchor="start" className="fill-[#5E6B64] hc:fill-neutral-300 text-[10px] font-semibold">
                  {t.governorates.muscat}
                </text>
                <text x="282" y="264" textAnchor="middle" className="fill-[#5E6B64] hc:fill-neutral-300 text-[10px] font-semibold">
                  {t.governorates.dakhiliyah}
                </text>
                <text x="152" y="592" textAnchor="middle" className="fill-[#5E6B64] hc:fill-neutral-300 text-[10px] font-semibold">
                  {t.governorates.dhofar}
                </text>

                {/* Destination Pins */}
                {visibleAttractions.map((item) => {
                  const isSelected = item.id === selectedAttraction?.id;
                  const isNature = item.category === 'nature';
                  return (
                    <g
                      key={item.id}
                      transform={`translate(${item.mapPos.x}, ${item.mapPos.y})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(item.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={item.name[language]}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(item.id);
                        }
                      }}
                    >
                      {/* Invisible 44px touch target radius */}
                      <circle r="22" fill="transparent" />

                      {/* Selected outer ring */}
                      {isSelected && (
                        <circle
                          r="17"
                          className="fill-[#B8862D]/25 stroke-[#B8862D] hc:fill-[#FFD600]/30 hc:stroke-[#FFD600]"
                          strokeWidth="2"
                        />
                      )}

                      {/* Pin body */}
                      <circle
                        r={isSelected ? '11' : '8.5'}
                        className={`transition-all duration-150 ${
                          isSelected
                            ? 'fill-[#B8862D] stroke-white hc:fill-[#FFD600] hc:stroke-black'
                            : isNature
                              ? 'fill-[#14533C] stroke-white hc:fill-[#00E5FF] hc:stroke-black'
                              : 'fill-[#0E5A72] stroke-white hc:fill-white hc:stroke-black'
                        }`}
                        strokeWidth="2.5"
                      />

                      {/* Label badge when selected */}
                      {isSelected && (
                        <g transform="translate(0, -24)">
                          <rect
                            x="-74"
                            y="-18"
                            width="148"
                            height="22"
                            rx="6"
                            className="fill-[#18211D] hc:fill-[#FFD600]"
                          />
                          <text
                            x="0"
                            y="-3.5"
                            textAnchor="middle"
                            className="fill-white hc:fill-black text-[10px] font-bold"
                          >
                            {item.name[language].slice(0, 24)}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Legend Strip */}
          <div className="px-4 py-3 bg-white/95 border-t border-[#DED5C4] flex flex-wrap items-center gap-4 text-xs font-semibold text-[#3F4D46] hc:bg-black hc:border-white hc:text-white">
            <span className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full bg-[#14533C] hc:bg-[#00E5FF]" aria-hidden="true" />
              {t.home.exploreNature}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full bg-[#0E5A72] hc:bg-white" aria-hidden="true" />
              {t.home.exploreHeritage}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full bg-[#B8862D] hc:bg-[#FFD600]" aria-hidden="true" />
              {language === 'ar' ? 'المعلم المحدد' : 'Selected Pin'}
            </span>
          </div>
        </div>

        {/* Selected Destination Preview Card (Inspector Panel / Mobile Bottom Sheet Style) */}
        <div className="lg:col-span-5">
          {selectedAttraction ? (
            <div className="rounded-3xl border border-[#DED5C4] bg-white overflow-hidden shadow-sm hc:bg-black hc:border-2 hc:border-[#FFD600]">
              <div className="relative aspect-[16/10] w-full">
                <AttractionVisual attraction={selectedAttraction} language={language} className="w-full h-full" />
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label={t.map.closePanel}
                  className={`absolute top-3 ${
                    language === 'ar' ? 'left-3' : 'right-3'
                  } min-h-[44px] min-w-[44px] rounded-xl bg-white/90 text-[#18211D] flex items-center justify-center hover:bg-white hc:bg-black hc:text-white hc:border-2 hc:border-white`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#14533C] hc:text-[#FFD600]">
                    {t.governorates[selectedAttraction.governorateId]} ·{' '}
                    {t.subCategories[selectedAttraction.subCategory]}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#18211D] hc:text-white">
                    {selectedAttraction.name[language]}
                  </h2>
                  <p className="text-sm text-[#4B5952] hc:text-neutral-200 leading-relaxed">
                    {selectedAttraction.shortSummary[language]}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#55635C] hc:text-[#00E5FF] tabular-nums">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{selectedAttraction.locationLabel[language]}</span>
                </div>

                <AudioNarrationBar
                  text={`${selectedAttraction.name[language]}. ${selectedAttraction.shortSummary[language]}`}
                  language={language}
                  speechRate={speechRate}
                  compact
                />

                <button
                  type="button"
                  onClick={() => onOpenDetails(selectedAttraction)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#14533C] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#0F3F2D] transition-colors hc:bg-[#FFD600] hc:text-black"
                >
                  <span>{t.map.viewDetails}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-[#DED5C4] bg-white p-8 text-center space-y-3 hc:bg-black hc:border-2 hc:border-white">
              <Compass className="h-10 w-10 mx-auto text-[#0E5A72] hc:text-[#FFD600]" aria-hidden="true" />
              <p className="text-base font-medium text-[#45534C] hc:text-white">
                {t.map.selectPrompt}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
