import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, productCount }) {
  const count = productCount !== undefined ? productCount : category.itemCount;

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#F3E5E0] shadow-[0_2px_12px_rgba(41,37,38,0.03)] hover:shadow-[0_12px_28px_rgba(183,110,121,0.14)] hover:border-[#E8A5B5] transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-white p-4 flex items-center justify-center border-b border-[#F3E5E0]/60">
        <img
          src={category.image}
          alt={`${category.name} collection`}
          loading="lazy"
          className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-108 transition-transform duration-300 ease-out"
        />
        <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 border border-[#F3E5E0] flex items-center justify-center text-[#665E62] group-hover:bg-[#B76E79] group-hover:text-white group-hover:border-[#B76E79] transition-colors shadow-2xs">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="p-3 text-center bg-[#FFF9F7] group-hover:bg-[#FDF1F4] transition-colors">
        <h3 className="font-serif text-sm font-semibold text-[#292526] group-hover:text-[#B76E79] transition-colors truncate">
          {category.name}
        </h3>
        <p className="text-[11px] font-medium text-[#8F8489] mt-0.5">
          {count} {count === 1 ? 'Product' : 'Products'}
        </p>
      </div>
    </Link>
  );
}
