'use client';

import React, { useState, useEffect } from 'react';
import { PRICE_RANGE_OPTIONS } from '@/lib/price-ranges';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  priceFilter: string;
  sortFilter: string;
  onApply: (cat: string, price: string, sort: string) => void;
}

const CATEGORIES = ['All', '00001', '88888', '22222', '786', '99999', 'Mirror', 'Tetra', 'XYXYXY'];

const PRICE_RANGES = PRICE_RANGE_OPTIONS.map(({ label, value }) => ({ label, value }));

const SORT_OPTIONS = [
  { label: 'Default (Price: Low to High)', value: 'default' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Repeating Digits First', value: 'repeating' },
];

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  category,
  priceFilter,
  sortFilter,
  onApply,
}) => {
  const [localCat, setLocalCat] = useState(category);
  const [localPrice, setLocalPrice] = useState(priceFilter);
  const [localSort, setLocalSort] = useState(sortFilter);

  useEffect(() => {
    setLocalCat(category);
    setLocalPrice(priceFilter);
    setLocalSort(sortFilter);
  }, [category, priceFilter, sortFilter, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="animate-modal-enter bg-white border border-[#080808]/20 w-full max-w-md shadow-editorial-lg overflow-hidden">
        <div className="bg-[#F6F4EE] border-b border-[#080808]/15 px-5 py-3.5 flex items-center justify-between">
          <h3 className="font-display text-2xl text-[#080808] uppercase tracking-wide">
            FILTER &amp; SORT
          </h3>
          <button
            onClick={onClose}
            aria-label="Close filters"
            className="w-8 h-8 bg-white border border-[#080808]/20 text-[#080808] font-bold flex items-center justify-center hover:border-[#080808] transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/65 mb-2">
              Category
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setLocalCat(c)}
                  className={`px-3 py-1.5 text-[11px] font-bold uppercase border transition-colors ${
                    localCat === c
                      ? 'bg-[#06C3DF] border-[#080808] text-[#080808]'
                      : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808] hover:border-[#080808]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/65 mb-2">
              Price Range
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {PRICE_RANGES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setLocalPrice(p.value)}
                  className={`px-3 py-2 font-mono text-[11px] font-semibold uppercase border text-left transition-colors ${
                    localPrice === p.value
                      ? 'bg-[#06C3DF] border-[#080808] text-[#080808] font-bold'
                      : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808] hover:border-[#080808]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/65 mb-2">
              Sort Order
            </p>
            <div className="space-y-1.5">
              {SORT_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setLocalSort(s.value)}
                  className={`w-full px-3 py-2 text-xs font-bold uppercase border text-left transition-colors ${
                    localSort === s.value
                      ? 'bg-[#080808] border-[#080808] text-[#06C3DF]'
                      : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808] hover:border-[#080808]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#F6F4EE] border-t border-[#080808]/15 flex gap-3">
          <button
            onClick={() => {
              onApply('All', 'all', 'default');
              onClose();
            }}
            className="flex-1 py-2.5 bg-white border border-[#080808]/25 text-xs font-bold uppercase tracking-wider text-[#080808] hover:border-[#080808]"
          >
            Reset
          </button>
          <button
            onClick={() => {
              onApply(localCat, localPrice, localSort);
              onClose();
            }}
            className="flex-1 py-2.5 bg-[#080808] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#FF4B0A] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
