'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { analyzeNumberPattern } from '@/lib/patterns';

interface TrendingCollectionsProps {
  allNumbers?: VipNumber[];
  onSelectCategory: (cat: string) => void;
}

const COLLECTIONS = [
  {
    key: 'Exclusive',
    tag: 'SIGNATURE SERIES',
    title: 'EXCLUSIVE 00001 & 99999',
    desc: 'Low-serial executive endings & full-digit flagship numbers.',
    category: '00001',
    featured: true,
    match: (n: VipNumber) => n.rawNumber.endsWith('00001') || n.rawNumber.includes('99999'),
  },
  {
    key: 'Repeating',
    tag: 'HIGH RECALL',
    title: 'REPEATING DIGITS',
    desc: 'Four to seven consecutive repeating digits (88888, 9999).',
    category: '88888',
    featured: false,
    match: (n: VipNumber) => analyzeNumberPattern(n.rawNumber).patterns.includes('Repeating'),
  },
  {
    key: 'Mirror',
    tag: 'SYMMETRIC',
    title: 'MIRROR NUMBERS',
    desc: 'Palindromic and reversible digit blocks for instant recall.',
    category: 'Mirror',
    featured: false,
    match: (n: VipNumber) => analyzeNumberPattern(n.rawNumber).isMirror,
  },
  {
    key: 'Sequential',
    tag: 'PROGRESSIVE',
    title: 'SEQUENTIAL NUMBERS',
    desc: 'Clean ascending or descending runs like 1234 or 6789.',
    category: 'All',
    featured: false,
    match: (n: VipNumber) => analyzeNumberPattern(n.rawNumber).isSequential,
  },
  {
    key: 'Double',
    tag: 'PAIRED RHYTHM',
    title: 'DOUBLE & XYXYXY',
    desc: 'Alternating or paired digit cadence for effortless dialing.',
    category: 'XYXYXY',
    featured: false,
    match: (n: VipNumber) => analyzeNumberPattern(n.rawNumber).isDoublePattern,
  },
  {
    key: 'PremiumEnding',
    tag: 'CLOSING PATTERNS',
    title: 'PREMIUM ENDINGS',
    desc: 'Iconic closing digits including 22222, 0000, and 786.',
    category: '22222',
    featured: false,
    match: (n: VipNumber) => analyzeNumberPattern(n.rawNumber).patterns.includes('Premium Ending'),
  },
];

export const TrendingCollections: React.FC<TrendingCollectionsProps> = ({
  allNumbers = [],
  onSelectCategory,
}) => {
  const handleSelect = (cat: string) => {
    onSelectCategory(cat);
    const el = document.getElementById('numbers-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="offers-section"
      className="bg-[#080808] text-[#F6F4EE] border-y border-[#080808] px-4 lg:px-8 py-12 mt-4"
      data-purpose="trending-collections"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/15">
        <div>
          <span className="font-mono inline-block bg-[#FF4B0A] text-white text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-0.5 mb-2">
            PATTERN COLLECTIONS
          </span>
          <h3 className="font-display text-4xl sm:text-5xl text-white uppercase leading-none">
            CURATED COLLECTIONS
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#F6F4EE]/70 max-w-sm">
          Classified directly from verified inventory by digit structure, symmetry, and cadence.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COLLECTIONS.map((col) => {
          const matched = allNumbers.filter(col.match);
          const sample = matched[0];
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => handleSelect(col.category)}
              className={`text-left p-5 border transition-colors flex flex-col justify-between group ${
                col.featured
                  ? 'bg-[#111111] border-[#06C3DF] hover:border-[#FF4B0A]'
                  : 'bg-[#111111] border-white/15 hover:border-[#06C3DF]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06C3DF]">
                    {col.tag}
                  </span>
                  {allNumbers.length > 0 && (
                    <span className="font-mono text-[10px] text-white/60">
                      {matched.length} available
                    </span>
                  )}
                </div>

                <h4 className="font-display text-2xl sm:text-3xl text-white uppercase mt-2 group-hover:text-[#06C3DF] transition-colors">
                  {col.title}
                </h4>

                <p className="text-xs text-[#F6F4EE]/65 mt-1.5 leading-relaxed">
                  {col.desc}
                </p>

                {sample && (
                  <p className="font-mono text-sm font-bold text-[#FF4B0A] mt-3 tabular-nums">
                    e.g. {sample.number}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-white/90 group-hover:text-[#06C3DF] transition-colors">
                  Browse Collection
                </span>
                <span className="text-[#FF4B0A] group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
