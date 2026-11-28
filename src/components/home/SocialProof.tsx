'use client';

import React from 'react';

export const SocialProof: React.FC = () => {
  return (
    <section className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FF4B0A]">
            TRUSTED ACROSS INDIA
          </span>
          <p className="font-display text-2xl text-[#080808] uppercase leading-none mt-0.5">
            4,500+ VIP NUMBERS DELIVERED
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-extrabold uppercase text-[#080808]">
          <span className="px-3 py-1.5 bg-white border-2 border-[#080808]">★ 4.9/5 RATING</span>
          <span className="px-3 py-1.5 bg-[#06C3DF] border-2 border-[#080808]">VERIFIED SELLER</span>
        </div>
      </div>
    </section>
  );
};
