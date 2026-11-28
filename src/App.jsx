import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-16 h-16 rounded-full bg-[#FDF1F4] flex items-center justify-center mx-auto mb-5">
        <Sparkles className="w-8 h-8 text-[#B76E79]" />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B76E79] mb-2">
        404 Error
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mb-3">
        Page Not Found
      </h1>
      <p className="text-sm text-[#665E62] mb-8">
        The beauty page you’re looking for doesn’t exist or may have moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E8A5B5] hover:border-[#B76E79] text-[#292526] text-sm font-semibold transition-colors"
        >
          <span>Browse Catalog</span>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="category/:categorySlug" element={<Category />} />
          <Route path="product/:slug" element={<ProductDetails />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
