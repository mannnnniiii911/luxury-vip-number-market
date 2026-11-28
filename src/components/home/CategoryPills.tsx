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
      className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-3 overflow-x-auto no-scrollbar"
      data-purpose="category-navigation"
      aria-label="Number Categories"
    >
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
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
    </nav>
  );
};
