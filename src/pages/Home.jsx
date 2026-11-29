import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Award,
  Truck,
  RotateCcw,
  Star,
  CheckCircle2,
} from 'lucide-react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { useSEO } from '../hooks/useSEO';

const AMAZON_STORE_URL =
  'https://www.amazon.in/s?me=A3KB9SSR8RLK50&marketplaceID=A21TJRUUN4KGV';

const HERO_SLIDES = [
  {
    id: 'korean-detan',
    title: 'Korean Tan Removal Face & Body Cream (200g)',
    tagline: 'Instant Sun Tan Removal & Radiant Skin Glow',
    price: 269,
    originalPrice: 499,
    discount: '46% OFF',
    rating: 4.8,
    reviews: '520+ Reviews',
    badge: 'Skincare Bestseller #1',
    category: 'Skincare',
    shortName: 'De-Tan Cream',
    image: 'https://m.media-amazon.com/images/I/713S7fhXtDL._SL1000_.jpg',
    url: '/product/lucas-korean-tan-removal-face-cream-200g',
    amazonUrl: 'https://www.amazon.in/dp/B0D7HK837T',
  },
  {
    id: 'kasturi-attar',
    title: 'Pure Kasturi Solid Paste Attar Perfume (15g)',
    tagline: '100% Alcohol-Free Long Lasting Spiritual Aroma',
    price: 299,
    originalPrice: 499,
    discount: '40% OFF',
    rating: 4.9,
    reviews: '410+ Reviews',
    badge: 'Luxury Fragrance Choice',
    category: 'Fragrance & Attar',
    shortName: 'Kasturi Attar',
    image: 'https://m.media-amazon.com/images/I/717dv0z51JL._SL1000_.jpg',
    url: '/product/lucas-kasturi-solid-paste-attar-15g',
    amazonUrl: 'https://www.amazon.in/dp/B0DYM82FMB',
  },
  {
    id: 'pain-relief',
    title: 'Japanese Muscle & Joint Pain Relief Massage Gel (100g)',
    tagline: 'Deep Fast Acting Herbal Recovery with Camphor & Menthol',
    price: 279,
    originalPrice: 399,
    discount: '30% OFF',
    rating: 4.7,
    reviews: '340+ Reviews',
    badge: 'Pain Relief & Wellness',
    category: 'Pain Relief & Wellness',
    shortName: 'Pain Relief Gel',
    image: 'https://m.media-amazon.com/images/I/71e06VdE9UL._SL1000_.jpg',
    url: '/product/lucas-japanese-joint-pain-relief-massage-gel-100g',
    amazonUrl: 'https://www.amazon.in/dp/B0D49SK876',
  },
  {
    id: 'foot-peel',
    title: 'Exfoliating Foot Peel Mask Lavender (1 Pair)',
    tagline: 'Peels Dead Cracked Skin in 7-10 Days for Baby-Soft Feet',
    price: 199,
    originalPrice: 399,
    discount: '50% OFF',
    rating: 4.8,
    reviews: '280+ Reviews',
    badge: 'Spa Foot Care Treatment',
    category: 'Foot Care',
    shortName: 'Foot Peel Mask',
    image: 'https://m.media-amazon.com/images/I/71vJ3-T10GL._SL1000_.jpg',
    url: '/product/lucas-exfoliating-foot-peel-mask-lavender',
    amazonUrl: 'https://www.amazon.in/dp/B0DC8LTYH4',
  },
];

const QUICK_CATEGORIES = [
  { label: '✨ Korean De-Tan', to: '/category/skincare' },
  { label: '🌸 Kasturi Attars', to: '/category/fragrance-attar' },
  { label: '🌿 Pain Relief', to: '/category/pain-relief-wellness' },
  { label: '🦶 Foot Peel', to: '/category/foot-care' },
  { label: '💄 Makeup', to: '/category/makeup' },
];

const WHY_SHOP_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Verified Amazon Merchant',
    description:
      'Shop 100% authentic Lucas Skin Care stock directly from our official Amazon India storefront with zero counterfeit risk.',
  },
  {
    icon: Truck,
    title: 'Fulfilled by Amazon & Prime',
    description:
      'Orders are packed, shipped, and delivered through Amazon India’s world-class logistics with real-time tracking.',
  },
  {
    icon: RotateCcw,
    title: 'Amazon A-to-z Guarantee',
    description:
      'Enjoy 100% secure payment protection, hassle-free 7-day returns, and direct customer support on every order.',
  },
  {
    icon: ExternalLink,
    title: 'Cash on Delivery (COD) & UPI',
    description:
      'Pay with full flexibility on Amazon using Cash on Delivery, UPI, Amazon Pay, Credit/Debit cards, or NetBanking.',
  },
];

export default function Home() {
  useSEO({
    title: 'Official Amazon Catalog',
    description:
      'Explore official Lucas Skin Care products — Korean De-Tan skincare, Kasturi paste attars, Japanese joint pain relief gels, and foot peel masks with direct links to Amazon.',
  });

  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-rotate hero spotlight every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Compute live product count per category
  const categoryCounts = productsData.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const bestSellingProducts = productsData
    .filter((p) => p.isBestSeller)
    .slice(0, 8);

  const featuredCollection = productsData
    .filter((p) => p.featured)
    .slice(0, 4);

  const currentHero = HERO_SLIDES[activeSlide];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. NEW INTERACTIVE HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF5F7] via-[#FFF9F7] to-[#FCEEF3] border-b border-[#F3E5E0]">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FDF1F4] rounded-full blur-3xl opacity-70 pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FFF0F4] rounded-full blur-3xl opacity-60 pointer-events-none -ml-20 -mb-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Trust & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8A5B5] shadow-xs text-xs font-semibold text-[#B76E79]">
                <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center font-bold text-[10px] leading-none">
                  a
                </span>
                <span>Official Amazon Verified Brand Storefront</span>
                <span className="text-[#8F8489]">•</span>
                <span className="text-amber-600 font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  4.8 / 5 Rating
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#292526] leading-[1.12] tracking-tight">
                Pure Luxury Skincare &{' '}
                <span className="text-[#B76E79] italic font-semibold block mt-1">
                  Authentic Fragrances
                </span>
              </h1>

              {/* High-Converting Subheadline */}
              <p className="text-sm sm:text-base lg:text-lg text-[#665E62] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Discover authentic Korean sun tan removal formulations, 100% alcohol-free handcrafted
                Kasturi solid attars, and herbal wellness remedies. Every product ships directly
                from our verified Amazon India merchant store with{' '}
                <strong className="text-[#292526] font-semibold">
                  Cash on Delivery (COD) & Prime Delivery
                </strong>.
              </p>

              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm sm:text-base font-semibold tracking-wide shadow-[0_8px_20px_rgba(183,110,121,0.28)] hover:shadow-[0_12px_26px_rgba(183,110,121,0.38)] transition-all cursor-pointer"
                >
                  <span>Explore Full Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={AMAZON_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#131921] hover:bg-[#232F3E] text-[#FFF9F7] text-sm sm:text-base font-semibold border border-[#232F3E] transition-all cursor-pointer group"
                >
                  <span className="w-5 h-5 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center text-xs font-bold leading-none">
                    a
                  </span>
                  <span>Visit Amazon Store</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#FF9900] group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* Quick Category Discovery Pills */}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8F8489] mb-2.5">
                  Popular Categories:
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  {QUICK_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.to}
                      to={cat.to}
                      className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-[#FDF1F4] text-xs font-medium text-[#292526] hover:text-[#B76E79] border border-[#F3E5E0] hover:border-[#E8A5B5] transition-colors shadow-2xs"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Four Trust Badges */}
              <div className="pt-3 border-t border-[#F3E5E0] grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-medium text-[#292526]">100% Genuine</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center text-[10px] font-bold leading-none shrink-0">
                    a
                  </span>
                  <span className="text-xs font-medium text-[#292526]">Amazon Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#2874F0] shrink-0" />
                  <span className="text-xs font-medium text-[#292526]">Prime Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-medium text-[#292526]">Cash on Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Multi-Product Spotlight Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_16px_40px_rgba(183,110,121,0.14)] border border-[#F3E5E0] space-y-4">
                {/* Spotlight Header with Badge & Discount */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF1F4] text-xs font-bold text-[#B76E79]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{currentHero.badge}</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                    {currentHero.discount}
                  </span>
                </div>

                {/* Main Product Image Container */}
                <div className="relative aspect-[4/3] rounded-2xl bg-white p-4 flex items-center justify-center border border-[#F3E5E0]/60">
                  <img
                    src={currentHero.image}
                    alt={currentHero.title}
                    className="max-h-full max-w-full w-auto h-auto object-contain transition-all duration-300 drop-shadow-sm hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#131921]/90 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <span className="text-[#FF9900]">✓</span>
                    <span>Amazon Fulfilled</span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#292526]">{currentHero.rating}</span>
                    <span className="text-xs text-[#8F8489]">({currentHero.reviews})</span>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#292526] line-clamp-1">
                    {currentHero.title}
                  </h3>
                  <p className="text-xs text-[#665E62] line-clamp-1">{currentHero.tagline}</p>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2.5 pt-1">
                    <span className="text-xl sm:text-2xl font-bold text-[#292526]">
                      ₹{currentHero.price}
                    </span>
                    <span className="text-xs sm:text-sm text-[#8F8489] line-through">
                      ₹{currentHero.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-emerald-600">
                      Save ₹{currentHero.originalPrice - currentHero.price}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={currentHero.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FF9900] hover:bg-[#E88B00] text-[#131921] font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
                  >
                    <span>BUY ON AMAZON</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <Link
                    to={currentHero.url}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#FDF1F4] hover:bg-[#FBE2E8] text-[#B76E79] font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span>View Details</span>
                  </Link>
                </div>

                {/* Thumbnail Switcher (4 Bestsellers) */}
                <div className="pt-2 border-t border-[#F3E5E0]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8F8489] mb-2 text-center sm:text-left">
                    Click to explore Lucas Bestsellers:
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          className={`p-1.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                            isActive
                              ? 'border-[#B76E79] bg-[#FDF1F4] ring-2 ring-[#B76E79]/30 shadow-xs'
                              : 'border-[#F3E5E0] bg-white hover:border-[#E8A5B5] hover:bg-[#FFF9F7]'
                          }`}
                        >
                          <div className="w-10 h-10 aspect-square flex items-center justify-center">
                            <img
                              src={slide.image}
                              alt={slide.shortName}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <span
                            className={`text-[10px] font-semibold leading-tight line-clamp-1 ${
                              isActive ? 'text-[#B76E79]' : 'text-[#665E62]'
                            }`}
                          >
                            {slide.shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AMAZON CONFIDENCE & TRUST BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-20">
        <div className="rounded-2xl sm:rounded-3xl bg-[#131921] text-white p-5 sm:p-6 shadow-xl border border-[#232F3E]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="flex items-center gap-3.5 pt-2 sm:pt-0 sm:px-2">
              <span className="w-10 h-10 rounded-xl bg-[#232F3E] text-[#FF9900] flex items-center justify-center font-bold text-sm shrink-0">
                a
              </span>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">Amazon Verified Store</p>
                <p className="text-[11px] text-[#A6B2BA]">Official Lucas Merchant</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:px-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FF9900] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">Fulfilled by Amazon</p>
                <p className="text-[11px] text-[#A6B2BA]">Fast Prime Doorstep Delivery</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:px-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">A-to-z Guarantee</p>
                <p className="text-[11px] text-[#A6B2BA]">100% Protected Purchase</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:px-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">Easy Returns & COD</p>
                <p className="text-[11px] text-[#A6B2BA]">Cash on Delivery Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
              Collections
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B76E79] hover:text-[#9A535E] transition-colors"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {categoriesData.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              productCount={categoryCounts[category.name] || category.itemCount}
            />
          ))}
        </div>
      </section>

      {/* 4. BEST SELLING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
              Customer Favorites
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
              Best Selling Products
            </h2>
            <p className="text-sm text-[#665E62] mt-1.5 max-w-lg">
              Most-loved beauty & wellness icons with top ratings and direct checkout on Amazon.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E8A5B5] hover:bg-[#B76E79] hover:text-white hover:border-[#B76E79] text-sm font-semibold text-[#292526] transition-all self-start sm:self-auto"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductGrid products={bestSellingProducts} columns={4} />
      </section>

      {/* 5. FEATURED COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#292526] via-[#352C2E] to-[#4A3238] text-white overflow-hidden shadow-xl">
          <div className="p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#E8A5B5] text-xs font-semibold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Collection</span>
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Lucas Signature Essentials Edit
                </h2>
                <p className="text-sm sm:text-base text-[#E2D5D9] max-w-xl leading-relaxed">
                  Discover our top customer-favored staples: Korean Sun Tan Removal Cream,
                  Original Kasturi Gold Attar, Japanese Joint Soothing Gel, and Foot Peel Socks.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E8A5B5] hover:bg-[#D4889B] text-[#292526] text-sm font-bold tracking-wide transition-colors"
                >
                  <span>Explore Featured Edit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {featuredCollection.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY SHOP WITH US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
            The Lucas & Amazon Assurance
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
            Why Shop With Us
          </h2>
          <p className="text-sm sm:text-base text-[#665E62] mt-2">
            Every product in our catalog links straight to our verified Amazon India merchant store,
            guaranteeing 100% genuine stock and complete purchase protection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {WHY_SHOP_ITEMS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-white rounded-3xl p-6 sm:p-7 border border-[#F3E5E0] hover:border-[#E8A5B5] shadow-[0_2px_12px_rgba(41,37,38,0.03)] hover:shadow-[0_12px_28px_rgba(183,110,121,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FDF1F4] group-hover:bg-[#B76E79] flex items-center justify-center mb-5 transition-colors">
                <Icon className="w-6 h-6 text-[#B76E79] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#292526] mb-2">
                {title}
              </h3>
              <p className="text-sm text-[#665E62] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
