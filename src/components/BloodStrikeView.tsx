import React from 'react';
import {
  STORE_ASSETS,
  BLOOD_STRIKE_PRODUCTS,
  formatRupiah,
} from '../data/products';
import { AlertCircle, Lock } from 'lucide-react';

interface BloodStrikeViewProps {
  onBackToHome: () => void;
}

export const BloodStrikeView: React.FC<BloodStrikeViewProps> = () => {
  return (
    <div className="pb-28 pt-5 max-w-4xl mx-auto px-4 sm:px-6">
      {/* Monochromatic Crimson Tactical Header */}
      <div className="rounded-2xl overflow-hidden border border-red-900/20 dark:border-red-500/20 bg-zinc-950 text-white mb-6">
        <div className="relative aspect-[1942/809] w-full overflow-hidden">
          <img
            src={STORE_ASSETS.bloodstrikeBanner}
            alt="Blood Strike Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-xs text-red-400 font-semibold mb-1">
              NetEase Games · Segera Hadir
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
              Blood Strike Gold
            </h1>
          </div>
        </div>
      </div>

      {/* Prominent "Belum Tersedia" Warning Box */}
      <div className="mb-8 p-5 rounded-2xl bg-red-50 dark:bg-red-950/35 border border-red-500/35 text-red-950 dark:text-red-100 flex items-start gap-3.5">
        <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="font-display font-bold text-base">
            Top Up Belum Tersedia
          </h2>
          <p className="text-xs sm:text-sm text-red-900/80 dark:text-red-200/80 mt-1 leading-relaxed">
            Layanan top up untuk Blood Strike saat ini belum tersedia. Seluruh pricelist di bawah ini merupakan pratinjau katalog sistem dan belum dapat dipesan atau dipilih. Nantikan kehadirannya segera di Vrena Store.
          </p>
        </div>
      </div>

      {/* Structured Pricelist Table (Read-Only / Locked) */}
      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111114] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-zinc-950 dark:text-white">
            Pratinjau Daftar Harga Gold
          </h3>
          <span className="text-xs text-red-600 dark:text-red-400 font-medium">
            Status Terkunci
          </span>
        </div>

        <div className="divide-y divide-zinc-900/10 dark:divide-white/10">
          {BLOOD_STRIKE_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="px-5 py-4 flex items-center justify-between gap-4 opacity-60 cursor-not-allowed select-none"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 object-contain grayscale"
                />
                <span className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">
                  {product.name}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-sm font-semibold text-zinc-500">
                  {formatRupiah(product.price)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                  <Lock className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Belum Tersedia</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
