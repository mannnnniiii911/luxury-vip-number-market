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
    <div className="animate-modal-enter fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-lg bg-[#080808] text-white border border-[#06C3DF] px-4 py-2.5 shadow-editorial-lg flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#06C3DF]">
          COMPARE ({items.length}/3)
        </p>
        <p className="font-mono text-xs font-semibold truncate mt-0.5">
          {items.map((i) => i.number).join('  •  ')}
        </p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          type="button"
          onClick={onClear}
          className="font-mono text-[10px] font-bold uppercase text-white/65 hover:text-white px-2 py-1"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onOpenCompare}
          className="px-3.5 py-1.5 bg-[#06C3DF] text-[#080808] text-[11px] font-bold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
        >
          Compare Now
        </button>
      </div>
    </div>
  );
};
