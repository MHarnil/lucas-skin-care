import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { formatPrice, getDiscountPercentage } from '../utils/helpers';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const discount = getDiscountPercentage(
    product.price,
    product.originalPrice,
    product.discount
  );

  const primaryImage =
    !imgError && product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80';

  const hasAmazon = Boolean(product.amazonUrl && product.amazonUrl.trim() !== '');
  const hasFlipkart = Boolean(product.flipkartUrl && product.flipkartUrl.trim() !== '');

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#F3E5E0] overflow-hidden shadow-[0_2px_12px_rgba(41,37,38,0.03)] hover:shadow-[0_12px_28px_rgba(183,110,121,0.12)] hover:border-[#E8A5B5]/70 transition-all duration-300">
      {/* Image Wrapper - Perfect Clean Contain for E-commerce Pack Shots */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-square bg-white p-4 sm:p-5 overflow-hidden flex items-center justify-center border-b border-[#F3E5E0]/60"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={primaryImage}
          alt={`${product.name} by ${product.brand}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {discount > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-[#B76E79] text-white shadow-2xs">
              {discount}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-[#292526] text-white shadow-2xs">
              Bestseller
            </span>
          )}
          {!product.isBestSeller && product.isNew && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-emerald-700 text-white">
              New
            </span>
          )}
        </div>

        {/* Category Pill */}
        <div className="absolute bottom-2.5 left-2.5 z-10 pointer-events-none">
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#FFF9F7]/95 text-[#665E62] border border-[#F3E5E0] shadow-2xs">
            {product.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B76E79] truncate">
            {product.brand}
          </span>
          {product.rating && (
            <span className="inline-flex items-center gap-0.5 text-xs font-medium text-[#292526] shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#E8A5B5] text-[#B76E79]" />
              {product.rating}
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-serif text-sm sm:text-base font-semibold text-[#292526] group-hover:text-[#B76E79] transition-colors line-clamp-2 leading-snug mb-2"
        >
          {product.name}
        </Link>

        {/* Price Row */}
        <div className="mt-auto pt-1">
          <div className="flex items-baseline gap-2 flex-wrap mb-3">
            <span className="text-base sm:text-lg font-bold text-[#292526]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs sm:text-sm text-[#8F8489] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Marketplace Availability Badges */}
          {(hasAmazon || hasFlipkart) && (
            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              <span className="text-[10px] text-[#8F8489]">Available on:</span>
              {hasAmazon && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FF9900]/15 text-[#995C00]">
                  Amazon
                </span>
              )}
              {hasFlipkart && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#2874F0]/12 text-[#1A5CBF]">
                  Flipkart
                </span>
              )}
            </div>
          )}

          {/* Amazon Trust & Fulfillment Badge */}
          {hasAmazon && (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50/90 border border-emerald-200/70 rounded-lg px-2.5 py-1 mb-2.5">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] font-black shrink-0">
                ✓
              </span>
              <span className="truncate">Fulfilled by Amazon • 100% Genuine</span>
            </div>
          )}

          {/* View Details Button */}
          <Link
            to={`/product/${product.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#FFF9F7] hover:bg-[#B76E79] text-[#292526] hover:text-white border border-[#E8A5B5]/60 hover:border-[#B76E79] text-xs sm:text-sm font-semibold transition-all duration-200"
          >
            <span>View Details & Buy</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
