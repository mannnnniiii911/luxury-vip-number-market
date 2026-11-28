'use client';

import React from 'react';

interface TrendingCollectionsProps {
  onSelectCategory: (cat: string) => void;
}

const OFFERS = [
  {
    tag: 'HOT DROP // 30% OFF',
    title: '00001 SERIES',
    desc: 'Ultra-rare ending with 00001. Instant executive status.',
    category: '00001',
    cta: 'SHOP 00001',
  },
  {
    tag: 'LIMITED // BESTSELLER',
    title: '88888 REPEATS',
    desc: '5 to 7 repeating 8s for maximum recall & prosperity.',
    category: '88888',
    cta: 'SHOP 88888',
  },
  {
    tag: 'SPECIAL OFFER // 25% OFF',
    title: '22222 PATTERNS',
    desc: 'Clean symmetrical 22222 endings at unbeatable prices.',
    category: '22222',
    cta: 'SHOP 22222',
  },
];

export const TrendingCollections: React.FC<TrendingCollectionsProps> = ({ onSelectCategory }) => {
  const handleSelect = (cat: string) => {
    onSelectCategory(cat);
    const el = document.getElementById('numbers-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="offers-section"
      className="bg-[#080808] text-[#F6F4EE] border-y-2 border-[#080808] px-4 lg:px-8 py-10 mt-6"
      data-purpose="trending-collections"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block bg-[#FF4B0A] text-white text-[11px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 mb-2">
            EXCLUSIVE OFFERS
          </span>
          <h3 className="font-display text-4xl sm:text-5xl text-[#06C3DF] uppercase leading-none">
            CURATED VIP DROPS
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#F6F4EE]/80 max-w-sm font-medium">
          Hand-picked high-demand patterns with instant MNP porting across all Indian telecom circles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {OFFERS.map((offer) => (
          <div
            key={offer.title}
            onClick={() => handleSelect(offer.category)}
            className="bg-[#121212] border-2 border-[#06C3DF] p-5 flex flex-col justify-between cursor-pointer hover:bg-[#1A1A1A] hover:border-[#FF4B0A] transition-colors group"
          >
            <div>
              <span className="inline-block bg-[#FF4B0A] text-white text-[10px] font-extrabold uppercase tracking-[0.15em] px-2 py-0.5">
                {offer.tag}
              </span>
              <h4 className="font-display text-3xl text-white uppercase mt-3 group-hover:text-[#06C3DF] transition-colors">
                {offer.title}
              </h4>
              <p className="text-xs text-[#F6F4EE]/75 mt-1.5 leading-relaxed">
                {offer.desc}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-white/15 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#06C3DF]">
                {offer.cta}
              </span>
              <span className="text-[#FF4B0A] font-extrabold text-sm group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
