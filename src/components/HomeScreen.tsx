import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Contrast,
  Landmark,
  Minus,
  Mountain,
  Plus,
} from 'lucide-react';
import { AccessibilitySettings, Attraction, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionCard } from './AttractionCard';
import { AudioNarrationBar } from './AudioNarrationBar';

interface HomeScreenProps {
  language: Language;
  attractions: Attraction[];
  favoriteIds: string[];
  settings: AccessibilitySettings;
  onToggleFavorite: (id: string) => void;
  onSelectAttraction: (attraction: Attraction) => void;
  onNavigateNature: () => void;
  onNavigateHeritage: () => void;
  onNavigateExplore: () => void;
  onAdjustFontScale: (delta: number) => void;
  onToggleHighContrast: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  language,
  attractions,
  favoriteIds,
  settings,
  onToggleFavorite,
  onSelectAttraction,
  onNavigateNature,
  onNavigateHeritage,
  onNavigateExplore,
  onAdjustFontScale,
  onToggleHighContrast,
}) => {
  const t = TRANSLATIONS[language];
  const featured = attractions.filter((a) => a.featured).slice(0, 6);
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-10">
      {/* Hero Introduction Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-3xl border border-[#DED5C4] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 hc:bg-black hc:border-2 hc:border-white">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#B8862D] hc:text-[#FFD600]">
              {t.home.eyebrow}
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold text-[#18211D] hc:text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.home.heroTitle}
            </h1>
            <p className="text-base text-[#45534C] hc:text-neutral-200 leading-relaxed max-w-2xl">
              {t.home.heroLead}
            </p>
          </div>

          {/* Audio Intro Bar right inside the Hero for zero-latency accessibility */}
          <AudioNarrationBar
            text={`${t.appName}. ${t.home.heroTitle}. ${t.home.heroLead}`}
            language={language}
            speechRate={settings.speechRate}
            label={t.home.listenIntro}
            compact
          />
        </div>

        {/* Hero Feature Photograph */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden min-h-[240px] lg:min-h-full border border-[#DED5C4] hc:border-2 hc:border-white">
          <img
            src="/src/assets/images/oman_wadi_shab_1796012839480.jpg"
            alt={t.home.heroTitle}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 inset-x-5 flex items-end justify-between text-white">
            <div>
              <p className="text-xs text-[#E7D3A3] font-semibold">
                {t.governorates.sharqiyah_south}
              </p>
              <p className="font-display text-xl font-bold">
                {language === 'ar' ? 'وادي شاب' : 'Wadi Shab'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const wadi = attractions.find((a) => a.id === 'wadi-shab');
                if (wadi) onSelectAttraction(wadi);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white/95 text-[#18211D] text-xs font-bold hover:bg-white transition-colors hc:bg-[#FFD600] hc:text-black"
            >
              {t.map.viewDetails}
            </button>
          </div>
        </div>
      </section>

      {/* Quick Accessibility Strip for Elders & All Users */}
      <section
        aria-label={t.home.accessibilityStripTitle}
        className="rounded-2xl border border-[#DED5C4] bg-[#F2ECE1]/80 p-4 flex flex-wrap items-center justify-between gap-4 hc:bg-neutral-950 hc:border-2 hc:border-[#FFD600]"
      >
        <p className="text-sm font-bold text-[#18211D] hc:text-[#FFD600]">
          {t.home.accessibilityStripTitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Font Scale Quick Controls */}
          <div className="flex items-center gap-1.5 bg-white rounded-xl p-1 border border-[#DED5C4] hc:bg-black hc:border-white">
            <button
              type="button"
              onClick={() => onAdjustFontScale(-0.15)}
              aria-label={t.settings.decreaseFont}
              className="min-h-[44px] min-w-[44px] rounded-lg flex items-center justify-center text-[#18211D] hover:bg-[#F2ECE1] hc:text-white hc:hover:bg-neutral-800"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-bold text-[#18211D] hc:text-white tabular-nums whitespace-nowrap">
              {t.home.fontScaleLabel}: {Math.round(settings.fontScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => onAdjustFontScale(0.15)}
              aria-label={t.settings.increaseFont}
              className="min-h-[44px] min-w-[44px] rounded-lg flex items-center justify-center text-[#18211D] hover:bg-[#F2ECE1] hc:text-white hc:hover:bg-neutral-800"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* High Contrast Quick Toggle */}
          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={settings.highContrast}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-colors whitespace-nowrap shrink-0 ${
              settings.highContrast
                ? 'bg-[#FFD600] text-black border-[#FFD600]'
                : 'bg-white text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC]'
            }`}
          >
            <Contrast className="h-4 w-4" aria-hidden="true" />
            <span>{t.home.highContrastLabel}</span>
          </button>
        </div>
      </section>

      {/* Main Category Gateways: Natural vs Cultural & Historical */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <button
          type="button"
          onClick={onNavigateNature}
          className="group text-start rounded-3xl border border-[#D4DFD8] bg-gradient-to-br from-[#14533C] to-[#0E3F2D] p-6 sm:p-7 text-white flex items-center justify-between gap-4 hover:shadow-md transition-all hc:from-black hc:to-black hc:border-2 hc:border-[#00E5FF]"
        >
          <div className="space-y-2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 hc:bg-[#00E5FF] hc:text-black">
              <Mountain className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-bold hc:text-[#00E5FF]">
              {t.home.exploreNature}
            </h2>
            <p className="text-sm text-white/85 hc:text-white">{t.home.exploreNatureSub}</p>
          </div>
          <ArrowIcon className="h-6 w-6 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNavigateHeritage}
          className="group text-start rounded-3xl border border-[#C6D9DF] bg-gradient-to-br from-[#0E5A72] to-[#094052] p-6 sm:p-7 text-white flex items-center justify-between gap-4 hover:shadow-md transition-all hc:from-black hc:to-black hc:border-2 hc:border-[#FFD600]"
        >
          <div className="space-y-2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 hc:bg-[#FFD600] hc:text-black">
              <Landmark className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-bold hc:text-[#FFD600]">
              {t.home.exploreHeritage}
            </h2>
            <p className="text-sm text-white/85 hc:text-white">{t.home.exploreHeritageSub}</p>
          </div>
          <ArrowIcon className="h-6 w-6 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </button>
      </section>

      {/* Featured Popular Destinations */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18211D] hc:text-white">
            {t.home.popularTitle}
          </h2>
          <button
            type="button"
            onClick={onNavigateExplore}
            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold text-[#14533C] hover:bg-[#EFE9DC] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hc:text-[#FFD600] hc:hover:bg-neutral-900"
          >
            <span>{t.home.viewAll}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((attraction) => (
            <AttractionCard
              key={attraction.id}
              attraction={attraction}
              language={language}
              isFavorite={favoriteIds.includes(attraction.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectAttraction}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
