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
      className="bg-white border-b-2 border-[#080808] px-4 lg:px-8 py-4"
      data-purpose="numerology-finder"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <span className="inline-block bg-[#06C3DF] border border-[#080808] text-[#080808] text-[10px] font-extrabold uppercase tracking-[0.15em] px-2 py-0.5 mr-2">
            NUMEROLOGY MATCH
          </span>
          <span className="text-xs font-bold text-[#080808]">
            Find numbers aligned with your lucky digit or birth date.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#080808]">
            <span>Birth Day:</span>
            <select
              value={birthDay}
              onChange={(e) => onChangeBirthDay(Number(e.target.value))}
              className="border-2 border-[#080808] bg-[#F6F4EE] text-xs font-bold text-[#080808] py-1.5 px-2 focus:ring-0 focus:border-[#06C3DF]"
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
            className="w-36 border-2 border-[#080808] bg-[#F6F4EE] text-xs font-bold text-[#080808] py-1.5 px-2.5 placeholder:text-[#080808]/45 focus:ring-0 focus:border-[#06C3DF]"
          />

          <button
            onClick={onApply}
            className="px-4 py-1.5 bg-[#080808] text-[#06C3DF] border-2 border-[#080808] text-xs font-extrabold uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
          >
            Match {matchCount > 0 ? `(${matchCount})` : ''}
          </button>
        </div>
      </div>
    </section>
  );
};
