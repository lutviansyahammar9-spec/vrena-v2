import React from 'react';
import { Clock, ShieldCheck } from 'lucide-react';

interface Promo1111BannerProps {
  gameName?: string;
  className?: string;
  accentClass?: string;
}

export const Promo1111Banner: React.FC<Promo1111BannerProps> = ({
  gameName,
  className = '',
  accentClass = 'bg-zinc-950 text-white dark:bg-zinc-900 dark:text-zinc-100 border-zinc-900/10 dark:border-white/10',
}) => {
  return (
    <div
      className={`rounded-xl border px-4 py-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${accentClass} ${className}`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
        <span className="font-display font-bold tracking-tight">
          Promo 12.12 Mega Sale
        </span>
        <span aria-hidden="true" className="opacity-40">·</span>
        <span className="opacity-90">
          Diskon hingga 90% {gameName ? `untuk ${gameName}` : 'semua game'}
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs opacity-80 shrink-0">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5" />
          <span>1 – 31 Desember</span>
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Legal</span>
        </span>
      </div>
    </div>
  );
};
