'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

const FAQS = [
  {
    q: 'How does mobile number ownership transfer work?',
    a: 'All transfers follow the official TRAI-regulated Mobile Number Portability (MNP) process. After payment verification, our team generates a Unique Porting Code (UPC). You submit the UPC with your Aadhaar/KYC at any authorized Jio, Airtel, Vi, or BSNL outlet to activate the number in your legal name.',
  },
  {
    q: 'What factors affect porting and activation timelines?',
    a: 'Porting duration depends on telecom operator processing schedules and telecom circle rules (intra-circle vs. inter-circle). We share the UPC after manual payment verification; final activation is completed by your chosen carrier.',
  },
  {
    q: 'How does your payment and refund process work?',
    a: 'Reserving a number places a 30-minute hold to prevent duplicate purchases. UPI payments are verified manually using your UTR reference before UPC issuance. If a valid UPC cannot be generated for an eligible paid order, a full refund is issued.',
  },
  {
    q: 'Can I reserve or enquire about multiple numbers?',
    a: 'Yes. Use CMP to compare up to 3 numbers side by side, or save multiple numbers to your Wishlist and use Enquire All to send a formatted multi-number WhatsApp request (+91 62909 69079).',
  },
];

export const TrustCentre: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="trust-centre"
      className="bg-[#F6F4EE] border-b border-[#080808]/15 px-4 lg:px-8 py-10"
      data-purpose="trust-centre"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#080808]/10">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF4B0A] block mb-1">
            CUSTOMER TRUST CENTRE
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            TRANSFER, PAYMENT &amp; POLICIES
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/track"
            className="px-4 py-2 bg-[#06C3DF] border border-[#080808] text-[#080808] text-xs font-bold uppercase tracking-wider hover:bg-[#080808] hover:text-white transition-colors"
          >
            Track Order →
          </Link>
          <button
            type="button"
            onClick={openConciergeWhatsApp}
            className="px-4 py-2 bg-white border border-[#080808]/25 text-[#080808] text-xs font-bold uppercase tracking-wider hover:border-[#080808] transition-colors"
          >
            Support: +91 62909 69079
          </button>
        </div>
      </div>

      {/* Editorial Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-[#080808]/15 p-5 shadow-editorial-sm">
          <span className="font-mono text-[10px] font-bold uppercase text-[#FF4B0A]">01 // TRANSFER PROCESS</span>
          <h4 className="font-display text-xl text-[#080808] uppercase mt-1">TRAI MNP Porting</h4>
          <p className="text-xs text-[#080808]/75 mt-2 leading-relaxed">
            Every purchase uses official Unique Porting Codes (UPC) so ownership transfers directly into your personal or business Aadhaar/KYC record.
          </p>
        </div>

        <div className="bg-white border border-[#080808]/15 p-5 shadow-editorial-sm">
          <span className="font-mono text-[10px] font-bold uppercase text-[#06C3DF] bg-[#080808] px-1.5 py-0.5">02 // VERIFIED PAYMENT</span>
          <h4 className="font-display text-xl text-[#080808] uppercase mt-1">Atomic Reservation</h4>
          <p className="text-xs text-[#080808]/75 mt-2 leading-relaxed">
            Creating an order locks the number against duplicate bookings while our team manually verifies your UPI transaction reference before issuing the UPC.
          </p>
        </div>

        <div className="bg-white border border-[#080808]/15 p-5 shadow-editorial-sm">
          <span className="font-mono text-[10px] font-bold uppercase text-[#080808]/60">03 // SUPPORT DESK</span>
          <h4 className="font-display text-xl text-[#080808] uppercase mt-1">Direct Concierge</h4>
          <p className="text-xs text-[#080808]/75 mt-2 leading-relaxed">
            Dedicated human assistance via WhatsApp (+91 62909 69079) for pattern sourcing, carrier porting questions, and corporate requirements.
          </p>
        </div>
      </div>

      {/* Interactive FAQ Accordion */}
      <div className="bg-white border border-[#080808]/20 shadow-editorial-sm">
        <div className="bg-[#080808] text-white px-4 py-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#06C3DF]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <span className="font-mono text-[10px] text-white/60">
            {FAQS.length} TOPICS
          </span>
        </div>
        <div className="divide-y divide-[#080808]/15">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F4EE]/70 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#080808]">
                    {faq.q}
                  </span>
                  <span className={`font-mono w-6 h-6 text-xs font-bold flex items-center justify-center border flex-shrink-0 transition-colors ${
                    isOpen ? 'bg-[#06C3DF] border-[#080808] text-[#080808]' : 'bg-[#F6F4EE] border-[#080808]/20 text-[#080808]'
                  }`}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-[#080808]/75 leading-relaxed bg-[#F6F4EE]/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
