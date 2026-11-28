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
    <section className="px-3 sm:px-4 lg:px-8 py-6">
      {/* Section Header */}
      <div id="catalog-heading" className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            {isWishlistView
              ? 'SAVED WISHLIST NUMBERS'
              : category === 'All'
              ? 'VIP NUMBER CATALOG'
              : `${category} COLLECTION`}
          </h2>
          <p className="text-xs font-bold uppercase tracking-wider text-[#080808]/65 mt-1">
            Showing {items.length} of {totalCount} verified numbers
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isWishlistView && items.length > 0 && (
            <button
              onClick={() => openMultiEnquireWhatsApp(items)}
              className="px-3 py-1.5 bg-[#FF4B0A] border-2 border-[#080808] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#080808] transition-colors"
            >
              Enquire All ({items.length})
            </button>
          )}
          {(category !== 'All' || isWishlistView) && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 bg-white border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-[#FF4B0A] hover:text-white transition-colors"
            >
              {isWishlistView ? 'Back to Catalog' : 'Reset Filter ✕'}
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
              className="bg-white border-2 border-[#080808] p-4 h-48 animate-pulse flex flex-col justify-between"
            >
              <div className="h-4 w-20 bg-[#080808]/10" />
              <div className="h-8 w-3/4 bg-[#080808]/15" />
              <div className="h-9 w-full bg-[#080808]/10" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border-2 border-[#080808] p-10 text-center shadow-[4px_4px_0px_#080808]">
          <p className="font-display text-3xl text-[#080808] uppercase">
            {isWishlistView ? 'YOUR WISHLIST IS EMPTY' : 'NO NUMBERS FOUND'}
          </p>
          <p className="text-sm font-medium text-[#080808]/70 mt-1 mb-4">
            {isWishlistView
              ? 'Tap the heart icon on any VIP number card to save it here.'
              : 'Try clearing your search or selecting another category or price range.'}
          </p>
          <button
            onClick={onReset}
            className="px-5 py-2.5 bg-[#06C3DF] border-2 border-[#080808] text-[#080808] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#080808]"
          >
            Show All Numbers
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
