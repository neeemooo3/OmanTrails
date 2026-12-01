import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Attraction, AttractionCategory, Language, SubCategory } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionCard } from './AttractionCard';

interface CategoryScreenProps {
  mode: AttractionCategory;
  language: Language;
  attractions: Attraction[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectAttraction: (attraction: Attraction) => void;
  onBack: () => void;
}

const NATURE_FILTERS: SubCategory[] = [
  'mountains',
  'valleys',
  'caves',
  'beaches',
  'islands',
  'deserts',
  'reserves',
];

const HERITAGE_FILTERS: SubCategory[] = ['forts', 'museums', 'markets', 'archaeology'];

export const CategoryScreen: React.FC<CategoryScreenProps> = ({
  mode,
  language,
  attractions,
  favoriteIds,
  onToggleFavorite,
  onSelectAttraction,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [subFilter, setSubFilter] = useState<'all' | SubCategory>('all');
  const BackIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const categoryItems = attractions.filter((item) => item.category === mode);
  const availableFilters = (mode === 'nature' ? NATURE_FILTERS : HERITAGE_FILTERS).filter((sub) =>
    categoryItems.some((item) => item.subCategory === sub)
  );

  const filteredItems =
    subFilter === 'all'
      ? categoryItems
      : categoryItems.filter((item) => item.subCategory === subFilter);

  const title = mode === 'nature' ? t.categories.natureTitle : t.categories.heritageTitle;
  const subtitle = mode === 'nature' ? t.categories.natureSubtitle : t.categories.heritageSubtitle;

  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DED5C4] bg-white text-sm font-semibold text-[#18211D] inline-flex items-center gap-2 hover:bg-[#EFE9DC] transition-colors hc:bg-black hc:text-white hc:border-white"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.details.back}</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18211D] hc:text-white">
          {title}
        </h1>
        <p className="text-base text-[#45534C] hc:text-neutral-200 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Sub-category filter bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSubFilter('all')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
            subFilter === 'all'
              ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
              : 'bg-white border border-[#DED5C4] text-[#3F4D46] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
          }`}
        >
          {t.categories.all}
        </button>
        {availableFilters.map((sub) => (
          <button
            key={sub}
            type="button"
            onClick={() => setSubFilter(sub)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              subFilter === sub
                ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
                : 'bg-white border border-[#DED5C4] text-[#3F4D46] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
            }`}
          >
            {t.subCategories[sub]}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((attraction) => (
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
  );
};
