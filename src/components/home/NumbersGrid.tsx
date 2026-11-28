'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { VipCard } from './VipCard';
import { openMultiEnquireWhatsApp } from '@/lib/whatsapp';

interface NumbersGridProps {
  items: VipNumber[];
  totalCount: number;
  category: string;
  wishlist: Set<number>;
  compareIds?: Set<number>;
  isWishlistView?: boolean;
  onToggleWishlist: (id: number) => void;
  onToggleCompare?: (item: VipNumber) => void;
  onInspect?: (item: VipNumber) => void;
  onEnquire: (item: VipNumber) => void;
  onBuy: (item: VipNumber) => void;
  onReset: () => void;
  loading: boolean;
}

export const NumbersGrid: React.FC<NumbersGridProps> = ({
  items,
  totalCount,
  category,
  wishlist,
  compareIds,
  isWishlistView = false,
  onToggleWishlist,
  onToggleCompare,
  onInspect,
  onEnquire,
  onBuy,
  onReset,
  loading,
}) => {
  return (
    <section className="px-3 sm:px-4 lg:px-8 py-6 bg-[#F6F4EE]">
      <div id="catalog-heading" className="flex flex-wrap items-end justify-between gap-2 mb-5 pb-3 border-b border-[#080808]/10">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF4B0A] block mb-1">
            {isWishlistView ? 'SAVED SELECTION' : 'VERIFIED ARCHIVE'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            {isWishlistView
              ? 'YOUR WISHLIST'
              : category === 'All'
                ? 'VIP NUMBER CATALOG'
                : `${category} COLLECTION`}
          </h2>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-mono text-xs font-semibold text-[#080808]/65">
            {items.length} of {totalCount} numbers
          </span>
          {isWishlistView && items.length > 0 && (
            <button
              onClick={() => openMultiEnquireWhatsApp(items)}
              className="px-3.5 py-1.5 bg-[#FF4B0A] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#080808] transition-colors"
            >
              Enquire All ({items.length})
            </button>
          )}
          {(category !== 'All' || isWishlistView) && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 bg-white border border-[#080808]/25 text-[11px] font-bold uppercase tracking-wider text-[#080808] hover:border-[#080808] transition-colors"
            >
              {isWishlistView ? '← Back to Catalog' : 'Reset Category ✕'}
            </button>
          )}
        </div>
      </div>

      {/* Loading Skeletons */}
      {loading && items.length === 0 ? (
        <div
          id="numbers-grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#080808]/15 p-4 h-48 animate-pulse flex flex-col justify-between"
            >
              <div className="h-3.5 w-20 bg-[#080808]/10" />
              <div className="h-7 w-3/4 bg-[#080808]/15" />
              <div className="h-8 w-full bg-[#080808]/10" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-[#080808]/20 p-10 text-center shadow-editorial-sm">
          <p className="font-display text-3xl text-[#080808] uppercase">
            {isWishlistView ? 'YOUR WISHLIST IS EMPTY' : 'NO MATCHING NUMBERS'}
          </p>
          <p className="text-sm text-[#080808]/65 mt-1.5 mb-5 max-w-md mx-auto">
            {isWishlistView
              ? 'Save favourite VIP numbers using the heart icon on any card to compare availability and enquire together.'
              : 'Adjust your search digits, pattern mode, or price bracket to explore available numbers.'}
          </p>
          <button
            onClick={onReset}
            className="px-5 py-2.5 bg-[#080808] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
          >
            Explore All Numbers
          </button>
        </div>
      ) : (
        <div
          id="numbers-grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4"
        >
          {items.map((item) => (
            <VipCard
              key={item.id}
              item={item}
              isWishlisted={wishlist.has(item.id)}
              isCompared={compareIds ? compareIds.has(item.id) : false}
              onToggleWishlist={onToggleWishlist}
              onToggleCompare={onToggleCompare}
              onInspect={onInspect}
              onEnquire={onEnquire}
              onBuy={onBuy}
            />
          ))}
        </div>
      )}
    </section>
  );
};
