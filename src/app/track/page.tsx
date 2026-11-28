'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ORDER_STAGES, OrderStage } from '@/types/marketplace';
import { formatINR } from '@/lib/utils';

interface PublicOrder {
  ref: string;
  number: string;
  price: number;
  carrier: string;
  customerName: string;
  maskedPhone: string;
  paymentVerified: boolean;
  stage: OrderStage;
  createdAt: string;
  updatedAt: string;
  history: Array<{ stage: OrderStage; note: string; timestamp: string }>;
}

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') || '';

  const [refInput, setRefInput] = useState(initialRef);
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookupOrder = async (ref: string) => {
    const clean = ref.trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const res = await fetch(`/api/v1/orders?ref=${encodeURIComponent(clean)}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Order not found.');
      } else {
        setOrder(json.order);
      }
    } catch {
      setError('Could not fetch order status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRef) {
      lookupOrder(initialRef);
    }
  }, [initialRef]);

  const currentStageIndex = order ? ORDER_STAGES.indexOf(order.stage) : -1;

  return (
    <div className="min-h-screen w-full bg-[#F6F4EE] text-[#080808]">
      {/* Header */}
      <header className="bg-[#080808] text-white border-b-2 border-[#080808] px-4 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-wider uppercase text-[#06C3DF]">
          VIP NUMBER SHOP
        </Link>
        <Link
          href="/"
          className="px-3.5 py-1.5 bg-white text-[#080808] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider hover:bg-[#06C3DF]"
        >
          ← Back to Catalog
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <div className="bg-[#06C3DF] border-2 border-[#080808] p-6 shadow-[4px_4px_0px_#080808]">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#080808]">
            LIVE ORDER STATUS
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#080808] uppercase mt-1">
            TRACK YOUR ORDER
          </h1>
          <p className="text-xs sm:text-sm font-bold text-[#080808]/85 mt-1">
            Enter your unique order reference (e.g. VIP-A1B2C3) to view real-time verification &amp; MNP transfer progress.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              lookupOrder(refInput);
            }}
            className="mt-4 flex flex-col sm:flex-row gap-2"
          >
            <input
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value.toUpperCase())}
              placeholder="Enter Order Reference (e.g. VIP-XXXXXX)"
              className="flex-1 border-2 border-[#080808] bg-white px-3.5 py-3 text-sm font-extrabold uppercase text-[#080808] focus:ring-0"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#FF4B0A] border-2 border-[#080808] text-white font-display text-lg uppercase tracking-wider shadow-[2px_2px_0px_#080808] hover:bg-[#080808]"
            >
              {loading ? 'CHECKING...' : 'TRACK ORDER'}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-white border-2 border-[#FF4B0A] p-4 text-sm font-extrabold text-[#FF4B0A]">
            {error}
          </div>
        )}

        {order && (
          <div className="bg-white border-2 border-[#080808] p-5 sm:p-6 shadow-[4px_4px_0px_#080808] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-[#080808]">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF4B0A]">
                  REF: {order.ref}
                </span>
                <h2 className="font-display text-3xl text-[#080808] tabular-nums">
                  {order.number}
                </h2>
                <p className="text-xs font-bold text-[#080808]/70 mt-0.5">
                  Operator: {order.carrier} • Customer: {order.customerName} ({order.maskedPhone})
                </p>
              </div>
              <div className="text-right">
                <span className="font-display text-2xl text-[#080808] block">
                  {formatINR(order.price)}
                </span>
                <span
                  className={`inline-block mt-1 px-2.5 py-0.5 text-[10px] font-extrabold uppercase border border-[#080808] ${
                    order.paymentVerified ? 'bg-[#06C3DF] text-[#080808]' : 'bg-[#F6F4EE] text-[#080808]'
                  }`}
                >
                  {order.paymentVerified ? 'Payment Verified' : 'Payment Unverified'}
                </span>
              </div>
            </div>

            {/* 5-Stage Progress */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-3">
                Transfer Stages
              </h3>
              <div className="space-y-2">
                {ORDER_STAGES.map((stage, idx) => {
                  const completed = idx <= currentStageIndex;
                  const current = idx === currentStageIndex;
                  return (
                    <div
                      key={stage}
                      className={`p-3 border-2 border-[#080808] flex items-center justify-between ${
                        current
                          ? 'bg-[#06C3DF]'
                          : completed
                          ? 'bg-[#F6F4EE]'
                          : 'bg-white opacity-50'
                      }`}
                    >
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        {idx + 1}. {stage}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase">
                        {current ? 'CURRENT' : completed ? 'DONE' : 'PENDING'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* History */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-2">
                Status History
              </h3>
              <div className="space-y-2">
                {order.history.map((h, i) => (
                  <div key={i} className="bg-[#F6F4EE] border border-[#080808] p-3 text-xs">
                    <div className="flex justify-between font-extrabold">
                      <span>{h.stage}</span>
                      <span className="text-[#080808]/60">{new Date(h.timestamp).toLocaleString()}</span>
                    </div>
                    <p className="text-[#080808]/80 mt-1">{h.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm font-bold">Loading tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
