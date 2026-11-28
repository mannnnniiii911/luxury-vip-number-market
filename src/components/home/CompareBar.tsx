'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';

interface CompareBarProps {
  items: VipNumber[];
  onOpenCompare: () => void;
  onClear: () => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({
  items,
  onOpenCompare,
  onClear,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md bg-[#080808] text-white border-2 border-[#06C3DF] px-4 py-2.5 shadow-[4px_4px_0px_#FF4B0A] flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#06C3DF]">
          COMPARE ({items.length}/3)
        </p>
        <p className="text-xs font-bold truncate">
          {items.map((i) => i.number).join(' • ')}
        </p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onClear}
          className="text-[11px] font-extrabold uppercase text-white/70 hover:text-white"
        >
          Clear
        </button>
        <button
          onClick={onOpenCompare}
          className="px-3 py-1.5 bg-[#06C3DF] text-[#080808] border border-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
        >
          Compare
        </button>
      </div>
    </div>
  );
};
