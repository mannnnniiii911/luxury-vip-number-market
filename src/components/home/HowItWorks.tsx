'use client';

import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'CHOOSE YOUR NUMBER',
    desc: 'Browse 1,187+ verified VIP numbers or filter by repeating digits & numerology.',
  },
  {
    num: '02',
    title: 'RESERVE & PAY',
    desc: 'Lock your number instantly via UPI or WhatsApp concierge with 100% escrow protection.',
  },
  {
    num: '03',
    title: 'RECEIVE UPC & PORT',
    desc: 'Get your official Unique Porting Code (UPC) and activate on Jio, Airtel, or Vi.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-10"
      data-purpose="how-it-works"
    >
      <div className="mb-6">
        <span className="inline-block bg-[#080808] text-[#06C3DF] text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 mb-2">
          SIMPLE 3-STEP PROCESS
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
          HOW IT WORKS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STEPS.map((s) => (
          <div
            key={s.num}
            className="bg-white border-2 border-[#080808] p-5 shadow-[4px_4px_0px_#080808]"
          >
            <span className="font-display text-4xl text-[#FF4B0A] leading-none block mb-2">
              {s.num}
            </span>
            <h4 className="font-display text-xl text-[#080808] uppercase">
              {s.title}
            </h4>
            <p className="text-xs font-medium text-[#080808]/75 mt-1.5 leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
