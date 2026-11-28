'use client';

import React from 'react';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

export const ConciergeCTA: React.FC = () => {
  return (
    <section className="bg-[#06C3DF] border-b-2 border-[#080808] px-4 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block bg-[#080808] text-white text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-0.5 mb-2">
            CUSTOM REQUESTS
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            LOOKING FOR A SPECIFIC PATTERN?
          </h3>
          <p className="text-xs sm:text-sm font-bold text-[#080808]/85 mt-1">
            Our VIP desk sources custom birth-date, business, and matching family numbers on demand.
          </p>
        </div>

        <button
          onClick={openConciergeWhatsApp}
          className="px-6 py-3.5 bg-[#FF4B0A] border-2 border-[#080808] text-white font-display text-lg uppercase tracking-wider shadow-[4px_4px_0px_#080808] hover:bg-[#080808] transition-colors whitespace-nowrap"
        >
          MESSAGE VIP DESK →
        </button>
      </div>
    </section>
  );
};
