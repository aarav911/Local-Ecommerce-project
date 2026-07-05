import React from 'react';
import { Filter, MapPin, Tag, DollarSign, X } from 'lucide-react';
import { FilterOptions, CategoryCount, LocationCount } from '../types';

interface FilterSidebarProps {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  categoryStats: CategoryCount[];
  locationStats: LocationCount[];
  absoluteMaxPrice: number;
  onClearFilters: () => void;
}

export default function FilterSidebar({
  filters,
  setFilters,
  categoryStats,
  locationStats,
  absoluteMaxPrice,
  onClearFilters
}: FilterSidebarProps) {
  
  const handleCategoryToggle = (category: string) => {
    setFilters(prev => {
      const categories = prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories };
    });
  };

  const handleLocationToggle = (location: string) => {
    setFilters(prev => {
      const locations = prev.locations.includes(location)
        ? prev.locations.filter(l => l !== location)
        : [...prev.locations, location];
      return { ...prev, locations };
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setFilters(prev => ({ ...prev, maxPrice: val }));
  };

  const hasActiveFilters = 
    filters.categories.length > 0 || 
    filters.locations.length > 0 || 
    filters.maxPrice < absoluteMaxPrice ||
    filters.search !== "";

  return (
    <div className="bg-white p-6 rounded-2xl border border-brand-beige shadow-xs space-y-6 font-sans text-brand-charcoal sticky top-24" id="filter-sidebar">
      {/* Title & Clear */}
      <div className="flex items-center justify-between border-b border-brand-beige pb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-forest" />
          <h3 className="font-serif font-bold text-brand-dark-grey text-sm tracking-tight">Layered Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-xs font-semibold text-brand-forest hover:text-brand-forest-dark flex items-center gap-1 transition cursor-pointer"
            id="btn-clear-all-filters"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Categories Layer */}
      <div className="space-y-3" id="filter-category-group">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-brand-muted" />
          Category
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {categoryStats.length === 0 ? (
            <p className="text-xs text-brand-muted italic">No matching categories</p>
          ) : (
            categoryStats.map(cat => {
              const isChecked = filters.categories.includes(cat.name);
              return (
                <label 
                  key={cat.name} 
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border text-xs transition ${isChecked ? 'bg-brand-sand/70 border-brand-beige text-brand-dark-grey font-semibold' : 'bg-transparent border-transparent text-brand-medium hover:bg-brand-sand/30 hover:text-brand-forest'}`}
                  id={`label-filter-cat-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCategoryToggle(cat.name)}
                      className="rounded border-brand-beige text-brand-forest focus:ring-brand-forest w-4 h-4 accent-brand-forest"
                      id={`checkbox-cat-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <span>{cat.name}</span>
                  </div>
                  <span className="text-[10px] bg-brand-sand border border-brand-beige/50 text-brand-muted px-1.5 py-0.5 rounded-full font-mono font-medium">
                    {cat.count}
                  </span>
                </label>
              );
            })
          )}
        </div>
      </div>

      {/* Locations Layer */}
      <div className="space-y-3" id="filter-location-group">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand-muted" />
          Origin District
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {locationStats.length === 0 ? (
            <p className="text-xs text-brand-muted italic">No matching locations</p>
          ) : (
            locationStats.map(loc => {
              const isChecked = filters.locations.includes(loc.name);
              return (
                <label 
                  key={loc.name} 
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border text-xs transition ${isChecked ? 'bg-brand-sand/70 border-brand-beige text-brand-dark-grey font-semibold' : 'bg-transparent border-transparent text-brand-medium hover:bg-brand-sand/30 hover:text-brand-forest'}`}
                  id={`label-filter-loc-${loc.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleLocationToggle(loc.name)}
                      className="rounded border-brand-beige text-brand-forest focus:ring-brand-forest w-4 h-4 accent-brand-forest"
                      id={`checkbox-loc-${loc.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <span>{loc.name}</span>
                  </div>
                  <span className="text-[10px] bg-brand-sand border border-brand-beige/50 text-brand-muted px-1.5 py-0.5 rounded-full font-mono font-medium">
                    {loc.count}
                  </span>
                </label>
              );
            })
          )}
        </div>
      </div>

      {/* Price Range Slider Layer */}
      <div className="space-y-3" id="filter-price-group">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
          <DollarSign className="w-3.5 h-3.5 text-brand-muted" />
          Price Range
        </h4>
        <div className="space-y-2 px-1">
          <div className="flex justify-between text-xs text-brand-medium">
            <span>$0.00</span>
            <span className="font-bold text-brand-dark-grey">${filters.maxPrice.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max={absoluteMaxPrice || 100}
            value={filters.maxPrice === Infinity ? absoluteMaxPrice : filters.maxPrice}
            onChange={handlePriceChange}
            className="w-full h-1.5 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-forest focus:outline-none"
            id="price-range-slider"
          />
          <div className="text-[10px] text-brand-muted italic text-center">
            Max price limit is ${absoluteMaxPrice}
          </div>
        </div>
      </div>
    </div>
  );
}
