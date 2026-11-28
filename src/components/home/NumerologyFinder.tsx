'use client';

import React from 'react';

interface NumerologyFinderProps {
  birthDay: number;
  targetSum: string;
  matchCount: number;
  onChangeBirthDay: (day: number) => void;
  onChangeTargetSum: (sum: string) => void;
  onApply: () => void;
}

export const NumerologyFinder: React.FC<NumerologyFinderProps> = ({
  birthDay,
  targetSum,
  matchCount,
  onChangeBirthDay,
  onChangeTargetSum,
  onApply,
}) => {
  return (
    <section
      id="numerology-finder"
      className="bg-[#F6F4EE] border-b border-[#080808]/15 px-4 lg:px-8 py-3"
      data-purpose="numerology-finder"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-mono bg-white border border-[#080808]/20 text-[#080808] text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5">
            DIGIT SUM FINDER
          </span>
          <span className="text-xs font-medium text-[#080808]/75">
            Filter numbers by preferred digit total or personal digit preference.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[#080808]/80">
            <span>Digit:</span>
            <select
              value={birthDay}
              onChange={(e) => onChangeBirthDay(Number(e.target.value))}
              className="border border-[#080808]/25 bg-white text-xs font-bold text-[#080808] py-1.5 px-2 focus:ring-0 focus:border-[#06C3DF]"
            >
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <input
            type="number"
            min={1}
            max={99}
            value={targetSum}
            onChange={(e) => onChangeTargetSum(e.target.value)}
            placeholder="Target Sum (e.g. 9)"
            aria-label="Target digit sum"
            className="w-36 border border-[#080808]/25 bg-white font-mono text-xs font-semibold text-[#080808] py-1.5 px-2.5 placeholder:text-[#080808]/40 focus:ring-0 focus:border-[#06C3DF]"
          />

          <button
            type="button"
            onClick={onApply}
            className="px-4 py-1.5 bg-[#080808] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
          >
            Match {matchCount > 0 ? `(${matchCount})` : ''}
          </button>
        </div>
      </div>
    </section>
  );
};
