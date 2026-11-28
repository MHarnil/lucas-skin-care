import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Award,
  Truck,
  RotateCcw,
} from 'lucide-react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { useSEO } from '../hooks/useSEO';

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

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF1F4] via-[#FFF9F7] to-[#F9E6EC] border-b border-[#F3E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-[#E8A5B5]/60 text-xs font-semibold uppercase tracking-widest text-[#B76E79] shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Official Lucas Skin Care Store</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292526] leading-[1.1] tracking-tight">
                Discover Lucas{' '}
                <span className="text-[#B76E79] italic font-semibold">Skin Care</span>
              </h1>

              <p className="text-base sm:text-lg text-[#665E62] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Explore our full line of Korean De-Tan skincare, traditional Kasturi solid attars,
                Japanese joint pain relief massage gels, and exfoliating foot peel masks—all with
                direct purchase links to our official Amazon store.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm sm:text-base font-semibold tracking-wide shadow-[0_8px_24px_rgba(183,110,121,0.3)] hover:shadow-[0_12px_28px_rgba(183,110,121,0.4)] transition-all duration-200"
                >
                  <span>Shop Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/category/skincare"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#FDF1F4] text-[#292526] border border-[#E8A5B5] text-sm sm:text-base font-semibold transition-colors"
                >
                  <span>Explore Skincare</span>
                </Link>
              </div>

              {/* Trust Highlights */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-[#665E62]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B76E79]" />
                  100% Genuine Lucas Products
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF9900]" />
                  Direct Amazon Store Links
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2874F0]" />
                  Prime Delivery Available
                </span>
              </div>
            </div>

            {/* Hero Product Spotlight Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(183,110,121,0.18)] border border-white bg-white p-6 sm:p-8 flex flex-col items-center justify-center">
                <div className="relative aspect-[4/3] w-full max-w-md flex items-center justify-center">
                  <img
                    src="https://m.media-amazon.com/images/I/713S7fhXtDL._SL1000_.jpg"
                    alt="Lucas Skin Care Korean Tan Removal Cream"
                    className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-md"
                  />
                </div>

                {/* Floating Editorial Badge */}
                <div className="w-full mt-4 bg-[#FFF9F7] rounded-2xl p-3.5 sm:p-4 border border-[#F3E5E0] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF1F4] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-[#B76E79]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B76E79]">
                        Amazon Customer Favorite
                      </p>
                      <p className="font-serif text-sm font-semibold text-[#292526]">
                        Korean Tan Removal Cream & Kasturi Attars
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/product/lucas-korean-tan-removal-face-cream-200g"
                    className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-xs font-semibold transition-colors"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amazon Confidence & Trust Banner */}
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

      {/* 2. SHOP BY CATEGORY */}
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

      {/* 3. BEST SELLING PRODUCTS */}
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

      {/* 4. FEATURED COLLECTION */}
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

      {/* 5. WHY SHOP WITH US */}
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
