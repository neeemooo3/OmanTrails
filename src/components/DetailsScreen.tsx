import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Hand,
  Heart,
  MapPin,
} from 'lucide-react';
import { AccessibilitySettings, Attraction, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionVisual } from './AttractionVisual';
import { AudioNarrationBar } from './AudioNarrationBar';
import { SignLanguageAvatar } from './SignLanguageAvatar';
import { WeatherWidget } from './WeatherWidget';

interface DetailsScreenProps {
  attraction: Attraction;
  language: Language;
  isFavorite: boolean;
  settings: AccessibilitySettings;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onViewOnMap: (id: string) => void;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({
  attraction,
  language,
  isFavorite,
  settings,
  onToggleFavorite,
  onBack,
  onViewOnMap,
}) => {
  const t = TRANSLATIONS[language];
  const [showSignAvatar, setShowSignAvatar] = useState(settings.autoSignAvatar);
  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  useEffect(() => {
    setShowSignAvatar(settings.autoSignAvatar);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [attraction.id, settings.autoSignAvatar]);

  const fullNarrationText = [
    attraction.name[language],
    attraction.locationLabel[language],
    attraction.description[language],
    `${t.details.bestTimeTitle}: ${attraction.bestTimeToVisit[language]}`,
  ].join('. ');

  return (
    <article className="space-y-7 max-w-5xl mx-auto">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DED5C4] bg-white text-sm font-bold text-[#18211D] inline-flex items-center gap-2 hover:bg-[#EFE9DC] transition-colors hc:bg-black hc:text-white hc:border-2 hc:border-white"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.details.back}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(attraction.id)}
          aria-pressed={isFavorite}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 border transition-colors ${
            isFavorite
              ? 'bg-[#B8862D] text-white border-[#B8862D] hc:bg-[#FFD600] hc:text-black hc:border-[#FFD600]'
              : 'bg-white text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-2 hc:border-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{isFavorite ? t.details.savedFavorite : t.details.saveFavorite}</span>
        </button>
      </div>

      {/* Hero Visual */}
      <div className="relative rounded-3xl overflow-hidden border border-[#DED5C4] aspect-[16/9] max-h-[440px] w-full hc:border-2 hc:border-white">
        <AttractionVisual attraction={attraction} language={language} className="w-full h-full" priority />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-white space-y-1.5">
          <p className="text-xs sm:text-sm font-semibold text-[#F4D89A]">
            {attraction.category === 'nature' ? t.categories.natureBadge : t.categories.heritageBadge}{' '}
            · {t.subCategories[attraction.subCategory]} · {t.governorates[attraction.governorateId]}
          </p>
          <h1
            className="font-display text-2xl sm:text-4xl font-bold leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {attraction.name[language]}
          </h1>
        </div>
      </div>

      {/* Accessibility & Inclusive Guidance Section (Core Feature) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-[#FFD600]">
            {t.details.accessibilityToolsTitle}
          </h2>
          <button
            type="button"
            onClick={() => setShowSignAvatar((s) => !s)}
            aria-expanded={showSignAvatar}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 border transition-colors ${
              showSignAvatar
                ? 'bg-[#0E5A72] text-white border-[#0E5A72] hc:bg-[#00E5FF] hc:text-black hc:border-[#00E5FF]'
                : 'bg-white text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-2 hc:border-white'
            }`}
          >
            <Hand className="h-4 w-4" aria-hidden="true" />
            <span>{showSignAvatar ? t.details.signHide : t.details.signShow}</span>
          </button>
        </div>

        <AudioNarrationBar
          text={fullNarrationText}
          language={language}
          speechRate={settings.speechRate}
        />

        {showSignAvatar && (
          <SignLanguageAvatar
            steps={attraction.signSequence}
            language={language}
            title={t.details.signTitle}
          />
        )}
      </section>

      {/* Main Content Grid: Description + Location/Visit Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* About */}
          <section className="rounded-3xl border border-[#DED5C4] bg-white p-6 space-y-3 hc:bg-black hc:border-2 hc:border-white">
            <h2 className="font-display text-2xl font-bold text-[#18211D] hc:text-white">
              {t.details.aboutTitle}
            </h2>
            <p className="text-base text-[#36443D] hc:text-neutral-100 leading-relaxed">
              {attraction.description[language]}
            </p>
          </section>

          {/* Activities */}
          <section className="rounded-3xl border border-[#DED5C4] bg-white p-6 space-y-4 hc:bg-black hc:border-2 hc:border-white">
            <h2 className="font-display text-2xl font-bold text-[#18211D] hc:text-white">
              {t.details.activitiesTitle}
            </h2>
            <ul className="space-y-3">
              {attraction.activities[language].map((act, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-base text-[#36443D] hc:text-neutral-100"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-[#14533C] hc:text-[#FFD600] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-5 space-y-5">
          {/* Geographical Location */}
          <section className="rounded-3xl border border-[#DED5C4] bg-white p-6 space-y-4 hc:bg-black hc:border-2 hc:border-white">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-[#0E5A72] hc:text-[#00E5FF]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-white">
                {t.details.locationTitle}
              </h2>
            </div>

            <div className="space-y-2 text-sm text-[#45534C] hc:text-neutral-200">
              <p className="font-semibold text-base text-[#18211D] hc:text-white">
                {attraction.locationLabel[language]}
              </p>
              <p className="tabular-nums">
                {t.details.coordinatesLabel}: {attraction.coordinates.lat.toFixed(4)}° N,{' '}
                {attraction.coordinates.lng.toFixed(4)}° E
              </p>
            </div>

            <button
              type="button"
              onClick={() => onViewOnMap(attraction.id)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0E5A72] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#094052] transition-colors hc:bg-[#00E5FF] hc:text-black"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{t.details.openOnMap}</span>
            </button>
          </section>

          {/* Best Time to Visit */}
          <section className="rounded-3xl border border-[#DED5C4] bg-[#F2ECE1]/70 p-6 space-y-2.5 hc:bg-neutral-950 hc:border-2 hc:border-[#FFD600]">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-[#B8862D] hc:text-[#FFD600]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-[#FFD600]">
                {t.details.bestTimeTitle}
              </h2>
            </div>
            <p className="text-base font-medium text-[#2A3530] hc:text-white leading-relaxed">
              {attraction.bestTimeToVisit[language]}
            </p>
          </section>

          {/* Real-Time Weather & 4-Day Forecast */}
          <WeatherWidget
            lat={attraction.coordinates.lat}
            lng={attraction.coordinates.lng}
            language={language}
          />
        </aside>
      </div>
    </article>
  );
};
