'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';
import { analyzeNumberPattern } from '@/lib/patterns';

interface VipCardProps {
  item: VipNumber;
  isWishlisted: boolean;
  isCompared?: boolean;
  onToggleWishlist: (id: number) => void;
  onToggleCompare?: (item: VipNumber) => void;
  onInspect?: (item: VipNumber) => void;
  onEnquire: (item: VipNumber) => void;
  onBuy: (item: VipNumber) => void;
}

export const VipCard: React.FC<VipCardProps> = React.memo(({
  item,
  isWishlisted,
  isCompared = false,
  onToggleWishlist,
  onToggleCompare,
  onInspect,
  onEnquire,
  onBuy,
}) => {
  const originalPrice =
    item.originalPrice && item.originalPrice > item.price
      ? item.originalPrice
      : Math.round(item.price * 1.25);

  const discountPct = Math.round(((originalPrice - item.price) / originalPrice) * 100);
  const status = item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available';
  const isAvailable = status === 'Available';
  const analysis = analyzeNumberPattern(item.rawNumber || item.number);
  const primaryPattern = analysis.patterns[0] || item.badge || 'Memorable';

  return (
    <article
      data-purpose="vip-card"
      className="bg-white border border-[#080808]/18 p-3 sm:p-4 flex flex-col justify-between shadow-editorial-sm hover:border-[#080808] hover:shadow-editorial hover:-translate-y-0.5 transition-all duration-150 group min-w-0"
    >
      <div>
        {/* Top Row: Pattern Badge + Offer Label + Wishlist/Compare */}
        <div className="flex items-center justify-between gap-1 mb-2.5">
          <div className="flex items-center gap-1 flex-wrap min-w-0">
            <span className="font-mono bg-[#F6F4EE] text-[#080808] border border-[#080808]/15 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 truncate max-w-[92px] sm:max-w-none">
              {primaryPattern}
            </span>
            {discountPct > 0 && (
              <span className="font-mono bg-[#FF4B0A] text-white text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5">
                -{discountPct}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(item)}
                aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                title={isCompared ? 'Comparing' : 'Compare'}
                className={`h-7 px-1.5 font-mono text-[9px] font-bold uppercase border transition-colors ${
                  isCompared
                    ? 'bg-[#06C3DF] border-[#080808] text-[#080808]'
                    : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808]/75 hover:border-[#080808]'
                }`}
              >
                {isCompared ? '✓' : 'CMP'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleWishlist(item.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-7 h-7 border flex items-center justify-center transition-transform duration-150 active:scale-90 ${
                isWishlisted
                  ? 'bg-[#06C3DF] border-[#080808] text-[#080808]'
                  : 'bg-[#F6F4EE] border-[#080808]/15 text-[#080808]/75 hover:border-[#080808]'
              }`}
            >
              <svg
                className="w-3.5 h-3.5"
                fill={isWishlisted ? '#FF4B0A' : 'none'}
                stroke={isWishlisted ? '#FF4B0A' : 'currentColor'}
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Centerpiece Mobile Number */}
        <button
          type="button"
          onClick={() => onInspect && onInspect(item)}
          className="w-full text-left py-2.5 border-y border-[#080808]/10 group-hover:border-[#080808]/25 transition-colors"
        >
          <p className="font-display text-[20px] sm:text-[26px] lg:text-[28px] leading-none tracking-wide text-[#080808] tabular-nums break-words">
            {item.number}
          </p>
        </button>

        {/* Availability + Quick View */}
        <div className="mt-2 flex items-center justify-between font-mono text-[9px] sm:text-[10px]">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[#080808]/80 font-semibold">
            <span
              className={`w-1.5 h-1.5 rounded-full inline-block ${
                status === 'Available'
                  ? 'bg-[#06C3DF]'
                  : status === 'Reserved'
                  ? 'bg-[#FF4B0A]'
                  : 'bg-[#080808]/40'
              }`}
            />
            {status}
          </span>
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(item)}
              className="uppercase tracking-wider text-[#080808]/60 hover:text-[#080808] font-semibold"
            >
              Quick View →
            </button>
          )}
        </div>
      </div>

      {/* Pricing & CTAs */}
      <div className="mt-3 pt-2.5 border-t border-[#080808]/10">
        <div className="flex items-baseline gap-1.5 sm:gap-2 mb-2.5 flex-wrap">
          <span className="font-display text-xl sm:text-2xl text-[#080808] leading-none">
            {formatINR(item.price)}
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] text-[#080808]/40 line-through">
            {formatINR(originalPrice)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onEnquire(item)}
            className="py-1.5 sm:py-2 px-1 bg-[#F6F4EE] border border-[#080808]/20 text-[#080808] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:border-[#080808] hover:bg-white transition-colors text-center"
          >
            Enquire
          </button>
          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => onBuy(item)}
            className={`py-1.5 sm:py-2 px-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors text-center ${
              isAvailable
                ? 'bg-[#080808] text-white hover:bg-[#FF4B0A]'
                : 'bg-[#F6F4EE] border border-[#080808]/15 text-[#080808]/40 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Buy Now' : status}
          </button>
        </div>
      </div>
    </article>
  );
});

VipCard.displayName = 'VipCard';
