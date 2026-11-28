'use client';

import React from 'react';
import Link from 'next/link';

export const SocialProof: React.FC = () => {
  return (
    <section className="bg-white border-b border-[#080808]/15 px-4 lg:px-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF4B0A]">
            LIVE ORDER VERIFICATION
          </span>
          <p className="font-display text-2xl text-[#080808] uppercase leading-none mt-1">
            REAL-TIME INVENTORY &amp; ORDER TRACKING
          </p>
        </div>
        <div className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase">
          <span className="px-3 py-1.5 bg-[#F6F4EE] border border-[#080808]/20 text-[#080808]">
            1,187 NUMBERS INDEXED
          </span>
          <Link
            href="/track"
            className="px-3 py-1.5 bg-[#06C3DF] border border-[#080808] text-[#080808] hover:bg-[#080808] hover:text-white transition-colors"
          >
            TRACK ORDER →
          </Link>
        </div>
      </div>
    </section>
  );
};
