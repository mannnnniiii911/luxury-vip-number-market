'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';

interface RecentlyViewedProps {
  items: VipNumber[];
  onSelect: (item: VipNumber) => void;
  onClear: () => void;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({
  items,
  onSelect,
  onClear,
}) => {
  if (items.length === 0) return null;

  return (
    <section className="bg-white border-y-2 border-[#080808] px-4 lg:px-8 py-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FF4B0A]">
            RECENTLY VIEWED
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-[#080808] uppercase leading-none">
            YOUR RECENT PICKS
          </h3>
        </div>
        <button
          onClick={onClear}
          className="px-3 py-1 bg-[#F6F4EE] border-2 border-[#080808] text-[11px] font-extrabold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
        >
          Clear History
        </button>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 min-w-max">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className="text-left bg-[#F6F4EE] border-2 border-[#080808] p-3 w-48 hover:bg-[#06C3DF] transition-colors flex-shrink-0"
            >
              <span className="text-[9px] font-extrabold uppercase tracking-wider bg-white border border-[#080808] px-1.5 py-0.5">
                {item.status || 'Available'}
              </span>
              <p className="font-display text-xl text-[#080808] mt-1.5 tabular-nums">
                {item.number}
              </p>
              <p className="text-xs font-extrabold text-[#FF4B0A] mt-0.5">
                {formatINR(item.price)}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
