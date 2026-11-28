'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { openConciergeWhatsApp } from '@/lib/whatsapp';

const FAQS = [
  {
    q: 'How does VIP mobile number ownership transfer work?',
    a: 'All transfers follow the official TRAI-regulated Mobile Number Portability (MNP) process. After payment verification, our team issues a Unique Porting Code (UPC). You submit this UPC with your Aadhaar/KYC at any authorized Jio, Airtel, Vi, or BSNL store or doorstep SIM agent to complete the port in your own legal name.',
  },
  {
    q: 'How long does porting and activation take?',
    a: 'Standard MNP porting timelines depend on telecom operator processing and circle regulations (intra-circle vs. inter-circle). We issue the UPC promptly after payment verification, and your chosen telecom operator completes SIM activation per TRAI MNP schedules.',
  },
  {
    q: 'What is your refund and cancellation policy?',
    a: 'If a Unique Porting Code (UPC) cannot be generated or a transfer fails due to a seller-side issue, 100% of your verified payment is refunded. Once a valid UPC is issued and used for porting, cancellations are not possible.',
  },
  {
    q: 'How do payments and reservations work?',
    a: 'When you reserve a number, it is held for 30 minutes to prevent duplicate bookings. Payments made via UPI are verified manually by our team using your UTR reference before moving the order to Payment Verified and issuing the UPC.',
  },
  {
    q: 'Can I enquire about multiple VIP numbers at once?',
    a: 'Yes. Use the Compare button on up to 3 numbers or save numbers to your Wishlist, then click Enquire Selected / Enquire All to send a single formatted message to our WhatsApp desk (+91 62909 69079).',
  },
];

export const TrustCentre: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="trust-centre"
      className="bg-[#F6F4EE] border-b-2 border-[#080808] px-4 lg:px-8 py-10"
      data-purpose="trust-centre"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block bg-[#080808] text-[#06C3DF] text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 mb-2">
            TRANSPARENCY &amp; POLICIES
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-[#080808] uppercase leading-none">
            CUSTOMER TRUST CENTRE
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/track"
            className="px-4 py-2 bg-[#06C3DF] border-2 border-[#080808] text-[#080808] text-xs font-extrabold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
          >
            Track Existing Order →
          </Link>
          <button
            onClick={openConciergeWhatsApp}
            className="px-4 py-2 bg-white border-2 border-[#080808] text-[#080808] text-xs font-extrabold uppercase tracking-wider hover:bg-[#080808] hover:text-white transition-colors"
          >
            Support: +91 62909 69079
          </button>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border-2 border-[#080808] p-4">
          <h4 className="font-display text-xl text-[#080808] uppercase">About &amp; Support</h4>
          <p className="text-xs font-medium text-[#080808]/80 mt-1.5 leading-relaxed">
            VIP Number Shop connects buyers across India with verified vanity mobile numbers. Direct support is available via WhatsApp at <strong>+91 62909 69079</strong>.
          </p>
        </div>
        <div className="bg-white border-2 border-[#080808] p-4">
          <h4 className="font-display text-xl text-[#080808] uppercase">Ownership Transfer</h4>
          <p className="text-xs font-medium text-[#080808]/80 mt-1.5 leading-relaxed">
            Every number is transferred via official TRAI MNP (Unique Porting Code) directly into your Aadhaar/KYC name at your chosen telecom operator.
          </p>
        </div>
        <div className="bg-white border-2 border-[#080808] p-4">
          <h4 className="font-display text-xl text-[#080808] uppercase">Payment &amp; Privacy</h4>
          <p className="text-xs font-medium text-[#080808]/80 mt-1.5 leading-relaxed">
            Payments are verified manually before UPC issuance. Contact details are used solely for order coordination and MNP porting.
          </p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white border-2 border-[#080808]">
        <div className="bg-[#080808] text-[#06C3DF] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider">
          FREQUENTLY ASKED QUESTIONS
        </div>
        <div className="divide-y-2 divide-[#080808]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F4EE] transition-colors"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#080808]">
                    {faq.q}
                  </span>
                  <span className="w-6 h-6 bg-[#06C3DF] border border-[#080808] text-[#080808] font-extrabold flex items-center justify-center flex-shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm font-medium text-[#080808]/80 leading-relaxed bg-[#F6F4EE]/60">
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
