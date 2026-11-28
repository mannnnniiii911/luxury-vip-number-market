'use client';

import React from 'react';
import { PRICE_RANGE_OPTIONS } from '@/lib/price-ranges';

interface PriceRangeFilterProps {
  selectedPrice: string;
  onSelectPrice: (priceRange: string) => void;
}

export const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({
  selectedPrice,
  onSelectPrice,
}) => {
  return (
    <section
      className="bg-[#F6F4EE] border-b border-[#080808]/15 px-4 lg:px-8 py-3"
      data-purpose="price-range-filter"
      aria-label="Price Range Filter"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#FF4B0A] inline-block" />
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#080808]">
            PRICE RANGE
          </h3>
        </div>
        {selectedPrice !== 'all' && (
          <button
            type="button"
            onClick={() => onSelectPrice('all')}
            className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF4B0A] hover:underline"
          >
            Clear Price Filter
          </button>
        )}
      </div>

      <div className="overflow-x-auto lg:overflow-visible no-scrollbar">
        <div className="flex lg:flex-wrap items-center gap-1.5 min-w-max lg:min-w-0">
          {PRICE_RANGE_OPTIONS.map((option) => {
            const isActive = selectedPrice === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onSelectPrice(option.value)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#06C3DF] border-[#080808] text-[#080808] font-bold'
                    : 'bg-white border-[#080808]/20 text-[#080808]/85 hover:border-[#080808]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
