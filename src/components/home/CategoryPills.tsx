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
  { label: 'Mirror Numbers', value: 'Mirror' },
  { label: 'Tetra / Penta', value: 'Tetra' },
  { label: 'XYXYXY', value: 'XYXYXY' },
];

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <nav
      id="category-navigation"
      className="bg-white border-b border-[#080808]/15 px-4 lg:px-8 py-2.5 overflow-x-auto no-scrollbar"
      data-purpose="category-navigation"
      aria-label="Number Categories"
    >
      <div className="flex items-center gap-2 min-w-max">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#080808]/55 mr-1">
          CATEGORY:
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => onSelectCategory(cat.value)}
              className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider border transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#080808] border-[#080808] text-[#06C3DF]'
                  : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808]/85 hover:border-[#080808]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
