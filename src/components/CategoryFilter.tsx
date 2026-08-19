import React from 'react';
import { Sparkles, Tag, ArrowUpDown } from 'lucide-react';
import { CATEGORIES } from '../config';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onlyPromos: boolean;
  onTogglePromos: () => void;
  onlyNew: boolean;
  onToggleNew: () => void;
  sortBy: 'default' | 'price-asc' | 'price-desc' | 'popular';
  onSortChange: (sort: 'default' | 'price-asc' | 'price-desc' | 'popular') => void;
  categoryCounts: Record<string, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  onlyPromos,
  onTogglePromos,
  onlyNew,
  onToggleNew,
  sortBy,
  onSortChange,
  categoryCounts,
}) => {
  return (
    <div className="space-y-3 px-4 max-w-6xl mx-auto">
      {/* Category Pills (Horizontally Scrollable for Mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          const count = categoryCounts[cat] || 0;

          return (
            <button
              key={cat}
              id={`cat-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary filter & Sort toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/60 text-xs">
        {/* Quick Badges Filter */}
        <div className="flex items-center gap-2">
          <button
            id="filter-promos-btn"
            onClick={onTogglePromos}
            className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              onlyPromos
                ? 'bg-rose-500 text-white shadow-2xs'
                : 'bg-white text-rose-600 hover:bg-rose-50 border border-rose-200'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Promotions</span>
          </button>

          <button
            id="filter-new-btn"
            onClick={onToggleNew}
            className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              onlyNew
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nouveautés</span>
          </button>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 text-slate-600">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="default">Tri : Par défaut</option>
            <option value="price-asc">Prix : Moins cher d'abord</option>
            <option value="price-desc">Prix : Plus cher d'abord</option>
            <option value="popular">Meilleures notes & avis</option>
          </select>
        </div>
      </div>
    </div>
  );
};
