'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';
import { openEscrowBuyWhatsApp } from '@/lib/whatsapp';

interface BuyModalProps {
  item: VipNumber | null;
  onClose: () => void;
  onSuccess: (item: VipNumber, carrier: string) => void;
}

export const BuyModal: React.FC<BuyModalProps> = ({ item, onClose, onSuccess }) => {
  const [carrier, setCarrier] = useState('Jio');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [upiReference, setUpiReference] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdRef, setCreatedRef] = useState<string | null>(null);

  if (!item) return null;

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          numberId: item.id,
          carrier,
          customerName,
          customerPhone,
          upiReference,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Could not reserve this number.');
        return;
      }
      setCreatedRef(json.order.ref);
      onSuccess(item, carrier);
    } catch {
      setError('Network error while creating order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="buy-modal" className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="modal-backdrop absolute inset-0" onClick={onClose} />
      <div className="animate-modal-enter relative bg-[#F6F4EE] border border-[#080808]/25 max-w-md w-full p-5 shadow-editorial-lg z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-[#080808]/15">
          <div>
            <span className="font-mono text-[10px] font-bold text-[#FF4B0A] uppercase tracking-wider">
              Reserve &amp; MNP Port
            </span>
            <h3 id="modal-number-title" className="font-display text-2xl text-[#080808] uppercase tabular-nums">
              {item.number}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border border-[#080808]/20 flex items-center justify-center text-[#080808] font-bold hover:border-[#080808] transition-colors"
          >
            ✕
          </button>
        </div>

        {createdRef ? (
          <div className="py-5 space-y-4">
            <div className="bg-[#06C3DF] border-2 border-[#080808] p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#080808]">
                ORDER RESERVED // 30-MIN HOLD
              </p>
              <p className="font-display text-3xl text-[#080808] mt-1">{createdRef}</p>
              <p className="text-xs font-bold text-[#080808] mt-1">
                {upiReference
                  ? 'Payment verification pending. Our team will verify your UPI reference before issuing the UPC.'
                  : 'Order received. Complete payment & share your reference on WhatsApp to initiate verification.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                href={`/track?ref=${encodeURIComponent(createdRef)}`}
                className="py-2.5 bg-white border-2 border-[#080808] text-center text-xs font-extrabold uppercase tracking-wider hover:bg-[#06C3DF]"
              >
                Track Order →
              </Link>
              <button
                onClick={() => openEscrowBuyWhatsApp(item.title, item.number, carrier, item.price)}
                className="py-2.5 bg-[#FF4B0A] border-2 border-[#080808] text-white text-xs font-extrabold uppercase tracking-wider"
              >
                Confirm on WhatsApp
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="py-4 space-y-3">
            <div className="bg-white border-2 border-[#080808] p-3 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-[#080808]/70">Selling Price</span>
              <strong id="modal-number-price" className="font-display text-2xl text-[#080808]">
                {formatINR(item.price)}
              </strong>
            </div>

            <div>
              <label className="text-[11px] font-extrabold uppercase text-[#080808] block mb-1">
                Target Operator
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Jio', 'Airtel', 'Vi'] as const).map((c) => (
                  <label
                    key={c}
                    className={`border-2 border-[#080808] p-2 text-center text-xs font-extrabold uppercase cursor-pointer transition ${
                      carrier === c ? 'bg-[#06C3DF] text-[#080808]' : 'bg-white text-[#080808]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="carrier"
                      value={c}
                      checked={carrier === c}
                      onChange={() => setCarrier(c)}
                      className="hidden"
                    />
                    {c === 'Jio' ? 'Jio 5G' : c === 'Airtel' ? 'Airtel' : 'Vi'}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name *"
                className="border-2 border-[#080808] bg-white text-xs font-bold px-3 py-2 focus:ring-0"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="10-Digit Mobile *"
                className="border-2 border-[#080808] bg-white text-xs font-bold px-3 py-2 focus:ring-0"
              />
            </div>

            {/* UPI Payment Reference (manual verification) */}
            <div className="bg-white border-2 border-[#080808] p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase">
                <span>UPI Payment (Optional Now)</span>
                <span className="text-[#FF4B0A]">Manual Verification</span>
              </div>
              <input
                type="text"
                value={upiReference}
                onChange={(e) => setUpiReference(e.target.value)}
                placeholder="Enter 12-digit UPI UTR / Ref (if already paid)"
                className="w-full border-2 border-[#080808] bg-[#F6F4EE] text-xs font-bold px-2.5 py-2 focus:ring-0"
              />
              <p className="text-[10px] font-medium text-[#080808]/65">
                Payments are verified manually by our team before issuing your MNP Unique Porting Code (UPC).
              </p>
            </div>

            {error && (
              <p className="text-xs font-extrabold text-[#FF4B0A] bg-white border-2 border-[#FF4B0A] p-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#FF4B0A] border-2 border-[#080808] text-white font-display text-lg uppercase tracking-wider shadow-[3px_3px_0px_#080808] hover:bg-[#080808] transition-colors"
            >
              {submitting ? 'RESERVING...' : 'RESERVE NUMBER & CREATE ORDER'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
