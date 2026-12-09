import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_NAME, BRAND_TAGLINE, OFFICIAL_STORES } from '../utils/helpers';
import categoriesData from '../data/categories.json';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    href: 'https://pinterest.com',
    svg: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 20l4-9" />
        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#292526] text-[#FFF9F7] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand About */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-[0.18em] text-white">
                {BRAND_NAME}
              </span>
              <span className="text-[10px] font-semibold tracking-[0.38em] text-[#E8A5B5] mt-1">
                {BRAND_TAGLINE}
              </span>
            </Link>
            <p className="text-sm text-[#D6C9CD] leading-relaxed">
              Your official brand catalog for Lucas Skin Care & AAVRE (THE MOUNTAIN) on Amazon
              India—featuring Korean skincare, Kasturi attars, hair care, home & kitchen organizers,
              and pet essentials with direct verified Amazon checkout.
            </p>
            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#B76E79] flex items-center justify-center text-[#FFF9F7] transition-colors"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6C9CD]">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop All Products', to: '/shop' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#E8A5B5] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6C9CD]">
              {categoriesData.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="hover:text-[#E8A5B5] transition-colors inline-block"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-[#D6C9CD]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8A5B5] shrink-0 mt-0.5" />
                <span>Suite 402, Rose Galleria, Bandra West, Mumbai, India 400050</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E8A5B5] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#E8A5B5] transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E8A5B5] shrink-0" />
                <a
                  href="mailto:care@lucasskincare.in"
                  className="hover:text-[#E8A5B5] transition-colors"
                >
                  care@lucasskincare.in
                </a>
              </li>
            </ul>
            <div className="mt-5 p-4 rounded-2xl bg-[#131921] border border-[#232F3E] space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-[#232F3E] text-[#FF9900] flex items-center justify-center text-xs font-bold leading-none">
                  a
                </span>
                <p className="text-xs text-[#FF9900] font-bold">
                  Official Amazon Verified Stores
                </p>
              </div>
              <div className="space-y-1.5 text-[11px] text-[#A6B2BA] leading-relaxed">
                {OFFICIAL_STORES.map((store) => (
                  <p key={store.id}>
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#FF9900] font-semibold underline decoration-white/25"
                    >
                      {store.sellerName} ({store.brand})
                    </a>{' '}
                    • ID: {store.id}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] text-white">
                <span className="px-2 py-0.5 rounded bg-white/10">Amazon Pay</span>
                <span className="px-2 py-0.5 rounded bg-white/10">Cash on Delivery</span>
                <span className="px-2 py-0.5 rounded bg-white/10">UPI</span>
                <span className="px-2 py-0.5 rounded bg-white/10">Cards</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B5A7AB]">
          <p>
            © {CURRENT_YEAR} {BRAND_NAME} {BRAND_TAGLINE}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Secure checkout, packing, delivery & returns handled directly by Amazon India.
          </p>
        </div>
      </div>
    </footer>
  );
}
