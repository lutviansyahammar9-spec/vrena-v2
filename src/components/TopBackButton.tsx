import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TopBackButtonProps {
  onBack: () => void;
  gameName: string;
  badgeText?: string;
}

export const TopBackButton: React.FC<TopBackButtonProps> = ({
  onBack,
  gameName,
  badgeText = 'Proses 1-3 Menit',
}) => {
  return (
    <div className="mb-6 pb-3 border-b border-zinc-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer py-1.5"
        aria-label="Kembali ke Pilihan Game"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Semua Game</span>
      </button>

      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span>Vrena Store</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">{gameName}</span>
        <span aria-hidden="true">·</span>
        <span className="hidden sm:inline">{badgeText}</span>
      </div>
    </div>
  );
};
