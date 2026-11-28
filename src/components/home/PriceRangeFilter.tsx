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
      className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-3.5"
      data-purpose="price-range-filter"
      aria-label="Price Range Filter"
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#FF4B0A] inline-block" />
          <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#080808]">
            PRICE RANGE
          </h3>
        </div>
        {selectedPrice !== 'all' && (
          <button
            onClick={() => onSelectPrice('all')}
            className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF4B0A] hover:underline"
          >
            CLEAR
          </button>
        )}
      </div>

      <div className="overflow-x-auto lg:overflow-visible no-scrollbar">
        <div className="flex lg:flex-wrap items-center gap-2 min-w-max lg:min-w-0">
          {PRICE_RANGE_OPTIONS.map((option) => {
            const isActive = selectedPrice === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onSelectPrice(option.value)}
                aria-pressed={isActive}
                className={`px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider border-2 border-[#080808] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#06C3DF] text-[#080808] shadow-[2px_2px_0px_#080808]'
                    : 'bg-[#F6F4EE] text-[#080808] hover:bg-white'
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
