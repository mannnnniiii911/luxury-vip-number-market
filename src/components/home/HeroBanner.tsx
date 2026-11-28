'use client';

import React from 'react';
import { SearchMatchMode } from '@/types/marketplace';

interface HeroBannerProps {
  searchQuery: string;
  searchMode?: SearchMatchMode;
  onSearch: (q: string) => void;
  onSearchModeChange?: (mode: SearchMatchMode) => void;
  onOpenFilter: () => void;
}

const SEARCH_MODES: Array<{ value: SearchMatchMode; label: string }> = [
  { value: 'contains', label: 'Contains' },
  { value: 'endsWith', label: 'Ends With' },
  { value: 'startsWith', label: 'Starts With' },
  { value: 'exact', label: 'Exact' },
  { value: 'repeating', label: 'Repeating' },
  { value: 'sequential', label: 'Sequential' },
  { value: 'mirror', label: 'Mirror' },
  { value: 'double', label: 'Double-Digit' },
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  searchQuery,
  searchMode = 'contains',
  onSearch,
  onSearchModeChange,
  onOpenFilter,
}) => {
  const scrollToCatalog = () => {
    const el = document.getElementById('numbers-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="bg-[#06C3DF] border-b-2 border-[#080808] px-4 lg:px-8 pt-6 pb-8 relative overflow-hidden"
      data-purpose="hero-banner"
    >
      {/* Subtle streetwear/editorial top ticker */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b-2 border-[#080808]/20">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#080808]">
          <span className="w-2 h-2 bg-[#FF4B0A] inline-block" />
          INDIA&apos;S #1 VIP NUMBER MARKETPLACE
        </span>
        <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#080808] bg-white border-2 border-[#080808] px-2.5 py-0.5">
          1,187+ VERIFIED NUMBERS
        </span>
      </div>

      {/* Main Editorial Headline */}
      <div className="max-w-4xl">
        <h2 className="font-display text-[52px] sm:text-[68px] lg:text-[84px] leading-[0.94] text-[#080808] uppercase tracking-tight">
          YOUR NUMBER.
          <br />
          YOUR{' '}
          <span className="inline-block bg-[#FF4B0A] text-white px-3 py-0.5 border-2 border-[#080808] shadow-[4px_4px_0px_#080808] mt-1">
            IDENTITY.
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base lg:text-lg font-semibold text-[#080808] max-w-xl leading-snug">
          Find exclusive VIP mobile numbers that make you stand out. Official TRAI MNP porting, 100% legal ownership.
        </p>

        {/* Prominent CTA + Search Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={scrollToCatalog}
            className="px-6 py-3.5 bg-[#080808] text-white font-display text-lg tracking-wider uppercase border-2 border-[#080808] shadow-[4px_4px_0px_#FF4B0A] hover:bg-[#FF4B0A] hover:shadow-[4px_4px_0px_#080808] transition-all text-center whitespace-nowrap"
          >
            EXPLORE VIP NUMBERS →
          </button>

          {/* Prominent Smart Search Input */}
          <div className="flex-1 flex items-center bg-white border-2 border-[#080808] shadow-[4px_4px_0px_#080808]">
            <div className="pl-3.5 text-[#080808]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
            </div>
            <input
              id="hero-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Smart Search: 999, 00001, 1234, 8888, 786..."
              className="w-full px-3 py-3 text-sm font-bold text-[#080808] placeholder:text-[#080808]/45 bg-transparent border-0 focus:ring-0 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch('')}
                className="px-2.5 text-xs font-extrabold text-[#FF4B0A] uppercase"
                aria-label="Clear search"
              >
                CLEAR
              </button>
            )}
            <button
              onClick={onOpenFilter}
              aria-label="Open filters"
              className="px-3.5 py-3 bg-[#F6F4EE] border-l-2 border-[#080808] text-[#080808] hover:bg-[#FF4B0A] hover:text-white transition-colors flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M6 12h12M10 20h4" />
              </svg>
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* Smart Number Finder Mode Pills */}
        {onSearchModeChange && (
          <div className="mt-3 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 min-w-max">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#080808] mr-1">
                FINDER MODE:
              </span>
              {SEARCH_MODES.map((m) => {
                const active = searchMode === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => onSearchModeChange(m.value)}
                    className={`px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider border-2 border-[#080808] transition-colors ${
                      active
                        ? 'bg-[#080808] text-[#06C3DF]'
                        : 'bg-[#F6F4EE] text-[#080808] hover:bg-white'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
