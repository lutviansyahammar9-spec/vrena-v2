import React from 'react';
import { STORE_ASSETS } from '../data/products';
import { ArrowDownRight } from 'lucide-react';

interface HomeHeroProps {
  onJumpToCatalog?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onJumpToCatalog }) => {
  return (
    <section className="pt-8 sm:pt-10 pb-6 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Modern Obsidian & Crimson Red Hero Card */}
        <div className="lg:col-span-7 relative overflow-hidden flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] p-6 sm:p-9">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-wide text-rose-600 dark:text-rose-500 mb-3">
              Promo 12.12 Mega Sale · 1 – 31 Desember
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] tracking-tight text-zinc-950 dark:text-white text-balance">
              Top Up Game Resmi, <span className="text-rose-600 dark:text-rose-500">Instan</span> &amp; Tanpa Ribet.
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Isi Diamond Free Fire, Robux Roblox, Weekly Pass Mobile Legends, FC Points, hingga Aeos Gems dengan potongan harga hingga 90% dan verifikasi otomatis 1–3 menit.
            </p>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              <span>Tanpa Password</span>
              <span aria-hidden="true">·</span>
              <span>QRIS, DANA &amp; GoPay</span>
              <span aria-hidden="true">·</span>
              <span>Garansi 100% Legal</span>
            </div>

            {onJumpToCatalog && (
              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Pilih Game</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Storefront Visual Frame */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-950 min-h-[220px]">
          <img
            src={STORE_ASSETS.storeBanner}
            alt="Vrena Store Official Top Up Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
            <p className="text-xs text-rose-400 font-semibold mb-1">
              Penawaran Pengguna Baru
            </p>
            <p className="font-display font-bold text-lg sm:text-xl leading-snug">
              Diskon 12.12 hingga 90% untuk semua judul pilihan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
