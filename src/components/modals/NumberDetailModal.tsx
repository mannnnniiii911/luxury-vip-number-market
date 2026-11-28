'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';
import { analyzeNumberPattern } from '@/lib/patterns';
import { openEnquireWhatsApp } from '@/lib/whatsapp';

interface NumberDetailModalProps {
  item: VipNumber | null;
  allNumbers?: VipNumber[];
  isWishlisted: boolean;
  isCompared: boolean;
  onClose: () => void;
  onSelectSimilar?: (item: VipNumber) => void;
  onToggleWishlist: (id: number) => void;
  onToggleCompare: (item: VipNumber) => void;
  onBuy: (item: VipNumber) => void;
  onToast: (msg: string) => void;
}

export const NumberDetailModal: React.FC<NumberDetailModalProps> = ({
  item,
  allNumbers = [],
  isWishlisted,
  isCompared,
  onClose,
  onSelectSimilar,
  onToggleWishlist,
  onToggleCompare,
  onBuy,
  onToast,
}) => {
  const [alertTarget, setAlertTarget] = useState('');
  const [alertContact, setAlertContact] = useState('');
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAlertTarget('');
    bodyRef.current?.scrollTo({ top: 0 });
  }, [item?.id]);

  const similarNumbers = useMemo(() => {
    if (!item || allNumbers.length === 0) return [];
    const targetAnalysis = analyzeNumberPattern(item.rawNumber || item.number);
    const targetPattern = targetAnalysis.patterns[0];
    const targetTail2 = targetAnalysis.endingDigits.slice(-2);
    const targetCats = new Set(item.categories || []);

    return allNumbers
      .filter((n) => n.id !== item.id && n.status !== 'Sold' && n.status !== 'Reserved')
      .map((n) => {
        const candAnalysis = analyzeNumberPattern(n.rawNumber || n.number);
        const patternMatch = candAnalysis.patterns[0] === targetPattern ? 0 : 2_000_000;
        const hasSharedCategory = (n.categories || []).some((c) => targetCats.has(c)) ? 0 : 1_000_000;
        const tailMatch = candAnalysis.endingDigits.slice(-2) === targetTail2 ? 0 : 250_000;
        const priceDiff = Math.abs((n.price || 0) - (item.price || 0));
        return { item: n, score: patternMatch + hasSharedCategory + tailMatch + priceDiff };
      })
      .sort((a, b) => a.score - b.score)
      .slice(0, 3)
      .map((x) => x.item);
  }, [item, allNumbers]);

  if (!item) return null;

  const analysis = analyzeNumberPattern(item.rawNumber || item.number);
  const status = item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available';
  const isAvailable = status === 'Available';

  const handleAlertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTarget || !alertContact) return;
    setAlertSubmitting(true);
    try {
      const res = await fetch('/api/v1/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          numberId: item.id,
          number: item.number,
          currentPrice: item.price,
          targetPrice: Number(alertTarget),
          contact: alertContact,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onToast(json.error || 'Could not save price alert.');
      } else {
        onToast(json.message || 'Price drop alert saved!');
        setAlertTarget('');
        setAlertContact('');
      }
    } catch {
      onToast('Network error saving alert.');
    } finally {
      setAlertSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] modal-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-[#F6F4EE] border-2 border-[#080808] w-full max-w-lg shadow-[6px_6px_0px_#080808] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#06C3DF] border-b-2 border-[#080808] px-5 py-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#080808]">
              VIP NUMBER DETAILS // REF #{item.id}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#080808] leading-none mt-0.5 tabular-nums">
              {item.number}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="w-8 h-8 bg-white border-2 border-[#080808] text-[#080808] font-extrabold flex items-center justify-center hover:bg-[#FF4B0A] hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div ref={bodyRef} className="p-5 space-y-4 overflow-y-auto">
          {/* Status + Price */}
          <div className="bg-white border-2 border-[#080808] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 border border-[#080808] ${
                  status === 'Available'
                    ? 'bg-[#06C3DF] text-[#080808]'
                    : status === 'Reserved'
                    ? 'bg-[#FF4B0A] text-white'
                    : 'bg-[#080808] text-white'
                }`}
              >
                {status}
              </span>
              <p className="font-display text-3xl text-[#080808] mt-2 leading-none">
                {formatINR(item.price)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleWishlist(item.id)}
                className={`px-3 py-2 text-xs font-extrabold uppercase border-2 border-[#080808] ${
                  isWishlisted ? 'bg-[#FF4B0A] text-white' : 'bg-[#F6F4EE] text-[#080808]'
                }`}
              >
                {isWishlisted ? '♥ Saved' : '♡ Save'}
              </button>
              <button
                onClick={() => onToggleCompare(item)}
                className={`px-3 py-2 text-xs font-extrabold uppercase border-2 border-[#080808] ${
                  isCompared ? 'bg-[#080808] text-[#06C3DF]' : 'bg-[#F6F4EE] text-[#080808]'
                }`}
              >
                {isCompared ? '✓ Comparing' : '+ Compare'}
              </button>
            </div>
          </div>

          {/* Characteristics */}
          <div className="bg-white border-2 border-[#080808] p-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#080808] mb-2.5">
              Number Characteristics
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-[#F6F4EE] border border-[#080808] p-2">
                <span className="text-[#080808]/60 block text-[10px] font-bold uppercase">Patterns</span>
                <strong className="text-[#080808]">{analysis.patterns.join(', ')}</strong>
              </div>
              <div className="bg-[#F6F4EE] border border-[#080808] p-2">
                <span className="text-[#080808]/60 block text-[10px] font-bold uppercase">Repeating Digits</span>
                <strong className="text-[#080808]">
                  {analysis.maxRepeatDigit ? `Digit ${analysis.maxRepeatDigit} (${analysis.maxRepeatCount}×)` : 'Balanced'}
                </strong>
              </div>
              <div className="bg-[#F6F4EE] border border-[#080808] p-2">
                <span className="text-[#080808]/60 block text-[10px] font-bold uppercase">Ending Digits</span>
                <strong className="text-[#080808]">{analysis.endingDigits}</strong>
              </div>
              <div className="bg-[#F6F4EE] border border-[#080808] p-2">
                <span className="text-[#080808]/60 block text-[10px] font-bold uppercase">Transfer Type</span>
                <strong className="text-[#080808]">TRAI MNP (UPC)</strong>
              </div>
            </div>
          </div>

          {/* Price Drop Alert */}
          <form onSubmit={handleAlertSubmit} className="bg-white border-2 border-[#080808] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
                Price Drop Alert
              </h4>
              <span className="text-[10px] font-bold uppercase text-[#FF4B0A]">
                Notify on change
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="number"
                required
                min={500}
                value={alertTarget}
                onChange={(e) => setAlertTarget(e.target.value)}
                placeholder={`Target < ₹${item.price}`}
                className="border-2 border-[#080808] bg-[#F6F4EE] text-xs font-bold px-2.5 py-2 focus:ring-0"
              />
              <input
                type="text"
                required
                value={alertContact}
                onChange={(e) => setAlertContact(e.target.value)}
                placeholder="Email or WhatsApp number"
                className="border-2 border-[#080808] bg-[#F6F4EE] text-xs font-bold px-2.5 py-2 focus:ring-0"
              />
            </div>
            <button
              type="submit"
              disabled={alertSubmitting}
              className="w-full py-2 bg-[#080808] text-[#06C3DF] text-xs font-extrabold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
            >
              {alertSubmitting ? 'Saving...' : 'Set Price Drop Alert'}
            </button>
          </form>

          {/* Similar Available Numbers */}
          {similarNumbers.length > 0 && (
            <div className="bg-white border-2 border-[#080808] p-4">
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
                  Similar Available Numbers
                </h4>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 bg-[#06C3DF] border border-[#080808] text-[#080808]">
                  Ready Now
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {similarNumbers.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSelectSimilar?.(sim)}
                    className="text-left p-2.5 bg-[#F6F4EE] border-2 border-[#080808] hover:bg-[#06C3DF] transition-colors group"
                  >
                    <p className="font-display text-lg text-[#080808] leading-none tabular-nums">
                      {sim.number}
                    </p>
                    <p className="text-xs font-extrabold text-[#FF4B0A] group-hover:text-[#080808] mt-1">
                      {formatINR(sim.price)}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-[#080808]/60 group-hover:text-[#080808] mt-0.5 truncate">
                      {sim.badge || 'Available'}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t-2 border-[#080808] grid grid-cols-2 gap-3">
          <button
            onClick={() => openEnquireWhatsApp(item.number, item.badge || item.title, item.price)}
            className="py-2.5 bg-[#F6F4EE] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-[#06C3DF] transition-colors"
          >
            WhatsApp Enquiry
          </button>
          <button
            disabled={!isAvailable}
            onClick={() => {
              onClose();
              onBuy(item);
            }}
            className={`py-2.5 border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider ${
              isAvailable
                ? 'bg-[#FF4B0A] text-white shadow-[2px_2px_0px_#080808] hover:bg-[#080808]'
                : 'bg-[#E5E5E5] text-[#080808]/50 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Reserve / Buy Now' : status}
          </button>
        </div>
      </div>
    </div>
  );
};
