'use client';

import React from 'react';

interface CategoryPillsProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

const CATEGORIES = [
  { label: 'All Numbers', value: 'All' },
  { label: '00001 Series', value: '00001' },
  { label: '88888 Repeats', value: '88888' },
  { label: '22222 Patterns', value: '22222' },
  { label: '786 Special', value: '786' },
  { label: '99999 Royal', value: '99999' },
  { label: 'Mirror / Fancy', value: 'Mirror' },
  { label: 'Tetra / Penta', value: 'Tetra' },
  { label: 'XYXYXY', value: 'XYXYXY' },
];

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <nav
      className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-3.5"
      data-purpose="category-navigation"
      aria-label="Number Categories"
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#06C3DF] inline-block" />
          <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#080808]">
            CATEGORIES
          </h3>
        </div>
        {selectedCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF4B0A] hover:underline"
          >
            CLEAR
          </button>
        )}
      </div>

      <div className="overflow-x-auto lg:overflow-visible no-scrollbar">
        <div className="flex lg:flex-wrap items-center gap-2 min-w-max lg:min-w-0">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(cat.value)}
                className={`filter-pill px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider border-2 border-[#080808] transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#080808] text-[#06C3DF] shadow-[2px_2px_0px_#FF4B0A]'
                    : 'bg-white text-[#080808] hover:bg-[#06C3DF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
