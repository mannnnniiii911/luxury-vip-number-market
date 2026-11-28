'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';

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

  return (
    <article
      data-purpose="vip-card"
      className="bg-white border-2 border-[#080808] p-2.5 sm:p-4 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#080808] group min-w-0"
    >
      {/* Top Row: Category + Offer + Wishlist */}
      <div>
        <div className="flex items-center justify-between gap-1 mb-2 sm:mb-3">
          <div className="flex items-center gap-1 flex-wrap min-w-0">
            <span className="bg-[#06C3DF] text-[#080808] border border-[#080808] text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 truncate max-w-[90px] sm:max-w-none">
              {item.badge || item.title || 'VIP'}
            </span>
            {discountPct > 0 && (
              <span className="bg-[#FF4B0A] text-white text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2 py-0.5">
                {discountPct}% OFF
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            {onToggleCompare && (
              <button
                onClick={() => onToggleCompare(item)}
                aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                title={isCompared ? 'Remove from comparison' : 'Compare'}
                className={`h-7 px-1.5 border border-[#080808] text-[9px] font-extrabold uppercase transition-colors ${
                  isCompared
                    ? 'bg-[#080808] text-[#06C3DF]'
                    : 'bg-[#F6F4EE] text-[#080808] hover:bg-[#06C3DF]'
                }`}
              >
                {isCompared ? '✓' : 'CMP'}
              </button>
            )}
            <button
              onClick={() => onToggleWishlist(item.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-7 h-7 border border-[#080808] flex items-center justify-center transition-colors ${
                isWishlisted
                  ? 'bg-[#FF4B0A] text-white'
                  : 'bg-[#F6F4EE] text-[#080808] hover:bg-[#06C3DF]'
              }`}
            >
              <svg
                className="w-3.5 h-3.5"
                fill={isWishlisted ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2.5"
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

        {/* Large Readable Mobile Number (click to inspect details) */}
        <button
          type="button"
          onClick={() => onInspect && onInspect(item)}
          className="w-full text-left py-1.5 sm:py-2 border-y border-[#080808]/15 hover:bg-[#F6F4EE] transition-colors"
        >
          <p className="font-display text-[19px] sm:text-[26px] lg:text-[28px] leading-tight tracking-tight sm:tracking-wide text-[#080808] tabular-nums break-words">
            {item.number}
          </p>
        </button>

        {/* Availability + Details link */}
        <div className="mt-2 flex items-center justify-between text-[9px] sm:text-[11px] font-bold text-[#080808]/70">
          <span className="inline-flex items-center gap-1 uppercase tracking-wider text-[#080808]">
            <span
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 border border-[#080808] inline-block ${
                status === 'Available'
                  ? 'bg-[#06C3DF]'
                  : status === 'Reserved'
                  ? 'bg-[#FF4B0A]'
                  : 'bg-[#080808]'
              }`}
            />
            {status.toUpperCase()}
          </span>
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(item)}
              className="uppercase tracking-wider text-[#080808]/70 hover:text-[#FF4B0A] underline"
            >
              Details
            </button>
          )}
        </div>
      </div>

      {/* Bottom: Pricing + CTAs */}
      <div className="mt-3 pt-2.5 sm:pt-3 border-t-2 border-[#080808]">
        <div className="flex items-baseline gap-1.5 sm:gap-2 mb-2.5 sm:mb-3 flex-wrap">
          <span className="font-display text-xl sm:text-2xl text-[#080808] leading-none">
            {formatINR(item.price)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-[#080808]/45 line-through">
            {formatINR(originalPrice)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            onClick={() => onEnquire(item)}
            className="py-1.5 sm:py-2 px-1 sm:px-2 bg-[#F6F4EE] border-2 border-[#080808] text-[#080808] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider hover:bg-[#06C3DF] transition-colors text-center"
          >
            Enquire
          </button>
          <button
            disabled={!isAvailable}
            onClick={() => onBuy(item)}
            className={`py-1.5 sm:py-2 px-1 sm:px-2 border-2 border-[#080808] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider transition-colors text-center ${
              isAvailable
                ? 'bg-[#FF4B0A] text-white hover:bg-[#080808]'
                : 'bg-[#E5E5E5] text-[#080808]/45 cursor-not-allowed'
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
