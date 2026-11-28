'use client';

import React from 'react';

const HIGHLIGHTS = [
  { title: 'OFFICIAL MNP', desc: 'Transferred via TRAI Unique Porting Code in your KYC name.' },
  { title: 'ATOMIC HOLD', desc: '30-minute reservation lock prevents duplicate bookings.' },
  { title: 'VERIFIED PAYMENT', desc: 'Manual UPI UTR verification before UPC issuance.' },
  { title: 'PAN-INDIA OPERATORS', desc: 'Portable to Jio, Airtel, Vi, or BSNL.' },
];

export const TrustGuarantees: React.FC = () => {
  return (
    <section className="bg-[#F6F4EE] border-b border-[#080808]/15 px-4 lg:px-8 py-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {HIGHLIGHTS.map((g) => (
          <div
            key={g.title}
            className="border border-[#080808]/15 bg-white p-4 shadow-editorial-sm"
          >
            <p className="font-display text-lg text-[#080808] uppercase leading-none">
              {g.title}
            </p>
            <p className="text-[11px] text-[#080808]/70 mt-1.5 leading-relaxed">
              {g.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
