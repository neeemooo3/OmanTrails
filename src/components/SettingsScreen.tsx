import React from 'react';
import { Contrast, Globe, Hand, Minus, Plus, RotateCcw, Sparkles, Type } from 'lucide-react';
import { AccessibilitySettings, Language, SignStep } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AudioNarrationBar } from './AudioNarrationBar';
import { SignLanguageAvatar } from './SignLanguageAvatar';

interface SettingsScreenProps {
  language: Language;
  settings: AccessibilitySettings;
  onSetLanguage: (lang: Language) => void;
  onAdjustFontScale: (delta: number) => void;
  onResetFontScale: () => void;
  onToggleHighContrast: () => void;
  onToggleAutoSign: () => void;
  onToggleReduceMotion: () => void;
  onSetSpeechRate: (rate: number) => void;
  onRevisitWelcome: () => void;
}

const DEMO_SIGN_STEPS: SignStep[] = [
  {
    gesture: 'welcome',
    gloss: { ar: 'مرحباً في دروب عُمان', en: 'Welcome to Oman Trails' },
    caption: {
      ar: 'مترجم لغة الإشارة متاح في صفحات الوجهات السياحية',
      en: 'Sign language guidance is available on destination pages',
    },
  },
  {
    gesture: 'mountain',
    gloss: { ar: 'استكشاف الطبيعة', en: 'Explore Nature' },
    caption: {
      ar: 'تعرّف على الجبال والأودية والمحميات بوضوح',
      en: 'Discover mountains, wadis, and reserves clearly',
    },
  },
  {
    gesture: 'fort',
    gloss: { ar: 'التراث والتاريخ', en: 'Heritage & History' },
    caption: {
      ar: 'قلاع وحصون ومتاحف سلطنة عُمان العريقة',
      en: 'Forts, castles, and museums across Oman',
    },
  },
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  language,
  settings,
  onSetLanguage,
  onAdjustFontScale,
  onResetFontScale,
  onToggleHighContrast,
  onToggleAutoSign,
  onToggleReduceMotion,
  onSetSpeechRate,
  onRevisitWelcome,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="space-y-7 max-w-4xl mx-auto">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-bold text-[#18211D] hc:text-white">
          {t.settings.title}
        </h1>
        <p className="text-base text-[#45534C] hc:text-neutral-200">{t.settings.subtitle}</p>
      </div>

      {/* 1. Language Switch */}
      <section className="rounded-3xl border border-[#DED5C4] bg-white p-5 sm:p-6 space-y-4 hc:bg-black hc:border-2 hc:border-white">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E5A72]/10 text-[#0E5A72] hc:bg-[#00E5FF] hc:text-black">
            <Globe className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-white">
              {t.settings.languageSection}
            </h2>
            <p className="text-sm text-[#4B5952] hc:text-neutral-200">{t.settings.languageDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onSetLanguage('ar')}
            aria-pressed={language === 'ar'}
            className={`min-h-[52px] px-5 py-3 rounded-2xl text-base font-bold border transition-colors ${
              language === 'ar'
                ? 'bg-[#14533C] text-white border-[#14533C] hc:bg-[#FFD600] hc:text-black hc:border-[#FFD600]'
                : 'bg-[#FAF8F4] text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
            }`}
          >
            {t.settings.arabicOption}
          </button>
          <button
            type="button"
            onClick={() => onSetLanguage('en')}
            aria-pressed={language === 'en'}
            className={`min-h-[52px] px-5 py-3 rounded-2xl text-base font-bold border transition-colors ${
              language === 'en'
                ? 'bg-[#14533C] text-white border-[#14533C] hc:bg-[#FFD600] hc:text-black hc:border-[#FFD600]'
                : 'bg-[#FAF8F4] text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
            }`}
          >
            {t.settings.englishOption}
          </button>
        </div>
      </section>

      {/* 2. Visual Clarity: Font Size, High Contrast, Reduce Motion */}
      <section className="rounded-3xl border border-[#DED5C4] bg-white p-5 sm:p-6 space-y-6 hc:bg-black hc:border-2 hc:border-white">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14533C]/10 text-[#14533C] hc:bg-[#FFD600] hc:text-black">
            <Type className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-white">
            {t.settings.visualSection}
          </h2>
        </div>

        {/* Font Size Control */}
        <div className="rounded-2xl bg-[#FAF8F4] border border-[#E6DFD1] p-4 space-y-4 hc:bg-neutral-950 hc:border-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#18211D] hc:text-white">
                {t.settings.fontSizeTitle}
              </h3>
              <p className="text-sm text-[#4B5952] hc:text-neutral-200">{t.settings.fontSizeDesc}</p>
            </div>
            <span className="text-lg font-bold text-[#14533C] hc:text-[#FFD600] tabular-nums">
              {Math.round(settings.fontScale * 100)}%
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onAdjustFontScale(-0.15)}
              disabled={settings.fontScale <= 0.85}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white border border-[#CFC4B0] text-[#18211D] font-bold text-sm inline-flex items-center gap-2 hover:bg-[#EFE9DC] disabled:opacity-40 hc:bg-black hc:text-white hc:border-2 hc:border-white"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
              <span>{t.settings.decreaseFont}</span>
            </button>

            <button
              type="button"
              onClick={() => onAdjustFontScale(0.15)}
              disabled={settings.fontScale >= 1.45}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#14533C] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#0F3F2D] disabled:opacity-40 hc:bg-[#FFD600] hc:text-black"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.settings.increaseFont}</span>
            </button>

            <button
              type="button"
              onClick={onResetFontScale}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#CFC4B0] bg-white text-[#45534C] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.settings.resetFont}</span>
            </button>
          </div>
        </div>

        {/* High Contrast Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EFE9DC] hc:border-neutral-700">
          <div className="flex items-start gap-3 max-w-xl">
            <Contrast className="h-5 w-5 text-[#18211D] hc:text-[#FFD600] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-[#18211D] hc:text-white">
                {t.settings.highContrastTitle}
              </h3>
              <p className="text-sm text-[#4B5952] hc:text-neutral-200">
                {t.settings.highContrastDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.highContrast}
            onClick={onToggleHighContrast}
            className={`min-h-[48px] min-w-[120px] px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${
              settings.highContrast
                ? 'bg-[#FFD600] text-black'
                : 'bg-[#EFE9DC] text-[#18211D] border border-[#CFC4B0] hover:bg-[#E4DCCB]'
            }`}
          >
            {settings.highContrast ? t.settings.on : t.settings.off}
          </button>
        </div>

        {/* Reduce Motion Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EFE9DC] hc:border-neutral-700">
          <div className="flex items-start gap-3 max-w-xl">
            <Sparkles className="h-5 w-5 text-[#0E5A72] hc:text-[#00E5FF] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-[#18211D] hc:text-white">
                {t.settings.reduceMotionTitle}
              </h3>
              <p className="text-sm text-[#4B5952] hc:text-neutral-200">
                {t.settings.reduceMotionDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.reduceMotion}
            onClick={onToggleReduceMotion}
            className={`min-h-[48px] min-w-[120px] px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${
              settings.reduceMotion
                ? 'bg-[#14533C] text-white hc:bg-[#00E5FF] hc:text-black'
                : 'bg-[#EFE9DC] text-[#18211D] border border-[#CFC4B0] hover:bg-[#E4DCCB] hc:bg-black hc:text-white hc:border-white'
            }`}
          >
            {settings.reduceMotion ? t.settings.on : t.settings.off}
          </button>
        </div>
      </section>

      {/* 3. Voice Narration & Sign Language */}
      <section className="rounded-3xl border border-[#DED5C4] bg-white p-5 sm:p-6 space-y-6 hc:bg-black hc:border-2 hc:border-white">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E5A72]/10 text-[#0E5A72] hc:bg-[#00E5FF] hc:text-black">
            <Hand className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-bold text-[#18211D] hc:text-white">
            {t.settings.communicationSection}
          </h2>
        </div>

        {/* Auto-open Sign Language */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <h3 className="text-base font-bold text-[#18211D] hc:text-white">
              {t.settings.autoSignTitle}
            </h3>
            <p className="text-sm text-[#4B5952] hc:text-neutral-200">{t.settings.autoSignDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.autoSignAvatar}
            onClick={onToggleAutoSign}
            className={`min-h-[48px] min-w-[120px] px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${
              settings.autoSignAvatar
                ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
                : 'bg-[#EFE9DC] text-[#18211D] border border-[#CFC4B0] hover:bg-[#E4DCCB] hc:bg-black hc:text-white hc:border-white'
            }`}
          >
            {settings.autoSignAvatar ? t.settings.on : t.settings.off}
          </button>
        </div>

        {/* Speech Rate */}
        <div className="space-y-3 pt-4 border-t border-[#EFE9DC] hc:border-neutral-700">
          <h3 className="text-base font-bold text-[#18211D] hc:text-white">
            {t.settings.speechRateTitle}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              { value: 0.8, label: t.settings.speechRateSlow },
              { value: 1.0, label: t.settings.speechRateNormal },
              { value: 1.15, label: t.settings.speechRateFast },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onSetSpeechRate(opt.value)}
                className={`min-h-[44px] px-5 py-2 rounded-xl text-sm font-bold border transition-colors ${
                  settings.speechRate === opt.value
                    ? 'bg-[#0E5A72] text-white border-[#0E5A72] hc:bg-[#00E5FF] hc:text-black hc:border-[#00E5FF]'
                    : 'bg-[#FAF8F4] text-[#18211D] border-[#DED5C4] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Audio Test */}
        <AudioNarrationBar
          text={t.settings.testAudioSample}
          language={language}
          speechRate={settings.speechRate}
          label={t.settings.testAudioTitle}
        />

        {/* Live Sign Language Preview */}
        <SignLanguageAvatar
          steps={DEMO_SIGN_STEPS}
          language={language}
          title={t.settings.testSignTitle}
        />
      </section>

      {/* Revisit Welcome Screen */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onRevisitWelcome}
          className="min-h-[48px] px-6 py-3 rounded-xl border border-[#CFC4B0] bg-white text-sm font-bold text-[#18211D] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-2 hc:border-white"
        >
          {t.settings.revisitWelcome}
        </button>
      </div>
    </div>
  );
};
