import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import productsData from '../data/products.json';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import { searchProducts, getDiscountPercentage, PRICE_RANGES } from '../utils/helpers';
import { useSEO } from '../hooks/useSEO';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [selectedMarketplace, setSelectedMarketplace] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useSEO({
    title: 'Shop All Beauty & Cosmetics',
    description:
      'Browse our full catalog of luxury skincare, makeup, haircare, fragrances, and beauty tools. Filter by category, brand, and price, and shop directly on Amazon or Flipkart.',
  });

  const handleSearchChange = (value) => {
    if (value) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  // Compute filter options with live counts
  const categoryOptions = useMemo(() => {
    const map = {};
    productsData.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const brandOptions = useMemo(() => {
    const map = {};
    productsData.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const toggleCategory = (catName) => {
    setSelectedCategories((prev) =>
      prev.includes(catName) ? prev.filter((c) => c !== catName) : [...prev, catName]
    );
  };

  const toggleBrand = (brandName) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName) ? prev.filter((b) => b !== brandName) : [...prev, brandName]
    );
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPriceRange('all');
    setSelectedMarketplace('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    let list = searchProducts(productsData, searchQuery);

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brand));
    }

    if (selectedPriceRange !== 'all') {
      const range = PRICE_RANGES.find((r) => r.id === selectedPriceRange);
      if (range) {
        list = list.filter((p) => p.price >= range.min && p.price <= range.max);
      }
    }

    if (selectedMarketplace === 'amazon') {
      list = list.filter((p) => Boolean(p.amazonUrl && p.amazonUrl.trim()));
    } else if (selectedMarketplace === 'flipkart') {
      list = list.filter((p) => Boolean(p.flipkartUrl && p.flipkartUrl.trim()));
    }

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'discount':
        sorted.sort(
          (a, b) =>
            getDiscountPercentage(b.price, b.originalPrice, b.discount) -
            getDiscountPercentage(a.price, a.originalPrice, a.discount)
        );
        break;
      default:
        // Featured & Best sellers first
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [
    searchQuery,
    selectedCategories,
    selectedBrands,
    selectedPriceRange,
    selectedMarketplace,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    (selectedPriceRange !== 'all' ? 1 : 0) +
    (selectedMarketplace !== 'all' ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#FDF1F4] via-[#FFF9F7] to-[#FCEBF0] border border-[#F3E5E0] p-6 sm:p-10 mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
          Complete Catalog
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292526] mt-1.5">
          Shop All Beauty Products
        </h1>
        <p className="text-sm sm:text-base text-[#665E62] mt-2 max-w-2xl">
          Discover our full curated range of cosmetics, skincare, haircare, and personal care
          essentials—each linked directly to Amazon & Flipkart.
        </p>
      </div>

      {/* Top Controls: Search, Mobile Filter Trigger, Sort */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        <div className="w-full md:max-w-md">
          <SearchBar
            mode="inline"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search by product name, brand, or category..."
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          {/* Mobile Filter Button */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8A5B5] text-sm font-semibold text-[#292526] hover:border-[#B76E79] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#B76E79]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#B76E79] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-[#B76E79] hidden sm:block" />
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-white border border-[#F3E5E0] hover:border-[#E8A5B5] focus:border-[#B76E79] focus:outline-none text-sm font-medium text-[#292526] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-sm text-[#665E62]">
          Showing <strong className="text-[#292526]">{filteredProducts.length}</strong> of{' '}
          {productsData.length} products
          {searchQuery.trim() && (
            <span>
              {' '}
              for <strong className="text-[#B76E79]">"{searchQuery.trim()}"</strong>
            </span>
          )}
        </p>

        {(activeFilterCount > 0 || searchQuery.trim()) && (
          <div className="flex flex-wrap items-center gap-2">
            {selectedCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF1F4] border border-[#E8A5B5] text-xs font-medium text-[#292526] hover:bg-[#E8A5B5]/30 cursor-pointer"
              >
                <span>{cat}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {selectedBrands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF1F4] border border-[#E8A5B5] text-xs font-medium text-[#292526] hover:bg-[#E8A5B5]/30 cursor-pointer"
              >
                <span>{brand}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {selectedPriceRange !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedPriceRange('all')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF1F4] border border-[#E8A5B5] text-xs font-medium text-[#292526] hover:bg-[#E8A5B5]/30 cursor-pointer"
              >
                <span>
                  {PRICE_RANGES.find((r) => r.id === selectedPriceRange)?.label}
                </span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedMarketplace !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedMarketplace('all')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF1F4] border border-[#E8A5B5] text-xs font-medium text-[#292526] capitalize hover:bg-[#E8A5B5]/30 cursor-pointer"
              >
                <span>{selectedMarketplace}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-semibold text-[#B76E79] hover:text-[#9A535E] underline underline-offset-2 ml-1 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Main Content Layout: Sidebar + Product Grid */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <FilterSidebar
          categories={categoryOptions}
          brands={brandOptions}
          selectedCategories={selectedCategories}
          selectedBrands={selectedBrands}
          selectedPriceRange={selectedPriceRange}
          selectedMarketplace={selectedMarketplace}
          onToggleCategory={toggleCategory}
          onToggleBrand={toggleBrand}
          onSelectPriceRange={setSelectedPriceRange}
          onSelectMarketplace={setSelectedMarketplace}
          onClearAll={handleClearAll}
          isOpenMobile={mobileFilterOpen}
          onCloseMobile={() => setMobileFilterOpen(false)}
        />

        <div className="flex-1 w-full">
          <ProductGrid
            products={filteredProducts}
            columns={3}
            onResetFilters={handleClearAll}
          />
        </div>
      </div>
    </div>
  );
}
