'use client';

import React from 'react';
import Link from 'next/link';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

interface BrandHeaderProps {
  onReset: () => void;
  onOpenMenu: () => void;
  wishlistCount?: number;
  onOpenWishlist?: () => void;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  onReset,
  onOpenMenu,
  wishlistCount = 0,
  onOpenWishlist,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const focusSearch = () => {
    const el = document.getElementById('hero-search-input');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => el.focus(), 250);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur-sm border-b border-[#080808]/15 px-4 lg:px-8 py-3 flex items-center justify-between gap-4"
      data-purpose="brand-header"
    >
      {/* VIP Number Shop Logo */}
      <div className="flex items-center gap-2.5 cursor-pointer group" onClick={onReset}>
        <svg
          className="w-9 h-9 flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
          viewBox="0 0 48 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polygon points="4,2 18,2 22,14 8,14" fill="#080808" />
          <polygon points="30,2 44,2 40,14 26,14" fill="#06C3DF" />
          <polygon points="20,2 28,2 26,10 22,10" fill="#FF4B0A" />
          <polygon points="8,16 22,16 20,30 10,42" fill="#080808" />
          <polygon points="26,16 40,16 38,42 28,30" fill="#06C3DF" />
          <polygon points="20,30 28,30 24,46" fill="#FF4B0A" />
        </svg>

        <div className="leading-none">
          <span className="font-display text-[22px] text-[#080808] tracking-wider uppercase block leading-none">
            VIP
          </span>
          <span className="font-mono text-[9px] tracking-[0.22em] font-semibold text-[#080808]/75 uppercase block mt-0.5">
            NUMBER SHOP
          </span>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-[0.12em] text-[#080808]">
        <button
          type="button"
          onClick={onReset}
          className="hover:text-[#06C3DF] transition-colors py-1"
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('numbers-grid')}
          className="hover:text-[#06C3DF] transition-colors py-1"
        >
          Browse Numbers
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('category-navigation')}
          className="hover:text-[#06C3DF] transition-colors py-1"
        >
          Categories
        </button>
        {onOpenWishlist && (
          <button
            type="button"
            onClick={onOpenWishlist}
            className="inline-flex items-center gap-1.5 hover:text-[#FF4B0A] transition-colors py-1"
          >
            <span>Wishlist</span>
            {wishlistCount > 0 && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[#06C3DF] text-[#080808] rounded-sm font-bold">
                {wishlistCount}
              </span>
            )}
          </button>
        )}
        <Link href="/track" className="hover:text-[#06C3DF] transition-colors py-1">
          Track Order
        </Link>
      </nav>

      {/* Right Actions: Search + Wishlist (mobile) + WhatsApp + Menu */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={focusSearch}
          aria-label="Search numbers"
          className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#080808]/20 text-[#080808] text-xs font-semibold hover:border-[#06C3DF] hover:bg-[#06C3DF]/10 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <span className="hidden sm:inline uppercase tracking-wider text-[11px]">Search</span>
        </button>

        {onOpenWishlist && (
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Saved Wishlist"
            className="lg:hidden relative flex items-center justify-center w-9 h-9 bg-white border border-[#080808]/20 text-[#080808] hover:border-[#FF4B0A] transition-colors"
          >
            <svg className="w-4 h-4" fill={wishlistCount > 0 ? '#FF4B0A' : 'none'} stroke={wishlistCount > 0 ? '#FF4B0A' : 'currentColor'} strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="font-mono absolute -top-1 -right-1 text-[9px] px-1 bg-[#06C3DF] text-[#080808] font-bold border border-[#080808]">
                {wishlistCount}
              </span>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={openConciergeWhatsApp}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#080808] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#FF4B0A] transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#06C3DF]" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Toggle menu"
          className="lg:hidden w-9 h-9 bg-white border border-[#080808]/20 text-[#080808] flex items-center justify-center hover:border-[#080808] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="square" />
          </svg>
        </button>
      </div>
    </header>
  );
};
