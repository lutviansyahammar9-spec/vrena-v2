import React from 'react';
import { ProductItem } from '../types';
import {
  STORE_ASSETS,
  MOBILE_LEGEND_DIAMOND_PRODUCTS,
  MOBILE_LEGEND_PASS_PRODUCTS,
  formatRupiah,
  getDiscountPercentage,
} from '../data/products';
import { Promo1111Banner } from './Promo1111Banner';
import { Check } from 'lucide-react';

interface MobileLegendViewProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem) => void;
  onBackToHome: () => void;
}

export const MobileLegendView: React.FC<MobileLegendViewProps> = ({
  selectedProduct,
  onSelectProduct,
}) => {
  return (
    <div className="pb-32 pt-5 max-w-5xl mx-auto px-4 sm:px-6">
      <Promo1111Banner
        gameName="Mobile Legends"
        accentClass="bg-violet-700 text-white border-violet-800"
      />

      {/* Editorial Wide Header with Bottom Strip */}
      <div className="rounded-2xl overflow-hidden border border-violet-900/15 dark:border-violet-500/20 bg-white dark:bg-[#13101A] mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7 relative min-h-[190px] bg-zinc-950">
            <img
              src={STORE_ASSETS.mobilelegendBanner}
              alt="Mobile Legends Banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-5 p-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-violet-700 dark:text-amber-400">
              Moonton Resmi · Region Indonesia
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight mt-1">
              Mobile Legends Bang Bang
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
              Isi Diamond dan Weekly Diamond Pass dengan format User ID serta Zone ID. Pengiriman langsung masuk otomatis.
            </p>
          </div>
        </div>
      </div>

      {/* Highlight Strip: Weekly Pass */}
      <div className="mb-8">
        <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white mb-3">
          01. Weekly Diamond Pass
        </h2>
        <div className="space-y-3">
          {MOBILE_LEGEND_PASS_PRODUCTS.map((product) => {
            const isSelected = selectedProduct?.id === product.id;
            const discount = getDiscountPercentage(product.price, product.originalPrice);

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className={`w-full rounded-2xl p-5 border text-left transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-violet-700 text-white border-violet-700 shadow-lg'
                    : 'bg-white dark:bg-[#13101A] border-amber-500/50 dark:border-amber-500/40 hover:border-violet-600'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl p-1.5 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-violet-50 dark:bg-violet-950/60'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className={`text-xs font-semibold ${isSelected ? 'text-violet-100' : 'text-amber-600 dark:text-amber-400'}`}>
                      Langganan Hemat {discount ? `-${discount}%` : '50%'}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                      {product.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-left sm:text-right font-mono">
                    <div className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-violet-700 dark:text-amber-400'}`}>
                      {formatRupiah(product.price)}
                    </div>
                    {product.originalPrice && (
                      <div className={`text-xs line-through ${isSelected ? 'text-violet-200' : 'text-zinc-400'}`}>
                        {formatRupiah(product.originalPrice)}
                      </div>
                    )}
                  </div>

                  <span className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                    isSelected
                      ? 'bg-white text-violet-700 border-white'
                      : 'border-violet-300 dark:border-violet-700 text-transparent'
                  }`}>
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2: Horizontal Ledger Rows for MLBB Diamonds */}
      <div>
        <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white mb-3">
          02. Daftar Diamond MLBB
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MOBILE_LEGEND_DIAMOND_PRODUCTS.map((product) => {
            const isSelected = selectedProduct?.id === product.id;
            const discount = getDiscountPercentage(product.price, product.originalPrice);

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className={`rounded-xl p-4 border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-violet-700 text-white border-violet-700 shadow-md'
                    : 'bg-white dark:bg-[#13101A] border-violet-900/15 dark:border-white/10 hover:border-violet-500'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-lg p-1.5 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-violet-50 dark:bg-violet-950/50'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm sm:text-base truncate">{product.name}</p>
                    {discount && (
                      <span className={`text-xs font-mono ${isSelected ? 'text-violet-200' : 'text-amber-600 dark:text-amber-400'}`}>
                        Hemat {discount}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 font-mono">
                  <div className="text-right">
                    <div className={`text-sm sm:text-base font-bold ${isSelected ? 'text-white' : 'text-violet-700 dark:text-violet-300'}`}>
                      {formatRupiah(product.price)}
                    </div>
                    {product.originalPrice && (
                      <div className={`text-[11px] line-through ${isSelected ? 'text-violet-200' : 'text-zinc-400'}`}>
                        {formatRupiah(product.originalPrice)}
                      </div>
                    )}
                  </div>

                  {isSelected && <Check className="w-4 h-4 shrink-0" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
