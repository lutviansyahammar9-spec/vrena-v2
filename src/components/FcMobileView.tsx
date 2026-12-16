import React from 'react';
import { ProductItem } from '../types';
import {
  STORE_ASSETS,
  FC_MOBILE_SILVER_PRODUCTS,
  FC_MOBILE_POINT_PRODUCTS,
  formatRupiah,
  getDiscountPercentage,
} from '../data/products';
import { Promo1111Banner } from './Promo1111Banner';
import { Check } from 'lucide-react';

interface FcMobileViewProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem) => void;
  onBackToHome: () => void;
}

export const FcMobileView: React.FC<FcMobileViewProps> = ({
  selectedProduct,
  onSelectProduct,
}) => {
  return (
    <div className="pb-32 pt-5 max-w-6xl mx-auto px-4 sm:px-6">
      <Promo1111Banner
        gameName="EA SPORTS FC Mobile"
        accentClass="bg-emerald-700 text-white border-emerald-800"
      />

      {/* Stadium Turf Header Card */}
      <div className="rounded-2xl overflow-hidden border border-emerald-900/15 dark:border-emerald-500/20 bg-emerald-950 text-white mb-8">
        <div className="relative aspect-[1942/809] w-full overflow-hidden">
          <img
            src={STORE_ASSETS.fcmobileBanner}
            alt="EA SPORTS FC Mobile Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
        </div>

        <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 -mt-8 relative z-10">
          <div>
            <p className="text-xs text-emerald-300 font-medium">
              Electronic Arts Resmi · Pengiriman Langsung
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-1">
              EA SPORTS FC Mobile Store
            </h1>
          </div>

          <div className="flex items-center gap-6 text-xs border-t md:border-t-0 pt-3 md:pt-0 border-emerald-800/80 font-mono">
            <div>
              <span className="text-emerald-300/80 block">Diskon Maks</span>
              <strong className="text-sm text-white">83% OFF</strong>
            </div>
            <div>
              <span className="text-emerald-300/80 block">Format Akun</span>
              <strong className="text-sm text-white">18-Digit UID</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Matchday Layout: Silver Left (4 cols) + FC Points Right (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Silver Spotlight */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
            01. Paket Silver
          </h2>

          {FC_MOBILE_SILVER_PRODUCTS.map((product) => {
            const isSelected = selectedProduct?.id === product.id;
            const discount = getDiscountPercentage(product.price, product.originalPrice);

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className={`w-full rounded-2xl p-6 border text-left transition-all flex flex-col justify-between gap-6 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg'
                    : 'bg-white dark:bg-[#0F1512] border-emerald-900/15 dark:border-white/10 hover:border-emerald-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-xl p-2 flex items-center justify-center ${isSelected ? 'bg-white/15' : 'bg-emerald-50 dark:bg-emerald-950/60'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  {isSelected ? (
                    <Check className="w-5 h-5" />
                  ) : discount ? (
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      -{discount}%
                    </span>
                  ) : null}
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl">{product.name}</h3>
                  <p className={`text-xs mt-1 ${isSelected ? 'text-emerald-100' : 'text-zinc-600 dark:text-zinc-400'}`}>
                    Stok promo terbatas untuk periode 12.12
                  </p>
                  <div className="flex items-baseline gap-2 font-mono mt-4">
                    <span className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-emerald-700 dark:text-emerald-400'}`}>
                      {formatRupiah(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className={`text-xs line-through ${isSelected ? 'text-emerald-200' : 'text-zinc-400'}`}>
                        {formatRupiah(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: FC Points Ladder Grid */}
        <div className="lg:col-span-8 space-y-3">
          <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white">
            02. FC Points
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FC_MOBILE_POINT_PRODUCTS.map((product) => {
              const isSelected = selectedProduct?.id === product.id;
              const discount = getDiscountPercentage(product.price, product.originalPrice);

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className={`rounded-xl p-4 border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                      : 'bg-white dark:bg-[#0F1512] border-emerald-900/15 dark:border-white/10 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-11 h-11 rounded-lg p-1.5 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-emerald-50 dark:bg-emerald-950/60'}`}>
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
                        <span className={`font-mono text-xs ${isSelected ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'}`}>
                          Diskon {discount}%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 font-mono">
                    <div className="text-right">
                      <div className={`text-sm sm:text-base font-bold ${isSelected ? 'text-white' : 'text-emerald-700 dark:text-emerald-400'}`}>
                        {formatRupiah(product.price)}
                      </div>
                      {product.originalPrice && (
                        <div className={`text-[11px] line-through ${isSelected ? 'text-emerald-200' : 'text-zinc-400'}`}>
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
    </div>
  );
};
