'use client';

import React from 'react';
import Link from 'next/link';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

interface SiteFooterProps {
  onShowInfo: (title: string, content: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onShowInfo }) => {
  return (
    <footer className="bg-[#080808] text-white border-t border-[#080808] px-4 lg:px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
        {/* Brand & Description */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 48 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#06C3DF] uppercase">
                NUMBER SHOP
              </span>
            </div>
          </div>
          <p className="text-xs text-white/65 leading-relaxed">
            curated vanity mobile number marketplace in India with official TRAI MNP porting and manual escrow payment verification.
          </p>
        </div>

        {/* Browse Categories */}
        <div className="text-xs">
          <p className="font-mono font-bold uppercase tracking-wider text-[#06C3DF] mb-3 text-[11px]">
            Browse
          </p>
          <ul className="space-y-2 text-white/75">
            <li><a href="#numbers-grid" className="hover:text-[#06C3DF] transition-colors">VIP Number Catalog</a></li>
            <li><a href="#offers-section" className="hover:text-[#06C3DF] transition-colors">Curated Collections</a></li>
            <li><a href="#numerology-finder" className="hover:text-[#06C3DF] transition-colors">Digit Sum Finder</a></li>
            <li><Link href="/track" className="hover:text-[#06C3DF] transition-colors">Track Your Order</Link></li>
          </ul>
        </div>

        {/* Support & Policies */}
        <div className="text-xs">
          <p className="font-mono font-bold uppercase tracking-wider text-[#06C3DF] mb-3 text-[11px]">
            Support &amp; Legal
          </p>
          <ul className="space-y-2 text-white/75">
            <li><a href="#trust-centre" className="hover:text-[#06C3DF] transition-colors">FAQs &amp; Transfer Process</a></li>
            <li>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'Privacy Policy',
                    'Customer contact details submitted via enquiries, reservations, or price alerts are used strictly for order processing, MNP porting coordination, and requested alerts.'
                  )
                }
                className="hover:text-[#06C3DF] transition-colors text-left"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() =>
                  onShowInfo(
                    'Terms & Conditions',
                    'All mobile number transfers are subject to TRAI MNP rules, valid KYC documentation by the buyer, and manual payment verification prior to UPC issuance.'
                  )
                }
                className="hover:text-[#06C3DF] transition-colors text-left"
              >
                Terms &amp; Conditions
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & WhatsApp */}
        <div>
          <p className="font-mono font-bold uppercase tracking-wider text-[#FF4B0A] text-[11px] mb-3">
            Customer Support
          </p>
          <p className="font-mono text-xs text-white/80 mb-3">
            WhatsApp: +91 62909 69079
          </p>
          <button
            type="button"
            onClick={openConciergeWhatsApp}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#FF4B0A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
          >
            Message on WhatsApp →
          </button>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] text-white/50 uppercase tracking-wider">
        <span>© 2024–2026 VIP NUMBER SHOP. ALL RIGHTS RESERVED.</span>
        <span className="text-[#06C3DF]">TRAI MNP COMPLIANT // PAN-INDIA</span>
      </div>
    </footer>
  );
};
