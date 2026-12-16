import React from 'react';
import { ProductItem } from '../types';
import {
  STORE_ASSETS,
  POKEMON_UNITE_PRODUCTS,
  formatRupiah,
  getDiscountPercentage,
} from '../data/products';
import { Promo1111Banner } from './Promo1111Banner';
import { Check } from 'lucide-react';

interface PokemonUniteViewProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem) => void;
  onBackToHome: () => void;
}

export const PokemonUniteView: React.FC<PokemonUniteViewProps> = ({
  selectedProduct,
  onSelectProduct,
}) => {
  return (
    <div className="pb-32 pt-5 max-w-5xl mx-auto px-4 sm:px-6">
      <Promo1111Banner
        gameName="Pokemon Unite"
        accentClass="bg-orange-600 text-white border-orange-700"
      />

      {/* Centered Editorial Banner */}
      <div className="rounded-2xl overflow-hidden border border-orange-900/15 dark:border-orange-500/20 bg-white dark:bg-[#151116] mb-8">
        <div className="relative aspect-[1942/809] w-full overflow-hidden bg-zinc-950">
          <img
            src={STORE_ASSETS.pokemonuniteBanner}
            alt="Pokemon Unite Banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        <div className="p-6 text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">
            The Pokemon Company · Server Indonesia (ID)
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight mt-1">
            Pokemon Unite Aeos Gems
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
            Top up AeosGems resmi cukup menggunakan 7 digit Trainer ID kamu tanpa perlu login akun.
          </p>
        </div>
      </div>

      {/* 2x2 Spacious Feature Cards */}
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
          01. Pilih Paket AeosGems (ID)
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Hemat hingga 47%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {POKEMON_UNITE_PRODUCTS.map((product) => {
          const isSelected = selectedProduct?.id === product.id;
          const discount = getDiscountPercentage(product.price, product.originalPrice);

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className={`rounded-2xl p-6 border text-left transition-all flex items-center gap-5 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-br from-orange-600 to-purple-700 text-white border-transparent shadow-lg'
                  : 'bg-white dark:bg-[#151116] border-orange-900/15 dark:border-white/10 hover:border-orange-500'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl p-2 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-orange-50 dark:bg-purple-950/60'}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-medium ${isSelected ? 'text-orange-100' : 'text-purple-700 dark:text-purple-300'}`}>
                    {product.badge || 'AeosGems Resmi'}
                  </span>
                  {isSelected ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : discount ? (
                    <span className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                      -{discount}%
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5 truncate">
                  {product.name}
                </h3>

                <div className="flex items-baseline gap-2.5 font-mono mt-2">
                  <span className={`text-base sm:text-lg font-bold ${isSelected ? 'text-white' : 'text-orange-600 dark:text-orange-400'}`}>
                    {formatRupiah(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className={`text-xs line-through ${isSelected ? 'text-orange-200' : 'text-zinc-400'}`}>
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
