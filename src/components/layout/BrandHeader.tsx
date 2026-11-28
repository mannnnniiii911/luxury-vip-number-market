'use client';

import React from 'react';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

interface BrandHeaderProps {
  onReset: () => void;
  onOpenMenu: () => void;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({ onReset, onOpenMenu }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="sticky top-0 z-40 bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-3 flex items-center justify-between gap-4"
      data-purpose="brand-header"
    >
      {/* Existing VIP Number Shop Logo */}
      <div className="flex items-center gap-2.5 cursor-pointer group" onClick={onReset}>
        <svg
          className="w-10 h-10 flex-shrink-0 transition-transform group-hover:scale-105"
          viewBox="0 0 48 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="4,2 18,2 22,14 8,14" fill="#080808" />
          <polygon points="30,2 44,2 40,14 26,14" fill="#06C3DF" />
          <polygon points="20,2 28,2 26,10 22,10" fill="#FF4B0A" />
          <polygon points="8,16 22,16 20,30 10,42" fill="#080808" />
          <polygon points="26,16 40,16 38,42 28,30" fill="#06C3DF" />
          <polygon points="20,30 28,30 24,46" fill="#FF4B0A" />
        </svg>

        <div className="leading-none">
          <h1 className="font-display text-[24px] text-[#080808] tracking-wider uppercase leading-none">
            VIP
          </h1>
          <p className="text-[10px] tracking-[0.2em] font-extrabold text-[#080808] uppercase mt-0.5">
            NUMBER SHOP
          </p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-7 text-xs font-extrabold uppercase tracking-[0.14em] text-[#080808]">
        <button
          onClick={() => scrollToSection('numbers-grid')}
          className="hover:text-[#FF4B0A] transition-colors"
        >
          Catalog
        </button>
        <button
          onClick={() => scrollToSection('offers-section')}
          className="hover:text-[#FF4B0A] transition-colors"
        >
          Offers
        </button>
        <button
          onClick={() => scrollToSection('numerology-finder')}
          className="hover:text-[#FF4B0A] transition-colors"
        >
          Numerology
        </button>
        <button
          onClick={() => scrollToSection('how-it-works')}
          className="hover:text-[#FF4B0A] transition-colors"
        >
          How It Works
        </button>
      </nav>

      {/* Right Actions: Search shortcut + WhatsApp + Mobile Menu */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={() => {
            const el = document.getElementById('hero-search-input');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              setTimeout(() => el.focus(), 350);
            }
          }}
          aria-label="Search numbers"
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-white border-2 border-[#080808] text-[#080808] text-xs font-bold uppercase tracking-wider hover:bg-[#06C3DF] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <span>Search</span>
        </button>

        <button
          onClick={openConciergeWhatsApp}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FF4B0A] border-2 border-[#080808] text-white text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#080808] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
        >
          <span>WhatsApp</span>
        </button>

        <button
          onClick={onOpenMenu}
          aria-label="Toggle menu"
          className="w-10 h-10 bg-white border-2 border-[#080808] text-[#080808] flex items-center justify-center hover:bg-[#06C3DF] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="square" strokeLinejoin="miter" />
          </svg>
        </button>
      </div>
    </header>
  );
};
