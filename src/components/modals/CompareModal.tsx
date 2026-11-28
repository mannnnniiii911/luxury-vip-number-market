'use client';

import React from 'react';
import { VipNumber } from '@luxury-vip/shared-types';
import { formatINR } from '@/lib/utils';
import { analyzeNumberPattern } from '@/lib/patterns';
import { openMultiEnquireWhatsApp } from '@/lib/whatsapp';

interface CompareModalProps {
  isOpen: boolean;
  items: VipNumber[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  items,
  onClose,
  onRemove,
  onClear,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] modal-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="animate-modal-enter bg-[#F6F4EE] border border-[#080808]/25 w-full max-w-3xl shadow-editorial-lg overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-[#080808] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#06C3DF]">
              COMPARISON MATRIX ({items.length}/3)
            </span>
            <h3 className="font-display text-2xl uppercase">COMPARE VIP NUMBERS</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            className="w-8 h-8 bg-white text-[#080808] font-bold flex items-center justify-center hover:bg-[#06C3DF] transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-x-auto overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-sm font-semibold text-[#080808]/70 py-10 text-center">
              Select up to 3 numbers using the CMP button on cards to compare specifications side by side.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {items.map((item) => {
                const analysis = analyzeNumberPattern(item.rawNumber || item.number);
                const status = item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available';
                return (
                  <div key={item.id} className="bg-white border border-[#080808]/20 p-4 flex flex-col justify-between shadow-editorial-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`font-mono px-2 py-0.5 text-[10px] font-bold uppercase ${
                            status === 'Available' ? 'bg-[#06C3DF] text-[#080808]' : 'bg-[#FF4B0A] text-white'
                          }`}
                        >
                          {status}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="font-mono text-[10px] font-bold text-[#FF4B0A] uppercase hover:underline"
                        >
                          Remove
                        </button>
                      </div>

                      <p className="font-display text-2xl text-[#080808] border-y border-[#080808]/10 py-2.5 tabular-nums">
                        {item.number}
                      </p>

                      <p className="font-display text-2xl text-[#080808] mt-2.5">
                        {formatINR(item.price)}
                      </p>

                      <dl className="mt-3 space-y-2 text-xs">
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1.5">
                          <dt className="font-mono text-[10px] text-[#080808]/55 uppercase">Pattern</dt>
                          <dd className="font-bold text-[#080808] text-right">{analysis.patterns.join(', ')}</dd>
                        </div>
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1.5">
                          <dt className="font-mono text-[10px] text-[#080808]/55 uppercase">Repeats</dt>
                          <dd className="font-mono font-bold text-[#080808]">
                            {analysis.maxRepeatDigit ? `${analysis.maxRepeatDigit} (${analysis.maxRepeatCount}×)` : '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1.5">
                          <dt className="font-mono text-[10px] text-[#080808]/55 uppercase">Ending</dt>
                          <dd className="font-mono font-bold text-[#080808]">{analysis.endingDigits}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="font-mono text-[10px] text-[#080808]/55 uppercase">Type</dt>
                          <dd className="font-bold text-[#080808]">
                            {analysis.isMirror ? 'Mirror' : analysis.isSequential ? 'Sequential' : 'Standard'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-[#080808]/15 flex flex-wrap gap-2 justify-between">
          <button
            type="button"
            onClick={onClear}
            className="px-4 py-2 bg-[#F6F4EE] border border-[#080808]/20 text-xs font-bold uppercase tracking-wider hover:border-[#080808]"
          >
            Clear All
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => openMultiEnquireWhatsApp(items)}
              className="px-5 py-2 bg-[#FF4B0A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#080808] transition-colors"
            >
              Enquire Selected on WhatsApp ({items.length})
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
