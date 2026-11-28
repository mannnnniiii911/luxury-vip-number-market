'use client';

import React, { useState, useEffect } from 'react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  priceFilter: string;
  sortFilter: string;
  onApply: (cat: string, price: string, sort: string) => void;
}

const CATEGORIES = ['All', '00001', '88888', '22222', '786', '99999', 'Mirror', 'Tetra', 'XYXYXY'];

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under ₹5,000', value: 'under-5000' },
  { label: '₹5,000 – ₹15,000', value: '5000-15000' },
  { label: '₹15,000 – ₹30,000', value: '15000-30000' },
  { label: 'Above ₹30,000', value: 'above-30000' },
];

const SORT_OPTIONS = [
  { label: 'Default (Price: Low to High)', value: 'default' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Repeating Digits', value: 'repeating' },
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
      <div className="bg-[#F6F4EE] border-2 border-[#080808] w-full max-w-md shadow-[6px_6px_0px_#080808] overflow-hidden">
        <div className="bg-[#06C3DF] border-b-2 border-[#080808] px-5 py-3.5 flex items-center justify-between">
          <h3 className="font-display text-2xl text-[#080808] uppercase">
            FILTER & SORT
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-[#080808] text-[#080808] font-extrabold flex items-center justify-center hover:bg-[#FF4B0A] hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-2">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setLocalCat(c)}
                  className={`px-3 py-1.5 text-xs font-extrabold uppercase border-2 border-[#080808] ${
                    localCat === c
                      ? 'bg-[#080808] text-[#06C3DF]'
                      : 'bg-white text-[#080808] hover:bg-[#06C3DF]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-2">
              Price Range
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PRICE_RANGES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setLocalPrice(p.value)}
                  className={`px-3 py-2 text-xs font-extrabold uppercase border-2 border-[#080808] text-left ${
                    localPrice === p.value
                      ? 'bg-[#FF4B0A] text-white'
                      : 'bg-white text-[#080808] hover:bg-[#06C3DF]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-2">
              Sort By
            </p>
            <div className="space-y-2">
              {SORT_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setLocalSort(s.value)}
                  className={`w-full px-3 py-2 text-xs font-extrabold uppercase border-2 border-[#080808] text-left ${
                    localSort === s.value
                      ? 'bg-[#080808] text-[#06C3DF]'
                      : 'bg-white text-[#080808] hover:bg-[#06C3DF]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border-t-2 border-[#080808] flex gap-3">
          <button
            onClick={() => {
              onApply('All', 'all', 'default');
              onClose();
            }}
            className="flex-1 py-2.5 bg-[#F6F4EE] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider text-[#080808]"
          >
            Reset
          </button>
          <button
            onClick={() => {
              onApply(localCat, localPrice, localSort);
              onClose();
            }}
            className="flex-1 py-2.5 bg-[#FF4B0A] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider text-white shadow-[2px_2px_0px_#080808]"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
