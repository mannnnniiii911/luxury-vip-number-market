'use client';

import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'SELECT & COMPARE',
    desc: 'Filter by digits, pattern mode, or price bracket and inspect characteristics.',
  },
  {
    num: '02',
    title: 'RESERVE & VERIFY',
    desc: 'Place an atomic reservation and submit your payment reference for manual verification.',
  },
  {
    num: '03',
    title: 'UPC & MNP PORT',
    desc: 'Receive your Unique Porting Code after verification and complete KYC on Jio, Airtel, or Vi.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="bg-white border-b border-[#080808]/15 px-4 lg:px-8 py-10"
      data-purpose="how-it-works"
    >
      <div className="mb-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF4B0A] block mb-1">
          ACQUISITION WORKFLOW
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
          HOW IT WORKS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STEPS.map((s) => (
          <div
            key={s.num}
            className="bg-[#F6F4EE] border border-[#080808]/15 p-5"
          >
            <span className="font-display text-3xl text-[#FF4B0A] leading-none block mb-2">
              {s.num}
            </span>
            <h4 className="font-display text-xl text-[#080808] uppercase">
              {s.title}
            </h4>
            <p className="text-xs text-[#080808]/75 mt-1.5 leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
