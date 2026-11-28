import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart, Globe, ArrowRight } from 'lucide-react';
import { BRAND_NAME, BRAND_TAGLINE } from '../utils/helpers';
import { useSEO } from '../hooks/useSEO';

const VALUES = [
  {
    icon: Sparkles,
    title: 'Thoughtful Curation',
    description:
      'Rather than overwhelming you with thousands of generic listings, our beauty editors research ingredient lists, reviews, and performance to feature only standout products.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Marketplace Confidence',
    description:
      'Every product links straight to Amazon India or Flipkart so you enjoy verified seller authenticity, Prime/Plus delivery speeds, and hassle-free returns.',
  },
  {
    icon: Heart,
    title: 'Clean & Cruelty-Free Focus',
    description:
      'We prioritize dermatologically tested, paraben-free, and cruelty-free formulations crafted to celebrate every skin tone and hair texture.',
  },
  {
    icon: Globe,
    title: 'Global & Indian Excellence',
    description:
      'From French perfumery and Korean cleansing balms to beloved Indian botanical labs, our catalog unites the best of global beauty in one refined place.',
  },
];

export default function About() {
  useSEO({
    title: 'About Us',
    description: `Learn about ${BRAND_NAME} ${BRAND_TAGLINE} — our beauty curation philosophy and why we connect shoppers directly with Amazon and Flipkart.`,
  });

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#FDF1F4] via-[#FFF9F7] to-[#FCEBF0] border-b border-[#F3E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#E8A5B5]/70 text-xs font-bold uppercase tracking-widest text-[#B76E79]">
                Our Story
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#292526] leading-tight">
                Curated Beauty,{' '}
                <span className="text-[#B76E79] italic">Effortless Shopping</span>
              </h1>
              <p className="text-base text-[#665E62] leading-relaxed">
                {BRAND_NAME} {BRAND_TAGLINE} is dedicated to delivering high-performance personal care,
                from advanced Korean De-Tan skincare and traditional alcohol-free Kasturi solid attars
                to soothing Japanese muscle relief massage balms and rejuvenating foot peel treatments.
              </p>
              <p className="text-base text-[#665E62] leading-relaxed">
                Our catalog showcases our complete product range with direct, seamless links to our official
                Amazon India store—ensuring you always receive 100% genuine products, fast delivery, and
                Amazon buyer protection.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white shadow-[0_16px_40px_rgba(183,110,121,0.16)] aspect-[4/3] bg-white">
                <img
                  src="https://m.media-amazon.com/images/I/717dv0z51JL._AC_UY800_.jpg"
                  alt="Lucas Skin Care Kasturi Attar and Beauty Products"
                  className="w-full h-full object-contain p-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
            What Guides Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292526] mt-1.5">
            Our Beauty Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-[#F3E5E0] shadow-xs hover:border-[#E8A5B5] transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FDF1F4] flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-[#B76E79]" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#292526] mb-2.5">
                {title}
              </h3>
              <p className="text-sm sm:text-base text-[#665E62] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-[#292526] text-white p-8 sm:p-12 lg:p-14">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E8A5B5]">
              Simple & Transparent
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1.5">
              How Our Catalog Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Explore & Compare',
                desc: 'Browse by category, skin concern, brand, or price to find products that truly fit your routine.',
              },
              {
                step: '02',
                title: 'Inspect Every Detail',
                desc: 'Read clear ingredient highlights, benefits, and specifications—free from clutter or popups.',
              },
              {
                step: '03',
                title: 'Buy on Amazon or Flipkart',
                desc: 'Tap your preferred marketplace button to open the exact product page and complete checkout securely.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <span className="font-serif text-3xl font-bold text-[#E8A5B5]">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg font-semibold text-white mt-3 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#D6C9CD] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#D6C9CD]">
              Ready to refresh your vanity with dermatologist-loved picks?
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E8A5B5] hover:bg-[#D4889B] text-[#292526] text-sm font-bold transition-colors"
            >
              <span>Explore the Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
