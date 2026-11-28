'use client';

import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="animate-modal-enter fixed top-4 left-1/2 -translate-x-1/2 z-[110] bg-[#080808] text-white px-4 py-2.5 border border-[#06C3DF] shadow-editorial text-xs font-semibold flex items-center gap-2"
    >
      <span className="w-2 h-2 rounded-full bg-[#06C3DF] flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};
