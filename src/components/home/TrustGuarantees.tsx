'use client';

import React from 'react';

const GUARANTEES = [
  { title: '100% LEGAL MNP', desc: 'Official TRAI-approved porting in your name.' },
  { title: 'INSTANT UPC', desc: 'Porting code delivered within minutes.' },
  { title: 'ESCROW SAFE', desc: 'Full refund guarantee on every order.' },
  { title: 'ALL INDIA', desc: 'Works across Jio, Airtel, Vi & BSNL.' },
];

export const TrustGuarantees: React.FC = () => {
  return (
    <section className="bg-white border-b-2 border-[#080808] px-4 lg:px-8 py-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {GUARANTEES.map((g) => (
          <div
            key={g.title}
            className="border-2 border-[#080808] bg-[#F6F4EE] p-3.5"
          >
            <p className="font-display text-lg text-[#080808] uppercase leading-none">
              {g.title}
            </p>
            <p className="text-[11px] font-semibold text-[#080808]/70 mt-1">
              {g.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
