import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { Attraction, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionVisual } from './AttractionVisual';

interface AttractionCardProps {
  attraction: Attraction;
  language: Language;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (attraction: Attraction) => void;
}

export const AttractionCard: React.FC<AttractionCardProps> = ({
  attraction,
  language,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) => {
  const t = TRANSLATIONS[language];
  const categoryLabel =
    attraction.category === 'nature' ? t.categories.natureBadge : t.categories.heritageBadge;
  const subCategoryLabel = t.subCategories[attraction.subCategory];
  const govLabel = t.governorates[attraction.governorateId];

  return (
    <article className="group flex flex-col rounded-2xl border border-[#E2D9C8] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md hc:bg-black hc:border-2 hc:border-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(attraction)}
          className="block w-full h-full text-start focus-visible:outline-none"
          aria-label={attraction.name[language]}
        >
          <AttractionVisual
            attraction={attraction}
            language={language}
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
            aria-hidden="true"
          />
        </button>

        {/* Favorite toggle button with >= 44x44px hitbox */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(attraction.id);
          }}
          aria-label={isFavorite ? t.details.savedFavorite : t.details.saveFavorite}
          aria-pressed={isFavorite}
          className={`absolute top-3 ${
            language === 'ar' ? 'left-3' : 'right-3'
          } min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl backdrop-blur-md transition-colors ${
            isFavorite
              ? 'bg-[#B8862D] text-white hc:bg-[#FFD600] hc:text-black'
              : 'bg-white/90 text-[#18211D] hover:bg-white hc:bg-black hc:text-white hc:border-2 hc:border-white'
          }`}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(attraction)}
        className="flex flex-1 flex-col justify-between p-4 sm:p-5 text-start space-y-3"
      >
        <div className="space-y-2">
          {/* Unboxed clean typographic metadata (Zero-Pill discipline) */}
          <p className="text-xs font-semibold text-[#14533C] hc:text-[#FFD600] flex flex-wrap items-center gap-1.5">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{subCategoryLabel}</span>
          </p>

          <h3 className="text-lg font-bold text-[#18211D] hc:text-white leading-snug">
            {attraction.name[language]}
          </h3>

          <p className="text-sm text-[#4B5952] hc:text-neutral-200 line-clamp-2 leading-relaxed">
            {attraction.shortSummary[language]}
          </p>
        </div>

        <div className="pt-3 border-t border-[#EFE9DC] hc:border-neutral-700 flex items-center justify-between gap-2 text-xs text-[#55635C] hc:text-[#00E5FF]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{govLabel}</span>
          </span>
          <span className="font-semibold shrink-0 tabular-nums">
            {attraction.highlightStat[language]}
          </span>
        </div>
      </button>
    </article>
  );
};
