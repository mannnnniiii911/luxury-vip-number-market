'use client';

import React from 'react';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

export const ConciergeCTA: React.FC = () => {
  return (
    <section className="bg-[#06C3DF] border-t border-[#080808]/15 px-4 lg:px-8 py-9">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono inline-block bg-[#080808] text-white text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-0.5 mb-2">
            CONCIERGE SOURCING
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            NEED A CUSTOM DIGIT PATTERN?
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#080808]/80 mt-1.5">
            Message our team directly on WhatsApp (+91 62909 69079) for matching family numbers or custom corporate blocks.
          </p>
        </div>

        <button
          type="button"
          onClick={openConciergeWhatsApp}
          className="px-6 py-3 bg-[#080808] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#FF4B0A] transition-colors whitespace-nowrap"
        >
          Contact Concierge →
        </button>
      </div>
    </section>
  );
};
