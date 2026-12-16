import React from 'react';
import { ProductItem } from '../types';
import { STORE_ASSETS, ROBLOX_PRODUCTS, formatRupiah, getDiscountPercentage } from '../data/products';
import { Promo1111Banner } from './Promo1111Banner';
import { Check, ShieldCheck } from 'lucide-react';

interface RobloxViewProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem) => void;
  onBackToHome: () => void;
}

export const RobloxView: React.FC<RobloxViewProps> = ({
  selectedProduct,
  onSelectProduct,
}) => {
  return (
    <div className="pb-32 pt-5 max-w-6xl mx-auto px-4 sm:px-6">
      <Promo1111Banner
        gameName="Roblox"
        accentClass="bg-sky-600 text-white border-sky-700"
      />

      {/* Split Panoramic Banner Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8 items-stretch">
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-sky-900/15 dark:border-sky-500/20 bg-zinc-950 min-h-[210px]">
          <img
            src={STORE_ASSETS.robloxBanner}
            alt="Roblox Top Up Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <p className="text-xs text-sky-300 font-medium mb-1">
              Roblox Corporation · Pengiriman Instan
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
              Roblox Robux Store
            </h1>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-sky-900/15 dark:border-sky-500/20 bg-white dark:bg-[#11131A] p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-sky-600/10 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
              Cukup Username Roblox
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
              Kami tidak pernah meminta kata sandi akun Roblox kamu. Cukup masukkan username aktif pada langkah berikutnya.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-sky-900/10 dark:border-white/10 text-xs text-sky-700 dark:text-sky-400 font-medium">
            Garansi 100% Aman &amp; Legal
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-zinc-950 dark:text-white">
          01. Pilih Paket Robux
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {ROBLOX_PRODUCTS.length} pilihan nominal
        </span>
      </div>

      {/* Oversized Typographic 4-Column Showcase Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROBLOX_PRODUCTS.map((product) => {
          const isSelected = selectedProduct?.id === product.id;
          const discount = getDiscountPercentage(product.price, product.originalPrice);
          const numericAmount = product.name.replace(/\D/g, '');

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className={`group rounded-2xl p-5 border text-left transition-all flex flex-col justify-between gap-6 cursor-pointer ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 shadow-lg'
                  : 'bg-white dark:bg-[#11131A] border-sky-900/15 dark:border-white/10 hover:border-sky-500'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`w-12 h-12 rounded-xl p-1.5 flex items-center justify-center ${isSelected ? 'bg-white/15' : 'bg-sky-50 dark:bg-sky-950/60'}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded"
                  />
                </div>

                {isSelected ? (
                  <span className="w-6 h-6 rounded-full bg-white text-sky-600 flex items-center justify-center">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                ) : discount ? (
                  <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                    -{discount}%
                  </span>
                ) : null}
              </div>

              <div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                  {numericAmount}
                </div>
                <p className={`text-xs font-semibold mt-0.5 ${isSelected ? 'text-sky-100' : 'text-zinc-600 dark:text-zinc-400'}`}>
                  Robux Instan
                </p>

                <div className={`mt-4 pt-3 border-t flex items-baseline justify-between font-mono ${isSelected ? 'border-white/20' : 'border-sky-900/10 dark:border-white/10'}`}>
                  <span className={`text-base font-bold ${isSelected ? 'text-white' : 'text-sky-600 dark:text-sky-400'}`}>
                    {formatRupiah(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className={`text-xs line-through ${isSelected ? 'text-sky-200' : 'text-zinc-400'}`}>
                      {formatRupiah(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
