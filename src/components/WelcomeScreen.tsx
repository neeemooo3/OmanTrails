import React from 'react';
import { Accessibility, ArrowLeft, ArrowRight, Globe } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { OmanLogo } from './OmanLogo';

interface WelcomeScreenProps {
  language: Language;
  onToggleLanguage: () => void;
  onGetStarted: () => void;
  onOpenAccessibility: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  language,
  onToggleLanguage,
  onGetStarted,
  onOpenAccessibility,
}) => {
  const t = TRANSLATIONS[language];
  const StartArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] hc:bg-black">
      {/* Minimal Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <OmanLogo size={42} />
          <span className="font-display text-2xl font-bold text-[#14533C] hc:text-[#FFD600] whitespace-nowrap">
            {t.appName}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleLanguage}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D4C9B5] bg-white text-sm font-semibold text-[#18211D] flex items-center gap-2 hover:bg-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 hc:bg-black hc:text-white hc:border-2 hc:border-white"
        >
          <Globe className="h-4 w-4 text-[#0E5A72] hc:text-[#FFD600]" aria-hidden="true" />
          <span>{t.switchLangLabel}</span>
        </button>
      </header>

      {/* Main Responsive Split / Full Showcase */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-6 lg:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Photography Showcase */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[290px] sm:min-h-[380px] lg:min-h-[520px] border border-[#DED5C4] hc:border-2 hc:border-white">
            <img
              src="/src/assets/images/oman_jebel_shams_hero_1796012838488.jpg"
              alt={t.appName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
              <p className="text-xs sm:text-sm font-semibold text-[#F4D89A] mb-1">
                {t.home.eyebrow}
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold leading-snug">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Welcome Editorial & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6 py-2">
            <div className="space-y-4">
              <div className="omani-divider w-24" aria-hidden="true" />
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18211D] hc:text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.welcomeHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#45534C] hc:text-neutral-200 leading-relaxed">
                {t.welcomeDescription}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={onGetStarted}
                className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#14533C] text-white text-lg font-bold flex items-center justify-center gap-3 hover:bg-[#0F3F2D] active:scale-[0.99] transition-all hc:bg-[#FFD600] hc:text-black"
              >
                <span>{t.getStarted}</span>
                <StartArrow className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAccessibility}
                className="w-full min-h-[50px] px-6 py-3 rounded-2xl border border-[#CFC4B0] bg-white text-[#18211D] text-base font-semibold flex items-center justify-center gap-2.5 hover:bg-[#F2ECE1] transition-colors hc:bg-black hc:text-white hc:border-2 hc:border-white"
              >
                <Accessibility className="h-5 w-5 text-[#0E5A72] hc:text-[#00E5FF]" aria-hidden="true" />
                <span>{t.openAccessibilityQuick}</span>
              </button>
            </div>

            <p className="text-xs text-[#5E6B64] hc:text-neutral-300 pt-2">
              {language === 'ar'
                ? 'دعم متكامل للغتين العربية والإنجليزية · القراءة الصوتية · لغة الإشارة · التباين العالي'
                : 'Bilingual Arabic & English · Voice Narration · Sign Language Avatar · High Contrast'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
