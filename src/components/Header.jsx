import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Menu, X, ShieldCheck } from 'lucide-react';
import SearchBar from './SearchBar';
import { BRAND_NAME, BRAND_TAGLINE } from '../utils/helpers';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Skincare', to: '/category/skincare' },
  { label: 'Fragrance', to: '/category/fragrance-attar' },
  { label: 'Hair Care', to: '/category/hair-scalp-care' },
  { label: 'Home & Kitchen', to: '/category/home-kitchen' },
  { label: 'Pet & Baby', to: '/category/pet-baby-care' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const location = useLocation();
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [searchPath, setSearchPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileMenuOpen = mobileMenuPath === location.pathname;
  const searchOpen = searchPath === location.pathname;

  const setMobileMenuOpen = (open) =>
    setMobileMenuPath(open ? location.pathname : null);
  const setSearchOpen = (open) =>
    setSearchPath(open ? location.pathname : null);

  // Sticky shadow transition on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close overlays on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuPath(null);
        setSearchPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Amazon Verified Merchant Announcement Strip */}
      <div className="bg-[#131921] text-[#FFF9F7] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide border-b border-[#232F3E]">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#FF9900]">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#232F3E] text-[#FF9900] text-[10px] font-extrabold leading-none">
              a
            </span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF9900]" />
            <span>Official Amazon Verified Brand Stores</span>
          </span>
          <span className="text-[#8F8489] hidden sm:inline">•</span>
          <span className="text-[#F3E5E0]">
            100% Genuine Lucas Skin Care & AAVRE Products • Fulfilled by Amazon India with A-to-z Guarantee & Cash on Delivery (COD)
          </span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(41,37,38,0.06)] border-b border-[#F3E5E0]'
            : 'bg-white border-b border-[#F3E5E0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden p-2 -ml-2 rounded-full text-[#292526] hover:bg-[#FDF1F4] hover:text-[#B76E79] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0 group"
              aria-label={`${BRAND_NAME} ${BRAND_TAGLINE} Home`}
            >
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.18em] text-[#292526] group-hover:text-[#B76E79] transition-colors">
                  {BRAND_NAME}
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.38em] text-[#B76E79] mt-0.5">
                  {BRAND_TAGLINE}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-1 2xl:gap-2"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#B76E79] bg-[#FDF1F4] font-semibold'
                        : 'text-[#292526] hover:text-[#B76E79] hover:bg-[#FFF9F7]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Right Action: Search Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#FFF9F7] hover:bg-[#FDF1F4] border border-[#F3E5E0] hover:border-[#E8A5B5] text-[#292526] hover:text-[#B76E79] transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                <span className="hidden sm:inline text-xs font-medium text-[#665E62]">
                  Search
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#292526]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F3E5E0]">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg font-bold tracking-[0.18em] text-[#292526]">
                  {BRAND_NAME}
                </span>
                <span className="text-[9px] font-semibold tracking-[0.35em] text-[#B76E79] mt-0.5">
                  {BRAND_TAGLINE}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-full text-[#665E62] hover:bg-[#FDF1F4] hover:text-[#292526] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FDF1F4] text-[#B76E79] font-semibold'
                        : 'text-[#292526] hover:bg-[#FFF9F7] hover:text-[#B76E79]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="pt-4 mt-4 border-t border-[#F3E5E0]">
                <p className="px-4 text-[11px] font-bold uppercase tracking-widest text-[#8F8489] mb-2">
                  More Collections
                </p>
                {[
                  { label: 'Pain Relief & Wellness', to: '/category/pain-relief-wellness' },
                  { label: 'Foot Care', to: '/category/foot-care' },
                  { label: 'Makeup', to: '/category/makeup' },
                  { label: 'Nail Care & Beauty Tools', to: '/category/nail-care-beauty-tools' },
                  { label: 'Tools, Pest Control & Toys', to: '/category/tools-pest-toys' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className="block px-4 py-2.5 rounded-xl text-sm text-[#665E62] hover:bg-[#FFF9F7] hover:text-[#B76E79]"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </nav>

            <div className="p-4 border-t border-[#F3E5E0] bg-[#FFF9F7]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-[#E8A5B5] text-sm font-semibold text-[#292526] hover:border-[#B76E79] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#B76E79]" />
                <span>Search Products</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search catalog"
        >
          <div
            className="fixed inset-0 bg-[#292526]/50 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#F3E5E0] p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#292526]">
                Search Official Catalog
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-full text-[#665E62] hover:bg-[#FDF1F4] hover:text-[#292526] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <SearchBar
              mode="modal"
              autoFocus
              onClose={() => setSearchOpen(false)}
              placeholder="Search by product name, brand, or category..."
            />
          </div>
        </div>
      )}
    </>
  );
}
