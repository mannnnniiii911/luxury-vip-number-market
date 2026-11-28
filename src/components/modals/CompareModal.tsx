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
      <div className="bg-[#F6F4EE] border-2 border-[#080808] w-full max-w-3xl shadow-[6px_6px_0px_#080808] overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-[#080808] text-white border-b-2 border-[#080808] px-5 py-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#06C3DF]">
              SIDE-BY-SIDE COMPARISON ({items.length}/3)
            </span>
            <h3 className="font-display text-2xl uppercase">COMPARE VIP NUMBERS</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white text-[#080808] border-2 border-[#080808] font-extrabold flex items-center justify-center hover:bg-[#FF4B0A] hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-x-auto overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-sm font-bold text-[#080808] py-8 text-center">
              Select up to 3 numbers using the + Compare button to compare them side by side.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {items.map((item) => {
                const analysis = analyzeNumberPattern(item.rawNumber || item.number);
                const status = item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available';
                return (
                  <div key={item.id} className="bg-white border-2 border-[#080808] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="bg-[#06C3DF] border border-[#080808] px-2 py-0.5 text-[10px] font-extrabold uppercase">
                          {status}
                        </span>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-[11px] font-extrabold text-[#FF4B0A] uppercase hover:underline"
                        >
                          Remove
                        </button>
                      </div>

                      <p className="font-display text-2xl text-[#080808] border-y border-[#080808]/15 py-2 tabular-nums">
                        {item.number}
                      </p>

                      <p className="font-display text-2xl text-[#FF4B0A] mt-2">
                        {formatINR(item.price)}
                      </p>

                      <dl className="mt-3 space-y-1.5 text-xs">
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1">
                          <dt className="font-bold text-[#080808]/60 uppercase">Pattern</dt>
                          <dd className="font-extrabold text-[#080808] text-right">{analysis.patterns.join(', ')}</dd>
                        </div>
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1">
                          <dt className="font-bold text-[#080808]/60 uppercase">Repeats</dt>
                          <dd className="font-extrabold text-[#080808]">
                            {analysis.maxRepeatDigit ? `${analysis.maxRepeatDigit} (${analysis.maxRepeatCount}×)` : '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-[#080808]/10 pb-1">
                          <dt className="font-bold text-[#080808]/60 uppercase">Ending</dt>
                          <dd className="font-extrabold text-[#080808]">{analysis.endingDigits}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="font-bold text-[#080808]/60 uppercase">Mirror / Seq</dt>
                          <dd className="font-extrabold text-[#080808]">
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

        <div className="p-4 bg-white border-t-2 border-[#080808] flex flex-wrap gap-2 justify-between">
          <button
            onClick={onClear}
            className="px-4 py-2 bg-[#F6F4EE] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider"
          >
            Clear All
          </button>
          {items.length > 0 && (
            <button
              onClick={() => openMultiEnquireWhatsApp(items)}
              className="px-5 py-2 bg-[#FF4B0A] border-2 border-[#080808] text-white text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#080808]"
            >
              Enquire Selected on WhatsApp ({items.length})
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
