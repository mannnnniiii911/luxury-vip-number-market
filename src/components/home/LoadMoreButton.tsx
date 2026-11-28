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
    <div id="load-more-btn" className="px-4 lg:px-8 py-6 flex justify-center">
      <button
        type="button"
        onClick={onLoadMore}
        className="px-8 py-3 bg-white border border-[#080808] text-[#080808] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#080808] hover:text-[#06C3DF] transition-colors shadow-editorial-sm"
      >
        Load More Numbers <span className="font-mono ml-1.5 text-[#FF4B0A]">({loaded} / {total})</span>
      </button>
    </div>
  );
};
