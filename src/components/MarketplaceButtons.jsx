import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

export default function MarketplaceButtons({
  amazonUrl,
  flipkartUrl,
  productName,
  size = 'lg',
  showTrustNote = true,
}) {
  const hasAmazon = Boolean(amazonUrl && amazonUrl.trim() !== '');
  const hasFlipkart = Boolean(flipkartUrl && flipkartUrl.trim() !== '');

  if (!hasAmazon && !hasFlipkart) {
    return (
      <div className="rounded-2xl border border-[#F3E5E0] bg-[#FDF4F0] px-5 py-4 text-sm text-[#665E62]">
        Currently unavailable on online marketplaces. Please check back soon.
      </div>
    );
  }

  const buttonPadding = size === 'sm' ? 'px-4 py-2.5 text-xs' : 'px-6 py-4 text-sm sm:text-base';

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {hasAmazon && (
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buy ${productName || 'this product'} on Amazon`}
            className={`group relative flex items-center justify-center gap-2.5 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#111111] font-bold tracking-wide shadow-sm hover:shadow-md transition-all duration-200 ${buttonPadding} ${
              !hasFlipkart ? 'sm:col-span-2' : ''
            }`}
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#232F3E] text-[#FF9900] text-xs font-extrabold leading-none">
              a
            </span>
            <span>BUY ON AMAZON</span>
            <ExternalLink className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        )}

        {hasFlipkart && (
          <a
            href={flipkartUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buy ${productName || 'this product'} on Flipkart`}
            className={`group relative flex items-center justify-center gap-2.5 rounded-xl bg-[#2874F0] hover:bg-[#1B5FD1] text-white font-bold tracking-wide shadow-sm hover:shadow-md transition-all duration-200 ${buttonPadding} ${
              !hasAmazon ? 'sm:col-span-2' : ''
            }`}
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#FFE500] text-[#2874F0] text-xs font-extrabold italic leading-none">
              F
            </span>
            <span>BUY ON FLIPKART</span>
            <ExternalLink className="w-4 h-4 opacity-85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        )}
      </div>

      {showTrustNote && (
        <p className="flex items-center gap-1.5 text-xs text-[#665E62] pt-1">
          <ShieldCheck className="w-4 h-4 text-[#B76E79] shrink-0" />
          <span>
            Direct checkout via official{' '}
            {hasAmazon && hasFlipkart
              ? 'Amazon & Flipkart'
              : hasAmazon
              ? 'Amazon'
              : 'Flipkart'}{' '}
            listings. Opens safely in a new tab.
          </span>
        </p>
      )}
    </div>
  );
}
