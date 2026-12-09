import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Star,
  Share2,
  Check,
  Sparkles,
  ArrowLeft,
  PackageCheck,
  ExternalLink,
  ShieldCheck,
  Truck,
  RotateCcw,
  Banknote,
} from 'lucide-react';
import productsData from '../data/products.json';
import MarketplaceButtons from '../components/MarketplaceButtons';
import ProductGrid from '../components/ProductGrid';
import { formatPrice, getDiscountPercentage, categoryToSlug } from '../utils/helpers';
import { useSEO } from '../hooks/useSEO';

export default function ProductDetails() {
  const { slug } = useParams();
  return <ProductDetailsView key={slug} slug={slug} />;
}

function ProductDetailsView({ slug }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const product = useMemo(
    () => productsData.find((p) => p.slug === slug),
    [slug]
  );

  useSEO({
    title: product ? `${product.name} by ${product.brand}` : 'Product Not Found',
    description: product
      ? `${product.shortDescription} Buy ${product.name} by ${product.brand} directly on Amazon or Flipkart.`
      : 'Browse our curated cosmetics and beauty product catalog.',
    image: product?.images?.[0],
    type: product ? 'product' : 'website',
    productData: product || null,
  });

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = productsData.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    if (sameCategory.length >= 4) return sameCategory.slice(0, 4);
    const others = productsData.filter(
      (p) => p.id !== product.id && !sameCategory.some((sc) => sc.id === p.id)
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[#FDF1F4] flex items-center justify-center mx-auto mb-5">
          <Sparkles className="w-8 h-8 text-[#B76E79]" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#292526] mb-3">
          Product Not Found
        </h1>
        <p className="text-sm text-[#665E62] mb-8">
          The product you’re looking for may have been moved or is no longer in our catalog.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore All Products</span>
        </Link>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'];

  const discount = getDiscountPercentage(
    product.price,
    product.originalPrice,
    product.discount
  );

  const hasAmazon = Boolean(product.amazonUrl && product.amazonUrl.trim() !== '');
  const hasFlipkart = Boolean(product.flipkartUrl && product.flipkartUrl.trim() !== '');

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // User dismissed share sheet or clipboard unavailable
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 sm:pb-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#8F8489] mb-6 sm:mb-8"
      >
        <Link to="/" className="hover:text-[#B76E79] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#B76E79] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/category/${categoryToSlug(product.category)}`}
          className="hover:text-[#B76E79] transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#292526] font-medium line-clamp-1">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Product Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square sm:aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-[#F3E5E0] shadow-sm group p-6 sm:p-10 flex items-center justify-center">
            <img
              src={images[activeImageIndex]}
              alt={`${product.name} - Image ${activeImageIndex + 1}`}
              className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {discount > 0 && (
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold tracking-wide bg-[#B76E79] text-white shadow-sm">
                  {discount}% OFF
                </span>
              )}
              {product.isBestSeller && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/95 text-[#292526] shadow-xs">
                  Bestseller
                </span>
              )}
            </div>

            {/* Prev / Next Gallery Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous product image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#292526] shadow-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next product image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#292526] shadow-md flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-white p-2 flex items-center justify-center ${
                    activeImageIndex === idx
                      ? 'border-[#B76E79] ring-2 ring-[#E8A5B5]/40'
                      : 'border-[#F3E5E0] opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="max-h-full max-w-full w-auto h-auto object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Purchase Actions */}
        <div className="lg:col-span-6 space-y-6">
          {/* Brand, Category & Share */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B76E79]">
                {product.brand}
              </span>
              <span className="text-[#E8A5B5]">•</span>
              <Link
                to={`/category/${categoryToSlug(product.category)}`}
                className="text-xs font-medium text-[#665E62] hover:text-[#B76E79] transition-colors"
              >
                {product.category}
              </Link>
            </div>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share product"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#F3E5E0] hover:border-[#E8A5B5] text-xs font-medium text-[#665E62] hover:text-[#292526] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>

          {/* Product Title */}
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#292526] leading-tight">
              {product.name}
            </h1>
            {product.shortDescription && (
              <p className="text-sm sm:text-base text-[#665E62] mt-2.5 leading-relaxed">
                {product.shortDescription}
              </p>
            )}
          </div>

          {/* Rating & Stock Status */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {product.rating && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF1F4] text-[#292526]">
                <Star className="w-4 h-4 fill-[#B76E79] text-[#B76E79]" />
                <span className="font-bold">{product.rating}</span>
                {Boolean(product.reviewsCount) && (
                  <span className="text-xs text-[#665E62]">
                    ({product.reviewsCount} reviews)
                  </span>
                )}
              </div>
            )}

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                product.inStock ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              <PackageCheck className="w-4 h-4" />
              {product.inStock ? 'Available Online' : 'Check Marketplace Availability'}
            </span>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-white border border-[#F3E5E0]">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl sm:text-4xl font-bold text-[#292526]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-[#8F8489] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF1F4] text-[#B76E79]">
                      Save {discount}%
                    </span>
                  )}
                </>
              )}
            </div>
            <p className="text-xs text-[#8F8489] mt-1.5">
              Indicative price inclusive of all taxes. Final price & offers apply on Amazon /
              Flipkart.
            </p>
          </div>

          {/* Available Marketplace Options & Direct Purchase Buttons */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8A5B5]/60 shadow-[0_4px_20px_rgba(183,110,121,0.08)] space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-serif text-lg font-semibold text-[#292526]">
                Available Marketplace Options
              </h2>
              <div className="flex items-center gap-1.5">
                {hasAmazon && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FF9900]/15 text-[#995C00]">
                    Amazon India
                  </span>
                )}
                {hasFlipkart && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2874F0]/12 text-[#1A5CBF]">
                    Flipkart
                  </span>
                )}
              </div>
            </div>

            <MarketplaceButtons
              amazonUrl={product.amazonUrl}
              flipkartUrl={product.flipkartUrl}
              productName={product.name}
            />

            {/* Official Amazon Buyer Protection & Trust Signals */}
            {hasAmazon && (
              <div className="pt-3 border-t border-[#F3E5E0] space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#131921]">
                    <span className="w-4 h-4 rounded bg-[#232F3E] text-[#FF9900] flex items-center justify-center text-[10px] font-black">
                      a
                    </span>
                    <span>
                      Verified Store: {product.storeName || 'LUCAS SKIN CARE'} (ID:{' '}
                      {product.merchantId || 'A3KB9SSR8RLK50'})
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    100% Genuine {product.brand} Stock
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0]">
                    <Truck className="w-3.5 h-3.5 text-[#FF9900] shrink-0" />
                    <span className="text-[#292526] font-medium text-[11px]">Fast Prime Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-[#292526] font-medium text-[11px]">A-to-z Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0]">
                    <RotateCcw className="w-3.5 h-3.5 text-[#B76E79] shrink-0" />
                    <span className="text-[#292526] font-medium text-[11px]">7-Day Easy Returns</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0]">
                    <Banknote className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="text-[#292526] font-medium text-[11px]">Cash on Delivery (COD)</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Product Description */}
          <div className="pt-2 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#292526]">
              About This Product
            </h2>
            <p className="text-sm sm:text-base text-[#595254] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <div className="pt-2 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-[#292526]">
                Key Features & Benefits
              </h2>
              <ul className="space-y-2.5">
                {product.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-[#595254]"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#B76E79] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications Table */}
          {product.specifications &&
            Object.keys(product.specifications).length > 0 && (
              <div className="pt-2 space-y-3">
                <h2 className="font-serif text-xl font-semibold text-[#292526]">
                  Specifications
                </h2>
                <div className="rounded-2xl overflow-hidden border border-[#F3E5E0] bg-white">
                  <dl className="divide-y divide-[#F3E5E0]">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div
                        key={key}
                        className="grid grid-cols-3 gap-4 px-4 sm:px-5 py-3 text-sm"
                      >
                        <dt className="font-semibold text-[#292526]">{key}</dt>
                        <dd className="col-span-2 text-[#665E62]">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-24 pt-12 border-t border-[#F3E5E0]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
                Curated For You
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292526] mt-1">
                You May Also Like
              </h2>
            </div>
            <Link
              to={`/category/${categoryToSlug(product.category)}`}
              className="text-sm font-semibold text-[#B76E79] hover:text-[#9A535E] transition-colors"
            >
              More in {product.category}
            </Link>
          </div>
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}

      {/* Mobile Sticky Bottom Purchase Bar */}
      {(hasAmazon || hasFlipkart) && (
        <aside
          aria-label="Sticky purchase bar"
          className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-[#F3E5E0] shadow-[0_-4px_24px_rgba(41,37,38,0.12)] px-4 py-3"
        >
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            {/* Left: Thumbnail & Price */}
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#F3E5E0] p-1 flex items-center justify-center shrink-0">
                <img
                  src={images[0]}
                  alt={product.name}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#292526] truncate">
                  {product.name}
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-[#292526]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-[11px] text-[#8F8489] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Sticky Amazon Button */}
            <div className="shrink-0 flex items-center gap-2">
              {hasAmazon && (
                <a
                  href={product.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buy ${product.name} on Amazon`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#111111] font-bold text-xs tracking-wide shadow-sm active:scale-95 transition-all"
                >
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#232F3E] text-[#FF9900] text-[10px] font-extrabold leading-none">
                    a
                  </span>
                  <span>BUY ON AMAZON</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}

              {!hasAmazon && hasFlipkart && (
                <a
                  href={product.flipkartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buy ${product.name} on Flipkart`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2874F0] hover:bg-[#1B5FD1] text-white font-bold text-xs tracking-wide shadow-sm active:scale-95 transition-all"
                >
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#FFE500] text-[#2874F0] text-[10px] font-extrabold italic leading-none">
                    F
                  </span>
                  <span>BUY ON FLIPKART</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
