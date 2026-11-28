import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import productsData from '../data/products.json';
import { formatPrice, searchProducts } from '../utils/helpers';

export default function SearchBar({
  mode = 'inline',
  value,
  onChange,
  placeholder = 'Search skincare, makeup, brands...',
  onClose,
  autoFocus = false,
}) {
  const [internalQuery, setInternalQuery] = useState(value || '');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const query = value !== undefined ? value : internalQuery;

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (onChange) {
      onChange(val);
    } else {
      setInternalQuery(val);
    }
  };

  const handleClear = () => {
    if (onChange) {
      onChange('');
    } else {
      setInternalQuery('');
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'modal' && query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
      if (onClose) onClose();
    }
  };

  const handleProductClick = (slug) => {
    navigate(`/product/${slug}`);
    if (onClose) onClose();
  };

  const instantResults =
    mode === 'modal' && query.trim().length > 0
      ? searchProducts(productsData, query).slice(0, 6)
      : [];

  return (
    <div className="w-full relative">
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#B76E79] absolute left-4 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          aria-label="Search beauty products"
          className="w-full pl-11 sm:pl-12 pr-10 py-3 rounded-full bg-white border border-[#E8A5B5]/70 focus:border-[#B76E79] focus:outline-none focus:ring-2 focus:ring-[#E8A5B5]/30 text-sm text-[#292526] placeholder:text-[#8F8489] transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3.5 p-1 rounded-full text-[#8F8489] hover:text-[#292526] hover:bg-[#FDF1F4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Instant Live Results for Modal Mode */}
      {mode === 'modal' && query.trim().length > 0 && (
        <div className="mt-4">
          {instantResults.length > 0 ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8F8489]">
                  Instant Results ({searchProducts(productsData, query).length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                    if (onClose) onClose();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B76E79] hover:text-[#9A535E] cursor-pointer"
                >
                  <span>View all in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <ul className="divide-y divide-[#F3E5E0] rounded-2xl border border-[#F3E5E0] bg-white overflow-hidden max-h-[60vh] overflow-y-auto">
                {instantResults.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => handleProductClick(product.slug)}
                      className="w-full flex items-center gap-3.5 p-3 hover:bg-[#FFF9F7] text-left transition-colors cursor-pointer"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-14 object-contain rounded-lg bg-white border border-[#F3E5E0] p-1 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B76E79]">
                          {product.brand} · {product.category}
                        </p>
                        <p className="font-serif text-sm font-semibold text-[#292526] truncate">
                          {product.name}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-[#292526]">
                          {formatPrice(product.price)}
                        </p>
                        {product.originalPrice > product.price && (
                          <p className="text-xs text-[#8F8489] line-through">
                            {formatPrice(product.originalPrice)}
                          </p>
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-center py-8 px-4 rounded-2xl bg-[#FFF9F7] border border-[#F3E5E0]">
              <p className="font-serif text-base font-medium text-[#292526] mb-1">
                No products matched "{query}"
              </p>
              <p className="text-xs text-[#665E62]">
                Try searching for "Serum", "Lipstick", "Skincare", or "Maison Belle".
              </p>
            </div>
          )}
        </div>
      )}

      {/* Quick Suggestions when modal query is empty */}
      {mode === 'modal' && query.trim().length === 0 && (
        <div className="mt-4 px-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8F8489] mb-2.5">
            Popular Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {['Serum', 'Lipstick', 'Sunscreen', 'Hair Mask', 'Rose', 'Perfume', 'Maison Belle'].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setInternalQuery(term)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#FDF1F4] hover:bg-[#E8A5B5]/40 text-[#292526] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
