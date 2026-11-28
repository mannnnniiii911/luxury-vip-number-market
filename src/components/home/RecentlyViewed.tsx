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
    <section className="bg-white border-y border-[#080808]/15 px-4 lg:px-8 py-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF4B0A]">
            RECENTLY VIEWED
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-[#080808] uppercase leading-none mt-0.5">
            RECENTLY EXPLORED NUMBERS
          </h3>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="px-3 py-1 bg-[#F6F4EE] border border-[#080808]/20 text-[11px] font-bold uppercase tracking-wider hover:border-[#FF4B0A] hover:text-[#FF4B0A] transition-colors"
        >
          Clear History
        </button>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 min-w-max">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="text-left bg-[#F6F4EE] border border-[#080808]/18 p-3.5 w-48 hover:border-[#06C3DF] hover:bg-white transition-colors flex-shrink-0"
            >
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#080808]/65 block">
                {item.status || 'Available'}
              </span>
              <p className="font-display text-xl text-[#080808] mt-1 tabular-nums">
                {item.number}
              </p>
              <p className="font-mono text-xs font-bold text-[#080808] mt-1">
                {formatINR(item.price)}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
