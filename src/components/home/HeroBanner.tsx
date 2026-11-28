'use client';

import React from 'react';
import { SearchMatchMode } from '@/types/marketplace';

interface HeroBannerProps {
  searchQuery: string;
  searchMode?: SearchMatchMode;
  activeFilterCount?: number;
  onSearch: (q: string) => void;
  onSearchModeChange?: (mode: SearchMatchMode) => void;
  onOpenFilter: () => void;
  onResetAll?: () => void;
}

const SEARCH_MODES: Array<{ value: SearchMatchMode; label: string }> = [
  { value: 'contains', label: 'Contains' },
  { value: 'endsWith', label: 'Ends With' },
  { value: 'startsWith', label: 'Starts With' },
  { value: 'exact', label: 'Exact' },
  { value: 'repeating', label: 'Repeating' },
  { value: 'sequential', label: 'Sequential' },
  { value: 'mirror', label: 'Mirror' },
  { value: 'double', label: 'Double' },
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  searchQuery,
  searchMode = 'contains',
  activeFilterCount = 0,
  onSearch,
  onSearchModeChange,
  onOpenFilter,
  onResetAll,
}) => {
  const scrollToCatalog = () => {
    const el = document.getElementById('numbers-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const focusSearch = () => {
    const el = document.getElementById('hero-search-input');
    if (el) el.focus();
  };

  return (
    <section
      className="bg-[#F6F4EE] border-b border-[#080808]/15 px-4 lg:px-8 pt-6 pb-6 relative"
      data-purpose="hero-banner"
    >
      {/* Top editorial bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#080808]/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#FF4B0A] inline-block" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#080808]/80">
            CURATED INDIAN VANITY TELECOM ARCHIVE
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#080808] bg-white border border-[#080808]/15 px-2.5 py-0.5 shadow-editorial-sm">
          1,187+ VERIFIED NUMBERS
        </span>
      </div>

      {/* Main Editorial Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[46px] sm:text-[62px] lg:text-[72px] leading-[0.94] text-[#080808] uppercase tracking-tight">
            YOUR NUMBER.{' '}
            <span className="text-[#080808] underline decoration-[#06C3DF] decoration-4 underline-offset-4">
              YOUR IDENTITY.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#080808]/75 max-w-xl leading-relaxed">
            Discover exceptional mobile numbers. Find a pattern that stands out — transferred legally via TRAI MNP porting.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={scrollToCatalog}
              className="px-5 py-2.5 bg-[#080808] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
            >
              Explore Numbers
            </button>
            <button
              type="button"
              onClick={focusSearch}
              className="px-5 py-2.5 bg-white border border-[#080808]/25 text-[#080808] text-xs font-bold uppercase tracking-[0.12em] hover:border-[#080808] transition-colors"
            >
              Find Your Number
            </button>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 bg-[#FF4B0A] text-white font-semibold">
              INSTANT AVAILABILITY CHECK
            </span>
          </div>
        </div>

        {/* Integrated Smart Number Finder Card */}
        <div className="lg:col-span-5 bg-white border border-[#080808]/20 p-3.5 shadow-editorial-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#080808]/70">
              SMART NUMBER FINDER
            </span>
            {activeFilterCount > 0 && onResetAll && (
              <button
                type="button"
                onClick={onResetAll}
                className="font-mono text-[10px] font-bold uppercase text-[#FF4B0A] hover:underline"
              >
                Clear All ({activeFilterCount})
              </button>
            )}
          </div>

          <div className="flex items-center bg-[#F6F4EE] border border-[#080808]/25 focus-within:border-[#06C3DF] focus-within:bg-white transition-colors">
            <div className="pl-3 text-[#080808]/60">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
            </div>
            <input
              id="hero-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Digits: 999, 00001, 1234, 8888, 786..."
              aria-label="Search VIP mobile numbers"
              className="w-full px-2.5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-[#080808] placeholder:text-[#080808]/40 bg-transparent border-0 focus:ring-0 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearch('')}
                className="px-2.5 font-mono text-[10px] font-bold text-[#FF4B0A] uppercase"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
            <button
              type="button"
              onClick={onOpenFilter}
              aria-label="Open advanced filters"
              className="px-3 py-2.5 bg-white border-l border-[#080808]/20 text-[#080808] hover:bg-[#06C3DF] transition-colors flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
            >
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="font-mono text-[10px] px-1 bg-[#06C3DF] text-[#080808]">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Search Mode Selector */}
          {onSearchModeChange && (
            <div className="mt-2.5 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 min-w-max">
                {SEARCH_MODES.map((m) => {
                  const active = searchMode === m.value;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => onSearchModeChange(m.value)}
                      className={`px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider border transition-colors ${
                        active
                          ? 'bg-[#06C3DF] border-[#080808] text-[#080808]'
                          : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808]/75 hover:border-[#080808]'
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
      </div>
    </section>
  );
};
