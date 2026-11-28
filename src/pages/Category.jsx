import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, ArrowUpDown, ArrowLeft } from 'lucide-react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import { searchProducts, categoryToSlug, getDiscountPercentage, PRICE_RANGES } from '../utils/helpers';
import { useSEO } from '../hooks/useSEO';

export default function Category() {
  const { categorySlug } = useParams();
  return <CategoryView key={categorySlug} categorySlug={categorySlug} />;
}

function CategoryView({ categorySlug }) {
  const categoryInfo = useMemo(
    () => categoriesData.find((c) => c.slug === categorySlug),
    [categorySlug]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [selectedMarketplace, setSelectedMarketplace] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useSEO({
    title: categoryInfo ? `${categoryInfo.name} Collection` : 'Category Not Found',
    description: categoryInfo
      ? `${categoryInfo.description} Browse and shop directly on Amazon and Flipkart.`
      : 'Explore our curated beauty and cosmetics catalog.',
    image: categoryInfo?.image,
  });

  const categoryProducts = useMemo(() => {
    if (!categoryInfo) return [];
    return productsData.filter(
      (p) => categoryToSlug(p.category) === categoryInfo.slug
    );
  }, [categoryInfo]);

  const brandOptions = useMemo(() => {
    const map = {};
    categoryProducts.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [categoryProducts]);

  const toggleBrand = (brandName) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName) ? prev.filter((b) => b !== brandName) : [...prev, brandName]
    );
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedPriceRange('all');
    setSelectedMarketplace('all');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    let list = searchProducts(categoryProducts, searchQuery);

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
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [
    categoryProducts,
    searchQuery,
    selectedBrands,
    selectedPriceRange,
    selectedMarketplace,
    sortBy,
  ]);

  if (!categoryInfo) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#292526] mb-3">
          Category Not Found
        </h1>
        <p className="text-sm text-[#665E62] mb-8">
          We couldn’t find the category you’re looking for. Explore one of our curated
          collections below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categoriesData.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="px-4 py-2 rounded-full bg-white border border-[#E8A5B5] text-sm font-medium text-[#292526] hover:bg-[#B76E79] hover:text-white hover:border-[#B76E79] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#B76E79] hover:text-[#9A535E]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop All</span>
        </Link>
      </div>
    );
  }

  const activeFilterCount =
    selectedBrands.length +
    (selectedPriceRange !== 'all' ? 1 : 0) +
    (selectedMarketplace !== 'all' ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#8F8489] mb-6">
        <Link to="/" className="hover:text-[#B76E79] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#B76E79] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#292526] font-medium">{categoryInfo.name}</span>
      </nav>

      {/* Category Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-[#F3E5E0] bg-white mb-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-7 p-6 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
              Category Collection
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292526] mt-1.5">
              {categoryInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-[#665E62] mt-3 max-w-xl leading-relaxed">
              {categoryInfo.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF1F4] text-xs font-semibold text-[#B76E79]">
              <span>{categoryProducts.length} Curated Products Available</span>
            </div>
          </div>
          <div className="md:col-span-5 h-52 md:h-full min-h-[220px] bg-white p-6 flex items-center justify-center border-t md:border-t-0 md:border-l border-[#F3E5E0]">
            <img
              src={categoryInfo.image}
              alt={`${categoryInfo.name} products`}
              className="max-h-52 max-w-full w-auto h-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* Category Quick Switch Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
        <Link
          to="/shop"
          className="px-4 py-2 rounded-full text-xs font-semibold bg-white border border-[#F3E5E0] text-[#665E62] hover:border-[#E8A5B5] hover:text-[#292526] shrink-0 transition-colors"
        >
          All Products
        </Link>
        {categoriesData.map((cat) => {
          const isCurrent = cat.slug === categoryInfo.slug;
          return (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                isCurrent
                  ? 'bg-[#B76E79] text-white border border-[#B76E79]'
                  : 'bg-white border border-[#F3E5E0] text-[#665E62] hover:border-[#E8A5B5] hover:text-[#292526]'
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
        <div className="w-full md:max-w-md">
          <SearchBar
            mode="inline"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={`Search in ${categoryInfo.name}...`}
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8A5B5] text-sm font-semibold text-[#292526] cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#B76E79]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#B76E79] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-[#B76E79] hidden sm:block" />
            <label htmlFor="category-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="category-sort"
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

      {/* Sidebar + Product Grid */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <FilterSidebar
          hideCategoryFilter
          brands={brandOptions}
          selectedBrands={selectedBrands}
          selectedPriceRange={selectedPriceRange}
          selectedMarketplace={selectedMarketplace}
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
            emptyTitle={`No ${categoryInfo.name.toLowerCase()} products matched`}
            onResetFilters={handleClearAll}
          />
        </div>
      </div>
    </div>
  );
}
