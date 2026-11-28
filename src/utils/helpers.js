// Editable Brand Identity - Updated for the User's Actual Amazon Brand
export const BRAND_NAME = 'LUCAS';
export const BRAND_TAGLINE = 'SKIN CARE';

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-200', label: 'Under ₹200', min: 0, max: 199 },
  { id: '200-300', label: '₹200 – ₹300', min: 200, max: 300 },
  { id: 'above-300', label: 'Above ₹300', min: 301, max: Infinity },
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
      (p.shortDescription && p.shortDescription.toLowerCase().includes(q))
  );
}
