import React from 'react';
import { Compass, Heart } from 'lucide-react';
import { Attraction, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionCard } from './AttractionCard';

interface FavoritesScreenProps {
  language: Language;
  attractions: Attraction[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectAttraction: (attraction: Attraction) => void;
  onBrowseAll: () => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  language,
  attractions,
  favoriteIds,
  onToggleFavorite,
  onSelectAttraction,
  onBrowseAll,
}) => {
  const t = TRANSLATIONS[language];
  const saved = attractions.filter((item) => favoriteIds.includes(item.id));

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold text-[#18211D] hc:text-white">
            {t.favorites.title}
          </h1>
          <p className="text-base text-[#45534C] hc:text-neutral-200">{t.favorites.subtitle}</p>
        </div>
        {saved.length > 0 && (
          <p className="text-sm font-bold text-[#14533C] hc:text-[#FFD600] tabular-nums">
            {saved.length} {t.favorites.countLabel}
          </p>
        )}
      </div>

      {saved.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {saved.map((attraction) => (
            <AttractionCard
              key={attraction.id}
              attraction={attraction}
              language={language}
              isFavorite
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectAttraction}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#DED5C4] bg-white p-10 text-center space-y-4 hc:bg-black hc:border-2 hc:border-white">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2ECE1] text-[#B8862D] hc:bg-[#FFD600] hc:text-black">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[#18211D] hc:text-white">
            {t.favorites.emptyTitle}
          </h2>
          <p className="text-sm text-[#4B5952] hc:text-neutral-200 max-w-md mx-auto">
            {t.favorites.emptyDesc}
          </p>
          <button
            type="button"
            onClick={onBrowseAll}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#14533C] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#0F3F2D] hc:bg-[#FFD600] hc:text-black"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{t.favorites.browseButton}</span>
          </button>
        </div>
      )}
    </section>
  );
};
