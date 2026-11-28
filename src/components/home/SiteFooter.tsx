'use client';

import React from 'react';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

interface SiteFooterProps {
  onShowInfo: (title: string, content: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onShowInfo }) => {
  return (
    <footer className="bg-[#080808] text-[#F6F4EE] border-t-2 border-[#080808] px-4 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 48 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="4,2 18,2 22,14 8,14" fill="#FFFFFF" />
              <polygon points="30,2 44,2 40,14 26,14" fill="#06C3DF" />
              <polygon points="20,2 28,2 26,10 22,10" fill="#FF4B0A" />
              <polygon points="8,16 22,16 20,30 10,42" fill="#FFFFFF" />
              <polygon points="26,16 40,16 38,42 28,30" fill="#06C3DF" />
              <polygon points="20,30 28,30 24,46" fill="#FF4B0A" />
            </svg>
            <div className="leading-none">
              <span className="font-display text-2xl text-white uppercase tracking-wider block">
                VIP
              </span>
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#06C3DF] uppercase">
                NUMBER SHOP
              </span>
            </div>
          </div>
          <p className="text-xs text-[#F6F4EE]/75 leading-relaxed max-w-xs">
            India&apos;s premier marketplace for rare, auspicious, and executive VIP mobile numbers. Instant MNP porting with 100% legal ownership.
          </p>
        </div>

        {/* Navigation & Policies */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-extrabold uppercase tracking-wider text-[#06C3DF] mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-[#F6F4EE]/80 font-medium">
              <li>
                <a href="#numbers-grid" className="hover:text-[#06C3DF] transition-colors">
                  VIP Catalog
                </a>
              </li>
              <li>
                <a href="#offers-section" className="hover:text-[#06C3DF] transition-colors">
                  Curated Drops
                </a>
              </li>
              <li>
                <a href="#numerology-finder" className="hover:text-[#06C3DF] transition-colors">
                  Numerology Match
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#06C3DF] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/track" className="hover:text-[#06C3DF] transition-colors">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-extrabold uppercase tracking-wider text-[#06C3DF] mb-3">
              Policies
            </p>
            <ul className="space-y-2 text-[#F6F4EE]/80 font-medium">
              <li>
                <button
                  onClick={() =>
                    onShowInfo(
                      'MNP Porting & Legal Ownership',
                      'Every number is transferred via official TRAI-approved Mobile Number Portability (MNP) with a Unique Porting Code (UPC) directly in your Aadhaar/KYC name.'
                    )
                  }
                  className="hover:text-[#06C3DF] transition-colors text-left"
                >
                  Ownership Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowInfo(
                      '100% Escrow Refund Guarantee',
                      'If a UPC code fails to generate or porting is rejected due to any seller-side issue, 100% of your payment is refunded immediately.'
                    )
                  }
                  className="hover:text-[#06C3DF] transition-colors text-left"
                >
                  Refund Guarantee
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowInfo(
                      'Privacy Policy',
                      'Your contact details and KYC information are used strictly for MNP porting and WhatsApp order coordination.'
                    )
                  }
                  className="hover:text-[#06C3DF] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* WhatsApp Contact */}
        <div>
          <p className="font-extrabold uppercase tracking-wider text-[#06C3DF] text-xs mb-3">
            Direct Concierge
          </p>
          <p className="text-xs text-[#F6F4EE]/75 mb-3">
            Need a custom pattern or bulk corporate numbers? Message our desk directly.
          </p>
          <button
            onClick={openConciergeWhatsApp}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#FF4B0A] border-2 border-white text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
          >
            Chat on WhatsApp →
          </button>
        </div>
      </div>

      <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-bold text-[#F6F4EE]/60 uppercase tracking-wider">
        <span>© 2024–2026 VIP NUMBER SHOP. ALL RIGHTS RESERVED.</span>
        <span className="text-[#06C3DF]">22 TELECOM CIRCLES // INSTANT UPC</span>
      </div>
    </footer>
  );
};
