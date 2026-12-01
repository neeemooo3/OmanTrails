import { useEffect, useState } from 'react';
import { Compass, Globe, Heart, Home, Map as MapIcon, Settings } from 'lucide-react';
import { ATTRACTIONS } from './data/attractions';
import { TRANSLATIONS } from './data/translations';
import { AccessibilitySettings, Attraction, Language, Screen } from './types';
import { OmanLogo } from './components/OmanLogo';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HomeScreen } from './components/HomeScreen';
import { CategoryScreen } from './components/CategoryScreen';
import { ExploreScreen } from './components/ExploreScreen';
import { OmanInteractiveMap } from './components/OmanInteractiveMap';
import { FavoritesScreen } from './components/FavoritesScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { DetailsScreen } from './components/DetailsScreen';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontScale: 1,
  highContrast: false,
  autoSignAvatar: true,
  speechRate: 1,
  reduceMotion: false,
};

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('oman_trails_lang') : null;
    return saved === 'en' ? 'en' : 'ar';
  });

  const [screen, setScreen] = useState<Screen>('welcome');
  const [previousScreen, setPreviousScreen] = useState<Screen>('home');
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [mapFocusId, setMapFocusId] = useState<string | null>(null);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('oman_trails_favorites');
      return raw ? (JSON.parse(raw) as string[]) : ['wadi-shab', 'nizwa-fort'];
    } catch {
      return ['wadi-shab', 'nizwa-fort'];
    }
  });

  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const raw = window.localStorage.getItem('oman_trails_a11y');
      return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AccessibilitySettings>) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Sync RTL/LTR direction and language metadata
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('oman_trails_lang', language);
  }, [language]);

  // Sync accessibility scale, high contrast, and reduced motion classes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--app-font-scale', String(settings.fontScale));
    root.classList.toggle('high-contrast', settings.highContrast);
    root.classList.toggle('reduce-motion', settings.reduceMotion);
    window.localStorage.setItem('oman_trails_a11y', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    window.localStorage.setItem('oman_trails_favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const t = TRANSLATIONS[language];

  const navigateTo = (next: Screen) => {
    if (screen !== 'details' && screen !== 'welcome') {
      setPreviousScreen(screen);
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAttractionDetails = (attraction: Attraction) => {
    if (screen !== 'details') {
      setPreviousScreen(screen === 'welcome' ? 'home' : screen);
    }
    setSelectedAttraction(attraction);
    setScreen('details');
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const adjustFontScale = (delta: number) => {
    setSettings((prev) => ({
      ...prev,
      fontScale: Number(Math.min(1.45, Math.max(0.85, prev.fontScale + delta)).toFixed(2)),
    }));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        language={language}
        onToggleLanguage={toggleLanguage}
        onGetStarted={() => navigateTo('home')}
        onOpenAccessibility={() => navigateTo('settings')}
      />
    );
  }

  const activeTab: 'home' | 'explore' | 'map' | 'favorites' | 'settings' =
    screen === 'nature' || screen === 'heritage'
      ? 'home'
      : screen === 'details'
        ? previousScreen === 'explore' || previousScreen === 'map' || previousScreen === 'favorites' || previousScreen === 'settings'
          ? previousScreen
          : 'home'
        : screen;

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'map', label: t.nav.map, icon: MapIcon },
    { id: 'favorites', label: t.nav.favorites, icon: Heart },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#18211D] hc:bg-black hc:text-white">
      {/* Top Bar: Clean 3-Zone Desktop Contract & Compact Non-Sticky Mobile Header */}
      <header className="border-b border-[#E2D9C8] bg-white/95 backdrop-blur-md hc:bg-black hc:border-b-2 hc:border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-start"
          >
            <OmanLogo size={36} />
            <span className="font-display text-xl sm:text-2xl font-bold text-[#14533C] hc:text-[#FFD600] whitespace-nowrap">
              {t.appName}
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label={t.appName}
            className="hidden lg:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`min-h-[44px] px-1 py-2 text-sm font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#14533C] text-[#14533C] hc:border-[#FFD600] hc:text-[#FFD600]'
                      : 'border-transparent text-[#4B5952] hover:text-[#18211D] hc:text-white hc:hover:text-[#00E5FF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action — Bilingual Language Switcher */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D4C9B5] bg-[#FAF8F4] text-sm font-bold text-[#18211D] flex items-center gap-2 hover:bg-[#EFE9DC] transition-colors whitespace-nowrap shrink-0 hc:bg-black hc:text-[#FFD600] hc:border-2 hc:border-[#FFD600]"
            >
              <Globe className="h-4 w-4 text-[#0E5A72] hc:text-[#FFD600]" aria-hidden="true" />
              <span>{t.switchLangLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area (padded at bottom on mobile for fixed 5-tab bar) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 lg:pb-12">
        {screen === 'home' && (
          <HomeScreen
            language={language}
            attractions={ATTRACTIONS}
            favoriteIds={favoriteIds}
            settings={settings}
            onToggleFavorite={toggleFavorite}
            onSelectAttraction={openAttractionDetails}
            onNavigateNature={() => navigateTo('nature')}
            onNavigateHeritage={() => navigateTo('heritage')}
            onNavigateExplore={() => navigateTo('explore')}
            onAdjustFontScale={adjustFontScale}
            onToggleHighContrast={() =>
              setSettings((s) => ({ ...s, highContrast: !s.highContrast }))
            }
          />
        )}

        {screen === 'nature' && (
          <CategoryScreen
            mode="nature"
            language={language}
            attractions={ATTRACTIONS}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectAttraction={openAttractionDetails}
            onBack={() => navigateTo('home')}
          />
        )}

        {screen === 'heritage' && (
          <CategoryScreen
            mode="heritage"
            language={language}
            attractions={ATTRACTIONS}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectAttraction={openAttractionDetails}
            onBack={() => navigateTo('home')}
          />
        )}

        {screen === 'explore' && (
          <ExploreScreen
            language={language}
            attractions={ATTRACTIONS}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectAttraction={openAttractionDetails}
          />
        )}

        {screen === 'map' && (
          <OmanInteractiveMap
            attractions={ATTRACTIONS}
            language={language}
            speechRate={settings.speechRate}
            initialSelectedId={mapFocusId}
            onOpenDetails={openAttractionDetails}
          />
        )}

        {screen === 'favorites' && (
          <FavoritesScreen
            language={language}
            attractions={ATTRACTIONS}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectAttraction={openAttractionDetails}
            onBrowseAll={() => navigateTo('explore')}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            language={language}
            settings={settings}
            onSetLanguage={setLanguage}
            onAdjustFontScale={adjustFontScale}
            onResetFontScale={() => setSettings((s) => ({ ...s, fontScale: 1 }))}
            onToggleHighContrast={() =>
              setSettings((s) => ({ ...s, highContrast: !s.highContrast }))
            }
            onToggleAutoSign={() =>
              setSettings((s) => ({ ...s, autoSignAvatar: !s.autoSignAvatar }))
            }
            onToggleReduceMotion={() =>
              setSettings((s) => ({ ...s, reduceMotion: !s.reduceMotion }))
            }
            onSetSpeechRate={(rate) => setSettings((s) => ({ ...s, speechRate: rate }))}
            onRevisitWelcome={() => setScreen('welcome')}
          />
        )}

        {screen === 'details' && selectedAttraction && (
          <DetailsScreen
            attraction={selectedAttraction}
            language={language}
            isFavorite={favoriteIds.includes(selectedAttraction.id)}
            settings={settings}
            onToggleFavorite={toggleFavorite}
            onBack={() => setScreen(previousScreen)}
            onViewOnMap={(id) => {
              setMapFocusId(id);
              navigateTo('map');
            }}
          />
        )}
      </main>

      {/* Fixed Bottom Navigation Bar (5 sections: Home, Explore, Map, Favorites, Settings) for Mobile/Tablet */}
      <nav
        aria-label={t.appName}
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-[#DED5C4] hc:bg-black hc:border-t-2 hc:border-white"
      >
        <div className="grid grid-cols-5 h-full max-w-2xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors ${
                  isActive
                    ? 'text-[#14533C] font-bold hc:text-[#FFD600]'
                    : 'text-[#55635C] hover:text-[#18211D] hc:text-white'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-[11px] leading-none mt-1 truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
