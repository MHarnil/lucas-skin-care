import React from 'react';
import { X, RotateCcw, SlidersHorizontal, Check } from 'lucide-react';
import { PRICE_RANGES } from '../utils/helpers';

export default function FilterSidebar({
  categories = [],
  brands = [],
  selectedCategories = [],
  selectedBrands = [],
  selectedPriceRange = 'all',
  selectedMarketplace = 'all',
  onToggleCategory,
  onToggleBrand,
  onSelectPriceRange,
  onSelectMarketplace,
  onClearAll,
  hideCategoryFilter = false,
  isOpenMobile = false,
  onCloseMobile,
}) {
  const activeCount =
    (hideCategoryFilter ? 0 : selectedCategories.length) +
    selectedBrands.length +
    (selectedPriceRange !== 'all' ? 1 : 0) +
    (selectedMarketplace !== 'all' ? 1 : 0);

  const filterContent = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F3E5E0]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#B76E79]" />
          <h2 className="font-serif text-lg font-semibold text-[#292526]">Filters</h2>
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#B76E79] text-white">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B76E79] hover:text-[#9A535E] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      {!hideCategoryFilter && categories.length > 0 && (
        <div className="pb-5 border-b border-[#F3E5E0]">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#292526] mb-3.5">
            Category
          </h3>
          <div className="space-y-2.5">
            {categories.map((cat) => {
              const checked = selectedCategories.includes(cat.name);
              return (
                <label
                  key={cat.name}
                  className="flex items-center justify-between gap-2 cursor-pointer group"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                        checked
                          ? 'bg-[#B76E79] border-[#B76E79] text-white'
                          : 'border-[#E8A5B5] bg-white group-hover:border-[#B76E79]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(cat.name)}
                      className="sr-only"
                    />
                    <span
                      className={`text-sm transition-colors ${
                        checked
                          ? 'font-semibold text-[#292526]'
                          : 'text-[#665E62] group-hover:text-[#292526]'
                      }`}
                    >
                      {cat.name}
                    </span>
                  </span>
                  <span className="text-xs text-[#8F8489]">({cat.count})</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Brand Filter */}
      {brands.length > 0 && (
        <div className="pb-5 border-b border-[#F3E5E0]">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#292526] mb-3.5">
            Brand
          </h3>
          <div className="space-y-2.5">
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand.name);
              return (
                <label
                  key={brand.name}
                  className="flex items-center justify-between gap-2 cursor-pointer group"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                        checked
                          ? 'bg-[#B76E79] border-[#B76E79] text-white'
                          : 'border-[#E8A5B5] bg-white group-hover:border-[#B76E79]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBrand(brand.name)}
                      className="sr-only"
                    />
                    <span
                      className={`text-sm transition-colors ${
                        checked
                          ? 'font-semibold text-[#292526]'
                          : 'text-[#665E62] group-hover:text-[#292526]'
                      }`}
                    >
                      {brand.name}
                    </span>
                  </span>
                  <span className="text-xs text-[#8F8489]">({brand.count})</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Filter */}
      <div className="pb-5 border-b border-[#F3E5E0]">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#292526] mb-3.5">
          Price Range
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const selected = selectedPriceRange === range.id;
            return (
              <label
                key={range.id}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors ${
                    selected
                      ? 'border-[#B76E79] bg-[#FDF1F4]'
                      : 'border-[#E8A5B5] bg-white group-hover:border-[#B76E79]'
                  }`}
                >
                  {selected && <span className="w-2 h-2 rounded-full bg-[#B76E79]" />}
                </span>
                <input
                  type="radio"
                  name="price-range"
                  checked={selected}
                  onChange={() => onSelectPriceRange(range.id)}
                  className="sr-only"
                />
                <span
                  className={`text-sm transition-colors ${
                    selected
                      ? 'font-semibold text-[#292526]'
                      : 'text-[#665E62] group-hover:text-[#292526]'
                  }`}
                >
                  {range.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Marketplace Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#292526] mb-3.5">
          Marketplace
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'amazon', label: 'Amazon' },
            { id: 'flipkart', label: 'Flipkart' },
          ].map((option) => {
            const selected = selectedMarketplace === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectMarketplace(option.id)}
                className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#B76E79] text-white border-[#B76E79]'
                    : 'bg-[#FFF9F7] text-[#665E62] border-[#F3E5E0] hover:border-[#E8A5B5]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0">
        <div className="sticky top-24 bg-white rounded-3xl border border-[#F3E5E0] p-6 shadow-[0_2px_12px_rgba(41,37,38,0.03)]">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#292526]/45 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          {/* Drawer Panel */}
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F3E5E0]">
              <span className="font-serif text-lg font-semibold text-[#292526]">
                Refine Catalog
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="p-2 rounded-full text-[#665E62] hover:bg-[#FDF1F4] hover:text-[#292526] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterContent}</div>
            <div className="p-4 border-t border-[#F3E5E0] bg-[#FFF9F7]">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full py-3 rounded-xl bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
