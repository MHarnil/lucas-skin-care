import React from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products = [],
  columns = 4,
  emptyTitle = 'No beauty products found',
  emptyMessage = 'Try adjusting your search or clearing some filters to discover more products.',
  onResetFilters,
}) {
  const gridColsClass =
    columns === 3
      ? 'grid-cols-2 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-3xl bg-white border border-[#F3E5E0]">
        <div className="w-14 h-14 rounded-full bg-[#FDF1F4] flex items-center justify-center mb-4">
          <Sparkles className="w-7 h-7 text-[#B76E79]" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#292526] mb-2">
          {emptyTitle}
        </h3>
        <p className="text-sm text-[#665E62] max-w-md mb-6">{emptyMessage}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`grid ${gridColsClass} gap-4 sm:gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
