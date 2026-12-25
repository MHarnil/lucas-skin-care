import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Truck,
  RotateCcw,
  Star,
  ChevronRight,
  Flame,
} from 'lucide-react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { OFFICIAL_STORES } from '../utils/helpers';
import { useSEO } from '../hooks/useSEO';

const AMAZON_STORE_URL = OFFICIAL_STORES[0].url;
const AAVRE_STORE_URL = OFFICIAL_STORES[1].url;

const HERO_TRIO = [
  {
    id: 'kasturi-attar',
    badge: 'Luxury Fragrance',
    tag: 'Alcohol-Free',
    title: 'Pure Kasturi Solid Paste Attar (15g)',
    tagline: '100% Natural Spiritual Aroma',
    price: 299,
    originalPrice: 499,
    discount: '40% OFF',
    rating: 4.9,
    reviews: '410+',
    image: 'https://m.media-amazon.com/images/I/717dv0z51JL._SL1000_.jpg',
    url: '/product/lucas-kasturi-solid-paste-attar-15g',
    amazonUrl: 'https://www.amazon.in/dp/B0DYM82FMB',
  },
  {
    id: 'korean-detan',
    isHeroCenter: true,
    badge: '#1 Amazon Bestseller',
    tag: 'Korean Skincare',
    title: 'Korean Tan Removal Face Cream (200g)',
    tagline: 'Instant Sun Tan Removal & Radiant Glow',
    price: 269,
    originalPrice: 499,
    discount: '46% OFF',
    rating: 4.8,
    reviews: '520+',
    image: 'https://m.media-amazon.com/images/I/713S7fhXtDL._SL1000_.jpg',
    url: '/product/lucas-korean-tan-removal-face-cream-200g',
    amazonUrl: 'https://www.amazon.in/dp/B0D7HK837T',
  },
  {
    id: 'pain-relief',
    badge: 'Fast Acting Herbal',
    tag: 'Wellness Care',
    title: 'Japanese Muscle & Joint Pain Relief Gel (100g)',
    tagline: 'Deep Soothing Camphor & Menthol Therapy',
    price: 279,
    originalPrice: 399,
    discount: '30% OFF',
    rating: 4.7,
    reviews: '340+',
    image: 'https://m.media-amazon.com/images/I/71hwj01UiPL._SL1000_.jpg',
    url: '/product/lucas-japanese-joint-pain-relief-massage-gel-100g',
    amazonUrl: 'https://www.amazon.in/dp/B0D49SK876',
  },
];

const QUICK_CATEGORY_PILLS = [
  { label: '✨ Korean De-Tan', to: '/category/skincare' },
  { label: '🌸 Kasturi Attars', to: '/category/fragrance-attar' },
  { label: '💆 Hair Oil Combs', to: '/category/hair-scalp-care' },
  { label: '🏠 Home & Kitchen', to: '/category/home-kitchen' },
  { label: '🐾 Pet & Baby Care', to: '/category/pet-baby-care' },
  { label: '🔧 Tools & Toys', to: '/category/tools-pest-toys' },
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

  const [mobileActiveTab, setMobileActiveTab] = useState(1); // default center card on mobile

  // Compute live product count per category
  const categoryCounts = productsData.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const bestSellingProducts = productsData
    .filter((p) => p.isBestSeller)
    .slice(0, 8);

  const featuredCollection = productsData
    .filter((p) => p.featured && p.brand === 'Lucas SKIN CARE')
    .slice(0, 4);

  const aavreTotal = productsData.filter((p) => p.brand === 'AAVRE').length;

  const aavreShowcase = productsData
    .filter((p) => p.brand === 'AAVRE' && p.featured)
    .slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. BRAND NEW LUXURY SHOWCASE HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5F3] via-[#FFF9F7] to-[#FDF0F4] border-b border-[#F3E5E0] pt-10 sm:pt-16 pb-12 sm:pb-20">
        {/* Soft Radial Ambient Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#E8A5B5]/25 to-[#FDE8EE]/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Editorial Title & Trust Pill */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E8A5B5] shadow-xs text-xs font-semibold text-[#292526]">
              <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center font-bold text-[10px] leading-none">
                a
              </span>
              <span>Official Amazon Stores: LUCAS SKIN CARE & AAVRE</span>
              <span className="text-[#8F8489]">•</span>
              <span className="text-amber-600 font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {productsData.length} Verified Products
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#292526] leading-[1.12] tracking-tight">
              Radiant Skin.{' '}
              <span className="text-[#B76E79] italic font-semibold">Sacred Scents & Smart Living.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#665E62] max-w-2xl mx-auto leading-relaxed">
              Explore Korean skincare & alcohol-free Kasturi attars from{' '}
              <strong className="text-[#292526] font-semibold">LUCAS SKIN CARE</strong> alongside
              hair care, home organizers, pet essentials & tools from{' '}
              <strong className="text-[#292526] font-semibold">AAVRE (THE MOUNTAIN)</strong>—all
              with{' '}
              <strong className="text-[#292526] font-semibold">
                Cash on Delivery (COD) & Amazon Protection
              </strong>.
            </p>

            {/* Top Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold tracking-wide shadow-[0_6px_20px_rgba(183,110,121,0.25)] hover:shadow-[0_10px_24px_rgba(183,110,121,0.35)] transition-all cursor-pointer"
              >
                <span>Browse All {productsData.length} Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={AMAZON_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#131921] hover:bg-[#232F3E] text-white text-sm font-semibold transition-all cursor-pointer group border border-[#232F3E]"
              >
                <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center text-[10px] font-bold leading-none">
                  a
                </span>
                <span>Lucas Amazon Store</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FF9900] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={AAVRE_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FDF1F4] text-[#292526] text-sm font-semibold transition-all cursor-pointer group border border-[#E8A5B5]"
              >
                <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center text-[10px] font-bold leading-none">
                  a
                </span>
                <span>AAVRE / The Mountain Store</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B76E79] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Quick Category Discovery Pills */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
              {QUICK_CATEGORY_PILLS.map((cat) => (
                <Link
                  key={cat.to}
                  to={cat.to}
                  className="px-3 py-1 rounded-full bg-white/80 hover:bg-[#FDF1F4] text-xs font-medium text-[#292526] hover:text-[#B76E79] border border-[#F3E5E0] hover:border-[#E8A5B5] transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Product Tab Switcher (Visible only on mobile) */}
          <div className="mt-8 flex md:hidden items-center justify-center gap-2">
            {HERO_TRIO.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMobileActiveTab(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  mobileActiveTab === idx
                    ? 'bg-[#B76E79] text-white shadow-xs'
                    : 'bg-white text-[#665E62] border border-[#F3E5E0]'
                }`}
              >
                {item.id === 'korean-detan'
                  ? '✨ De-Tan Cream'
                  : item.id === 'kasturi-attar'
                  ? '🌸 Kasturi Attar'
                  : '🌿 Pain Relief'}
              </button>
            ))}
          </div>

          {/* THE 3-PRODUCT FLOATING SHOWCASE STAGE */}
          <div className="mt-8 sm:mt-12">
            {/* Desktop: 3 Cards Grid / Mobile: Active Tab Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-end max-w-6xl mx-auto">
              {HERO_TRIO.map((product, idx) => {
                const isCenter = product.isHeroCenter;
                // On mobile, only display the active tab
                const isMobileHidden = mobileActiveTab !== idx ? 'hidden md:flex' : 'flex';

                return (
                  <div
                    key={product.id}
                    className={`${isMobileHidden} flex-col bg-white rounded-3xl border transition-all duration-300 ${
                      isCenter
                        ? 'border-[#B76E79]/40 shadow-[0_20px_50px_rgba(183,110,121,0.22)] md:-translate-y-4 ring-2 ring-[#B76E79]/20'
                        : 'border-[#F3E5E0] shadow-[0_10px_30px_rgba(41,37,38,0.06)] hover:border-[#E8A5B5] hover:shadow-[0_16px_36px_rgba(183,110,121,0.12)]'
                    } p-5 sm:p-6 relative group`}
                  >
                    {/* Top Tag & Discount */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                          isCenter
                            ? 'bg-[#B76E79] text-white'
                            : 'bg-[#FDF1F4] text-[#B76E79]'
                        }`}
                      >
                        {isCenter && <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />}
                        <span>{product.badge}</span>
                      </span>

                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                        {product.discount}
                      </span>
                    </div>

                    {/* Uncropped Image Stage */}
                    <div className="relative aspect-square w-full rounded-2xl bg-white p-4 flex items-center justify-center border border-[#F3E5E0]/60 mb-4 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-[#131921]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-xs">
                        <span className="text-[#FF9900]">✓</span>
                        <span>Amazon Prime</span>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-1.5">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-[#292526]">{product.rating}</span>
                        <span className="text-[11px] text-[#8F8489]">({product.reviews} reviews)</span>
                      </div>

                      <h2 className="font-serif text-base sm:text-lg font-bold text-[#292526] leading-snug line-clamp-2">
                        {product.title}
                      </h2>
                      <p className="text-xs text-[#665E62] line-clamp-1">{product.tagline}</p>

                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-xl sm:text-2xl font-bold text-[#292526]">
                          ₹{product.price}
                        </span>
                        <span className="text-xs text-[#8F8489] line-through">
                          ₹{product.originalPrice}
                        </span>
                        <span className="text-xs font-bold text-emerald-600">
                          Save ₹{product.originalPrice - product.price}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 grid grid-cols-2 gap-2">
                      <a
                        href={product.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-xs ${
                          isCenter
                            ? 'bg-[#FF9900] hover:bg-[#E88B00] text-[#131921]'
                            : 'bg-[#FF9900] hover:bg-[#E88B00] text-[#131921]'
                        }`}
                      >
                        <span>BUY ON AMAZON</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <Link
                        to={product.url}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-[#FDF1F4] hover:bg-[#FBE2E8] text-[#B76E79] font-bold text-xs sm:text-sm transition-colors"
                      >
                        <span>Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categoriesData.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              productCount={categoryCounts[category.name] || category.itemCount}
            />
          ))}
        </div>
      </section>

      {/* 3.5 OFFICIAL AMAZON BRAND STORES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
            2 Official Amazon India Storefronts
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
            Shop by Official Store
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFICIAL_STORES.map((store) => {
            const count = productsData.filter((p) => p.merchantId === store.id).length;
            return (
              <div
                key={store.id}
                className="rounded-3xl bg-white border border-[#F3E5E0] hover:border-[#E8A5B5] p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131921] text-white text-xs font-bold">
                      <span className="w-4 h-4 rounded bg-[#FF9900] text-[#131921] flex items-center justify-center text-[10px] font-black leading-none">
                        a
                      </span>
                      <span>Seller ID: {store.id}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FDF1F4] text-[#B76E79] text-xs font-bold">
                      {count} Products Live
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#292526]">
                    {store.sellerName}{' '}
                    <span className="text-base font-sans font-semibold text-[#B76E79]">
                      • {store.brand}
                    </span>
                  </h3>
                  <p className="text-sm text-[#665E62]">{store.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/shop?brand=${encodeURIComponent(store.brand)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Browse {store.brand} Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FF9900] hover:bg-[#E88B00] text-[#131921] text-xs sm:text-sm font-bold transition-colors"
                  >
                    <span>Open Amazon Storefront</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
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

      {/* 5.5 AAVRE (THE MOUNTAIN STORE) SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
              THE MOUNTAIN • Brand: AAVRE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
              Hair Care, Home & Everyday Essentials
            </h2>
            <p className="text-sm text-[#665E62] mt-1.5 max-w-xl">
              Discover {aavreTotal} practical essentials from our official AAVRE Amazon India storefront—crystal
              hair oil applicator combs, bathroom shelves, silicone spatulas, egg trays, pet & baby care, tools & toys.
            </p>
          </div>
          <Link
            to="/shop?brand=AAVRE"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E8A5B5] hover:bg-[#B76E79] hover:text-white hover:border-[#B76E79] text-sm font-semibold text-[#292526] transition-all self-start sm:self-auto"
          >
            <span>Explore All {aavreTotal} AAVRE Items</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProductGrid products={aavreShowcase} columns={4} />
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
