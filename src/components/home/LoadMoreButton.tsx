'use client';

import React from 'react';

interface LoadMoreButtonProps {
  loaded: number;
  total: number;
  onLoadMore: () => void;
}

export const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
  loaded,
  total,
  onLoadMore,
}) => {
  if (loaded >= total) return null;

  return (
    <div id="load-more-btn" className="px-4 lg:px-8 py-4 flex justify-center">
      <button
        onClick={onLoadMore}
        className="px-8 py-3 bg-[#06C3DF] border-2 border-[#080808] text-[#080808] font-display text-lg uppercase tracking-wider shadow-[4px_4px_0px_#080808] hover:bg-[#FF4B0A] hover:text-white transition-colors"
      >
        LOAD MORE NUMBERS ({loaded} / {total})
      </button>
    </div>
  );
};
