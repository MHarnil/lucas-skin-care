// Official Amazon Storefronts & Brand Identity
export const BRAND_NAME = 'LUCAS & AAVRE';
export const BRAND_TAGLINE = 'OFFICIAL STORE';

export const OFFICIAL_STORES = [
  {
    id: 'A3KB9SSR8RLK50',
    brand: 'Lucas SKIN CARE',
    sellerName: 'LUCAS SKIN CARE',
    tagline: 'Skincare, Kasturi Attars, Wellness & Beauty',
    url: 'https://www.amazon.in/s?me=A3KB9SSR8RLK50&marketplaceID=A21TJRUUN4KGV',
  },
  {
    id: 'A3DOYE5OE2CDBT',
    brand: 'AAVRE',
    sellerName: 'THE MOUNTAIN',
    tagline: 'Hair Care, Home & Kitchen, Pet Care & Lifestyle',
    url: 'https://www.amazon.in/s?i=merchant-items&me=A3DOYE5OE2CDBT&marketplaceID=A21TJRUUN4KGV',
  },
];

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-200', label: 'Under ₹200', min: 0, max: 199 },
  { id: '200-300', label: '₹200 – ₹300', min: 200, max: 300 },
  { id: '301-500', label: '₹301 – ₹500', min: 301, max: 500 },
  { id: 'above-500', label: 'Above ₹500', min: 501, max: Infinity },
];

export function formatPrice(amount) {
  if (typeof amount !== 'number') return '';
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function categoryToSlug(categoryName) {
  if (!categoryName) return '';
  const mapping = {
    'Skincare': 'skincare',
    'Fragrance & Attar': 'fragrance-attar',
    'Pain Relief & Wellness': 'pain-relief-wellness',
    'Foot Care': 'foot-care',
    'Makeup': 'makeup',
    'Nail Care & Beauty Tools': 'nail-care-beauty-tools',
    'Hair & Scalp Care': 'hair-scalp-care',
    'Home & Kitchen': 'home-kitchen',
    'Pet & Baby Care': 'pet-baby-care',
    'Tools, Pest Control & Toys': 'tools-pest-toys',
  };
  if (mapping[categoryName]) return mapping[categoryName];
  return categoryName.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}

export function getDiscountPercentage(price, originalPrice, explicitDiscount) {
  if (explicitDiscount && explicitDiscount > 0) return explicitDiscount;
  if (originalPrice && originalPrice > price) {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }
  return 0;
}

export function searchProducts(products, query) {
  if (!query || !query.trim()) return products;
  const q = query.trim().toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.storeName && p.storeName.toLowerCase().includes(q)) ||
      (p.shortDescription && p.shortDescription.toLowerCase().includes(q))
  );
}
