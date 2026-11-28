'use client';

import React from 'react';
import Link from 'next/link';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onResetCatalog: () => void;
  onSelectCategory: (cat: string) => void;
  onOpenWishlist: () => void;
  onShowInfo: (title: string, content: string) => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  onResetCatalog,
  onSelectCategory,
  onOpenWishlist,
  onShowInfo,
}) => {
  if (!isOpen) return null;

  return (
    <div id="side-drawer" className="fixed inset-0 z-[100]">
      <div className="modal-backdrop absolute inset-0" onClick={onClose} />
      <div className="absolute top-0 right-0 h-full w-[300px] bg-[#F6F4EE] border-l border-[#080808]/20 shadow-editorial-lg p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#080808]/15">
            <div className="flex items-center gap-2">
              <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 48 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="4,2 18,2 22,14 8,14" fill="#080808" />
                <polygon points="30,2 44,2 40,14 26,14" fill="#06C3DF" />
                <polygon points="20,2 28,2 26,10 22,10" fill="#FF4B0A" />
                <polygon points="8,16 22,16 20,30 10,42" fill="#080808" />
                <polygon points="26,16 40,16 38,42 28,30" fill="#06C3DF" />
                <polygon points="20,30 28,30 24,46" fill="#FF4B0A" />
              </svg>
              <span className="font-display text-lg text-[#080808] uppercase tracking-wider">
                VIP NUMBER SHOP
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="w-8 h-8 bg-white border border-[#080808]/20 text-[#080808] text-sm font-bold flex items-center justify-center hover:border-[#080808]"
            >
              ✕
            </button>
          </div>

          <div className="py-4 space-y-2 text-xs font-bold uppercase tracking-wider text-[#080808]">
            <button
              onClick={() => {
                onClose();
                onResetCatalog();
              }}
              className="w-full text-left px-3.5 py-2.5 bg-white border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
            >
              Browse All Numbers
            </button>
            <button
              onClick={() => {
                onClose();
                onSelectCategory('00001');
              }}
              className="w-full text-left px-3.5 py-2.5 bg-white border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
            >
              00001 Executive Series
            </button>
            <button
              onClick={() => {
                onClose();
                onSelectCategory('88888');
              }}
              className="w-full text-left px-3.5 py-2.5 bg-white border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
            >
              88888 Repeating Series
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenWishlist();
              }}
              className="w-full text-left px-3.5 py-2.5 bg-[#06C3DF] border border-[#080808] text-[#080808] hover:bg-[#080808] hover:text-white transition-colors"
            >
              Saved Wishlist
            </button>
            <Link
              href="/track"
              onClick={onClose}
              className="block w-full text-left px-3.5 py-2.5 bg-white border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
            >
              Track Order
            </Link>
            <button
              onClick={() => {
                onClose();
                onShowInfo(
                  'MNP Ownership Transfer',
                  'All transfers use the official TRAI Mobile Number Portability (MNP) Unique Porting Code (UPC) issued after payment verification.'
                );
              }}
              className="w-full text-left px-3.5 py-2.5 bg-white border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
            >
              How Transfer Works
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[#080808]/15">
          <button
            onClick={() => {
              onClose();
              openConciergeWhatsApp();
            }}
            className="w-full py-3 bg-[#080808] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#FF4B0A] transition-colors"
          >
            WhatsApp Support →
          </button>
        </div>
      </div>
    </div>
  );
};
