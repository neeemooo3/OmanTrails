import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { Attraction, AttractionCategory, GovernorateId, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AttractionCard } from './AttractionCard';

interface ExploreScreenProps {
  language: Language;
  attractions: Attraction[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectAttraction: (attraction: Attraction) => void;
}

const GOVERNORATES: Array<GovernorateId | 'all'> = [
  'all',
  'muscat',
  'dakhiliyah',
  'sharqiyah_north',
  'sharqiyah_south',
  'dhofar',
  'musandam',
  'batinah_south',
];

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  language,
  attractions,
  favoriteIds,
  onToggleFavorite,
  onSelectAttraction,
}) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | AttractionCategory>('all');
  const [governorateFilter, setGovernorateFilter] = useState<'all' | GovernorateId>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return attractions.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (governorateFilter !== 'all' && item.governorateId !== governorateFilter) return false;
      if (!q) return true;
      const haystack = [
        item.name.ar,
        item.name.en,
        item.shortSummary.ar,
        item.shortSummary.en,
        item.locationLabel.ar,
        item.locationLabel.en,
        t.governorates[item.governorateId],
        t.subCategories[item.subCategory],
        ...item.activities.ar,
        ...item.activities.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [attractions, categoryFilter, governorateFilter, query, t]);

  const resetFilters = () => {
    setQuery('');
    setCategoryFilter('all');
    setGovernorateFilter('all');
  };

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-bold text-[#18211D] hc:text-white">
          {t.explore.title}
        </h1>
        <p className="text-base text-[#45534C] hc:text-neutral-200">{t.explore.subtitle}</p>
      </div>

      {/* Search & Filters Panel */}
      <div className="rounded-2xl border border-[#DED5C4] bg-white p-4 sm:p-5 space-y-5 hc:bg-black hc:border-2 hc:border-white">
        {/* Search Input */}
        <div className="relative">
          <Search
            className={`h-5 w-5 text-[#55635C] hc:text-[#FFD600] absolute top-1/2 -translate-y-1/2 ${
              language === 'ar' ? 'right-4' : 'left-4'
            }`}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.explore.searchPlaceholder}
            aria-label={t.explore.searchPlaceholder}
            className={`w-full min-h-[50px] rounded-xl border border-[#CFC4B0] bg-[#FAF8F4] text-[#18211D] placeholder-[#6B7872] text-base focus:border-[#14533C] hc:bg-neutral-950 hc:text-white hc:border-white hc:placeholder-neutral-400 ${
              language === 'ar' ? 'pr-12 pl-12' : 'pl-12 pr-12'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.explore.resetFilters}
              className={`absolute top-1/2 -translate-y-1/2 ${
                language === 'ar' ? 'left-2' : 'right-2'
              } min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#55635C] hover:bg-[#EFE9DC] hc:text-white`}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category Filter */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#45534C] hc:text-[#FFD600]">
              {t.explore.filterByCategory}
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: t.categories.all },
                  { id: 'nature', label: t.home.exploreNature },
                  { id: 'heritage', label: t.home.exploreHeritage },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === cat.id
                      ? 'bg-[#14533C] text-white hc:bg-[#FFD600] hc:text-black'
                      : 'bg-[#FAF8F4] border border-[#DED5C4] text-[#3F4D46] hover:bg-[#EFE9DC] hc:bg-black hc:text-white hc:border-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Governorate Select */}
          <div className="space-y-2">
            <label
              htmlFor="gov-select"
              className="block text-xs font-bold text-[#45534C] hc:text-[#FFD600]"
            >
              {t.explore.filterByGovernorate}
            </label>
            <select
              id="gov-select"
              value={governorateFilter}
              onChange={(e) => setGovernorateFilter(e.target.value as 'all' | GovernorateId)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#CFC4B0] bg-[#FAF8F4] text-[#18211D] font-semibold text-sm hc:bg-black hc:text-white hc:border-2 hc:border-white"
            >
              {GOVERNORATES.map((gov) => (
                <option key={gov} value={gov}>
                  {t.governorates[gov]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-[#45534C] hc:text-[#00E5FF] tabular-nums">
          {filtered.length} {t.explore.resultsCount}
        </p>
        {(query || categoryFilter !== 'all' || governorateFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold text-[#0E5A72] hover:bg-[#EFE9DC] inline-flex items-center gap-1.5 hc:text-[#FFD600]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.explore.resetFilters}</span>
          </button>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((attraction) => (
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
      ) : (
        <div className="rounded-3xl border border-[#DED5C4] bg-white p-10 text-center space-y-4 hc:bg-black hc:border-2 hc:border-white">
          <h2 className="font-display text-2xl font-bold text-[#18211D] hc:text-white">
            {t.explore.emptyTitle}
          </h2>
          <p className="text-sm text-[#4B5952] hc:text-neutral-200 max-w-md mx-auto">
            {t.explore.emptyDesc}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#14533C] text-white font-bold text-sm hover:bg-[#0F3F2D] hc:bg-[#FFD600] hc:text-black"
          >
            {t.explore.resetFilters}
          </button>
        </div>
      )}
    </section>
  );
};
