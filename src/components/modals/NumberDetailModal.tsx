'use client';

import React, { useState, useMemo } from 'react';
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
  const [copied, setCopied] = useState(false);

  const similarNumbers = useMemo(() => {
    if (!item || allNumbers.length === 0) return [];
    const targetPattern = analyzeNumberPattern(item.rawNumber || item.number).patterns[0];
    return allNumbers
      .filter((n) => n.id !== item.id && n.status !== 'Sold')
      .map((n) => {
        const p = analyzeNumberPattern(n.rawNumber || n.number).patterns[0];
        const patternMatch = p === targetPattern ? 0 : 1;
        const priceDiff = Math.abs(n.price - item.price);
        return { item: n, score: patternMatch * 1000000 + priceDiff };
      })
      .sort((a, b) => a.score - b.score)
      .slice(0, 3)
      .map((x) => x.item);
  }, [item, allNumbers]);

  if (!item) return null;

  const analysis = analyzeNumberPattern(item.rawNumber || item.number);
  const status = item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available';
  const isAvailable = status === 'Available';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.number);
      setCopied(true);
      onToast(`Copied ${item.number}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast('Could not copy number');
    }
  };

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
      <div className="animate-modal-enter bg-[#F6F4EE] border border-[#080808]/25 w-full max-w-xl shadow-editorial-lg overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-[#080808]/15 px-5 py-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/60">
                REF #{item.id}
              </span>
              <span
                className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 ${
                  status === 'Available'
                    ? 'bg-[#06C3DF] text-[#080808]'
                    : status === 'Reserved'
                    ? 'bg-[#FF4B0A] text-white'
                    : 'bg-[#080808] text-white'
                }`}
              >
                {status}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <h3 className="font-display text-3xl sm:text-4xl text-[#080808] leading-none tabular-nums">
                {item.number}
              </h3>
              <button
                type="button"
                onClick={handleCopy}
                className="font-mono px-2.5 py-1 bg-[#F6F4EE] border border-[#080808]/20 text-[10px] font-bold uppercase hover:border-[#06C3DF] hover:bg-[#06C3DF]/15 transition-colors"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close details"
            className="w-8 h-8 bg-[#F6F4EE] border border-[#080808]/20 text-[#080808] font-bold flex items-center justify-center hover:border-[#080808] transition-colors flex-shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Price + Wishlist / Compare */}
          <div className="bg-white border border-[#080808]/15 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/55 block">
                SELLING PRICE
              </span>
              <p className="font-display text-3xl text-[#080808] leading-none mt-1">
                {formatINR(item.price)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleWishlist(item.id)}
                className={`px-3 py-2 text-xs font-bold uppercase border transition-colors ${
                  isWishlisted
                    ? 'bg-[#06C3DF] border-[#080808] text-[#080808]'
                    : 'bg-[#F6F4EE] border-[#080808]/20 text-[#080808] hover:border-[#080808]'
                }`}
              >
                {isWishlisted ? '♥ Saved' : '♡ Save'}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompare(item)}
                className={`px-3 py-2 text-xs font-bold uppercase border transition-colors ${
                  isCompared
                    ? 'bg-[#080808] border-[#080808] text-[#06C3DF]'
                    : 'bg-[#F6F4EE] border-[#080808]/20 text-[#080808] hover:border-[#080808]'
                }`}
              >
                {isCompared ? '✓ Comparing' : '+ Compare'}
              </button>
            </div>
          </div>

          {/* Technical Characteristics */}
          <div className="bg-white border border-[#080808]/15 p-4">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#080808]/70 mb-2.5">
              PATTERN ANALYSIS &amp; CHARACTERISTICS
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-[#F6F4EE] p-2.5 border border-[#080808]/10">
                <span className="font-mono text-[#080808]/55 block text-[9px] uppercase">Pattern</span>
                <strong className="text-[#080808] font-bold">{analysis.patterns.join(', ')}</strong>
              </div>
              <div className="bg-[#F6F4EE] p-2.5 border border-[#080808]/10">
                <span className="font-mono text-[#080808]/55 block text-[9px] uppercase">Repeats</span>
                <strong className="font-mono text-[#080808]">
                  {analysis.maxRepeatDigit ? `${analysis.maxRepeatDigit} (${analysis.maxRepeatCount}×)` : 'Balanced'}
                </strong>
              </div>
              <div className="bg-[#F6F4EE] p-2.5 border border-[#080808]/10">
                <span className="font-mono text-[#080808]/55 block text-[9px] uppercase">Ending</span>
                <strong className="font-mono text-[#080808]">{analysis.endingDigits}</strong>
              </div>
              <div className="bg-[#F6F4EE] p-2.5 border border-[#080808]/10">
                <span className="font-mono text-[#080808]/55 block text-[9px] uppercase">Porting</span>
                <strong className="text-[#080808]">TRAI MNP</strong>
              </div>
            </div>
          </div>

          {/* Price Drop Alert */}
          <form onSubmit={handleAlertSubmit} className="bg-white border border-[#080808]/15 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#080808]">
                PRICE DROP ALERT
              </h4>
              <span className="font-mono text-[10px] font-bold uppercase text-[#FF4B0A]">
                Notify on actual change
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
                className="border border-[#080808]/20 bg-[#F6F4EE] font-mono text-xs font-semibold px-2.5 py-2 focus:ring-0 focus:border-[#06C3DF]"
              />
              <input
                type="text"
                required
                value={alertContact}
                onChange={(e) => setAlertContact(e.target.value)}
                placeholder="Email or WhatsApp number"
                className="border border-[#080808]/20 bg-[#F6F4EE] text-xs font-semibold px-2.5 py-2 focus:ring-0 focus:border-[#06C3DF]"
              />
            </div>
            <button
              type="submit"
              disabled={alertSubmitting}
              className="w-full py-2 bg-[#080808] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
            >
              {alertSubmitting ? 'Saving...' : 'Subscribe to Price Alert'}
            </button>
          </form>

          {/* Similar Numbers from Real Inventory */}
          {similarNumbers.length > 0 && (
            <div className="bg-white border border-[#080808]/15 p-4">
              <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#080808]/70 mb-2.5">
                SIMILAR AVAILABLE NUMBERS
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {similarNumbers.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSelectSimilar && onSelectSimilar(sim)}
                    className="text-left p-2.5 bg-[#F6F4EE] border border-[#080808]/15 hover:border-[#06C3DF] transition-colors"
                  >
                    <p className="font-display text-lg text-[#080808] tabular-nums leading-none">
                      {sim.number}
                    </p>
                    <p className="font-mono text-[11px] font-bold text-[#FF4B0A] mt-1">
                      {formatINR(sim.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-[#080808]/15 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => openEnquireWhatsApp(item.number, item.badge || item.title, item.price)}
            className="py-2.5 bg-[#F6F4EE] border border-[#080808]/25 text-xs font-bold uppercase tracking-wider text-[#080808] hover:border-[#080808] transition-colors"
          >
            WhatsApp Enquiry
          </button>
          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => {
              onClose();
              onBuy(item);
            }}
            className={`py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
              isAvailable
                ? 'bg-[#FF4B0A] text-white hover:bg-[#080808]'
                : 'bg-[#F6F4EE] border border-[#080808]/15 text-[#080808]/45 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Reserve / Buy Now' : status}
          </button>
        </div>
      </div>
    </div>
  );
};
