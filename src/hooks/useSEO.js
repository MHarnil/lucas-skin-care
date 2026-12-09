import { useEffect } from 'react';

const DEFAULT_TITLE = 'LUCAS SKIN CARE & AAVRE | Official Amazon Catalog';
const DEFAULT_DESCRIPTION =
  'Official catalog of Lucas Skin Care & AAVRE (THE MOUNTAIN) — Korean De-Tan skincare, Kasturi paste attars, hair oil applicators, kitchen organizers, and pet care essentials. Shop directly on Amazon.';

function setMetaTag(selector, attrName, attrValue, content) {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image,
  type = 'website',
  productData = null,
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | LUCAS & AAVRE Official Store` : DEFAULT_TITLE;
    document.title = fullTitle;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', window.location.href);

    if (image) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
      setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    }

    // Optional JSON-LD structured data for Product pages
    const existingScript = document.getElementById('seo-json-ld');
    if (existingScript) {
      existingScript.remove();
    }

    if (productData) {
      const script = document.createElement('script');
      script.id = 'seo-json-ld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: productData.name,
        image: productData.images,
        description: productData.shortDescription || productData.description,
        brand: {
          '@type': 'Brand',
          name: productData.brand,
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: productData.price,
          availability: productData.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        },
      });
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById('seo-json-ld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, image, type, productData]);
}
