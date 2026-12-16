import React, { useState } from 'react';
import { ProductItem } from '../types';
import {
  STORE_ASSETS,
  FREE_FIRE_SPECIAL_PRODUCTS,
  FREE_FIRE_DIAMOND_PRODUCTS,
  FREE_FIRE_GIFT_PRODUCTS,
  formatRupiah,
  getDiscountPercentage,
} from '../data/products';
import { Promo1111Banner } from './Promo1111Banner';
import { Check, Flame } from 'lucide-react';

interface FreeFireViewProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem) => void;
  onBackToHome: () => void;
  promoStock: number;
}

export const FreeFireView: React.FC<FreeFireViewProps> = ({
  selectedProduct,
  onSelectProduct,
  promoStock,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'diamond' | 'special' | 'gift'>('all');
  const promoItem = FREE_FIRE_DIAMOND_PRODUCTS.find((p) => p.isPromo);

  return (
    <div className="pb-32 pt-5 max-w-6xl mx-auto px-4 sm:px-6">
      <Promo1111Banner
        gameName="Free Fire"
        accentClass="bg-[#DC2626] text-white border-red-700"
      />

      {/* Asymmetric 2-Column Storefront Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Sticky Column: Game Poster + Promo Spotlight */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-red-900/15 dark:border-red-500/20 bg-white dark:bg-[#141112]">
            <div className="relative aspect-[1942/809] w-full overflow-hidden bg-zinc-950">
              <img
                src={STORE_ASSETS.freefireBanner}
                alt="Free Fire Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            </div>

            <div className="p-5">
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                Garena Resmi · Proses 1–3 Menit
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight mt-1">
                Free Fire Top Up
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
                Pilih Diamond, Membership Mingguan/Bulanan, atau Jasa Gift item in-game dengan harga promo 12.12.
              </p>
            </div>
          </div>

          {/* 1000 Diamond 12.12 Spotlight Card */}
          {promoItem && (() => {
            const isSelected = selectedProduct?.id === promoItem.id;
            const promoDiscount = getDiscountPercentage(promoItem.price, promoItem.originalPrice);

            return (
              <button
                type="button"
                onClick={() => onSelectProduct(promoItem)}
                className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-red-600 text-white border-red-600 shadow-lg'
                    : 'bg-white dark:bg-[#141112] border-red-600/40 dark:border-red-500/40 hover:border-red-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${isSelected ? 'text-red-100' : 'text-red-600 dark:text-red-400'}`}>
                    <Flame className="w-3.5 h-3.5" />
                    <span>Penawaran Khusus 12.12 (-{promoDiscount}%)</span>
                  </span>
                  <span className={`font-mono text-xs font-bold ${isSelected ? 'text-white' : 'text-zinc-950 dark:text-white'}`}>
                    Stok {promoStock}/20
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className={`w-12 h-12 rounded-xl p-1.5 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-red-50 dark:bg-red-950/50'}`}>
                    <img
                      src={promoItem.image}
                      alt={promoItem.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-base sm:text-lg">
                      {promoItem.name}
                    </div>
                    <div className="flex items-baseline gap-2 font-mono mt-0.5">
                      <span className={`text-base font-bold ${isSelected ? 'text-white' : 'text-red-600 dark:text-red-400'}`}>
                        {formatRupiah(promoItem.price)}
                      </span>
                      {promoItem.originalPrice && (
                        <span className={`text-xs line-through ${isSelected ? 'text-red-200' : 'text-zinc-400'}`}>
                          {formatRupiah(promoItem.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className={`w-full h-1.5 rounded-full overflow-hidden mt-4 ${isSelected ? 'bg-white/25' : 'bg-red-100 dark:bg-red-950'}`}>
                  <div
                    className={`h-full rounded-full transition-all ${isSelected ? 'bg-white' : 'bg-red-600'}`}
                    style={{ width: `${Math.min(100, (promoStock / 20) * 100)}%` }}
                  />
                </div>
              </button>
            );
          })()}
        </div>

        {/* Right Column: Segmented Filter & Structured Product Catalog */}
        <div className="lg:col-span-7 space-y-7">
          {/* Category Filter Bar */}
          <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-red-900/10 dark:border-white/10">
            <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
              01. Pilih Nominal &amp; Item
            </h2>

            <div className="inline-flex items-center p-1 rounded-xl bg-red-100/70 dark:bg-[#141112] border border-red-900/10 dark:border-white/10">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'diamond', label: 'Diamond' },
                { id: 'special', label: 'Member' },
                { id: 'gift', label: 'Jasa Gift' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Section A: Special Item / Membership */}
          {(activeTab === 'all' || activeTab === 'special') && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">
                Membership &amp; Special Pass
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FREE_FIRE_SPECIAL_PRODUCTS.map((product) => {
                  const isSelected = selectedProduct?.id === product.id;
                  const discount = getDiscountPercentage(product.price, product.originalPrice);

                  if (product.isSoldOut) {
                    return (
                      <div
                        key={product.id}
                        className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/40 opacity-55 cursor-not-allowed flex items-center gap-3"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-contain grayscale shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-zinc-500 truncate">{product.name}</p>
                          <p className="text-[11px] font-mono text-zinc-400 mt-0.5">Stok Habis</p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`relative p-4 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-red-600 text-white border-red-600 shadow-md'
                          : 'bg-white dark:bg-[#141112] border-red-900/15 dark:border-white/10 hover:border-red-500'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold truncate">{product.name}</p>
                        <div className="flex items-baseline gap-1.5 font-mono mt-0.5">
                          <span className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-white' : 'text-red-600 dark:text-red-400'}`}>
                            {formatRupiah(product.price)}
                          </span>
                          {discount && (
                            <span className={`text-[10px] ${isSelected ? 'text-red-100' : 'text-zinc-500 dark:text-zinc-400'}`}>
                              -{discount}%
                            </span>
                          )}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section B: Regular Diamonds */}
          {(activeTab === 'all' || activeTab === 'diamond') && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">
                Diamond Free Fire
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FREE_FIRE_DIAMOND_PRODUCTS.filter((p) => !p.isPromo).map((product) => {
                  const isSelected = selectedProduct?.id === product.id;
                  const discount = getDiscountPercentage(product.price, product.originalPrice);

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`relative p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-red-600 text-white border-red-600 shadow-md'
                          : 'bg-white dark:bg-[#141112] border-red-900/15 dark:border-white/10 hover:border-red-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 object-contain"
                        />
                        {isSelected ? (
                          <Check className="w-4 h-4" />
                        ) : discount ? (
                          <span className="font-mono text-[11px] font-semibold text-red-600 dark:text-red-400">
                            -{discount}%
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <p className="text-sm font-bold truncate">{product.name}</p>
                        <div className="flex items-baseline gap-2 font-mono mt-1">
                          <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-red-600 dark:text-red-400'}`}>
                            {formatRupiah(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className={`text-[11px] line-through ${isSelected ? 'text-red-200' : 'text-zinc-400'}`}>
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
          )}

          {/* Section C: Jasa Gift In Game */}
          {(activeTab === 'all' || activeTab === 'gift') && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                  Jasa Gift In Game
                </h3>
                <span className="text-xs font-medium text-orange-600 dark:text-orange-400">
                  Diskon 90%
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FREE_FIRE_GIFT_PRODUCTS.map((product) => {
                  const isSelected = selectedProduct?.id === product.id;
                  const isOrange = product.isOrangeBundle;
                  const discount = getDiscountPercentage(product.price, product.originalPrice);

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'bg-orange-600 text-white border-orange-600 shadow-md'
                          : isOrange
                          ? 'bg-orange-50/80 dark:bg-orange-950/30 border-orange-400/60 dark:border-orange-500/40 hover:border-orange-500'
                          : 'bg-white dark:bg-[#141112] border-red-900/15 dark:border-white/10 hover:border-orange-500'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg p-1 flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/15' : 'bg-white dark:bg-zinc-900'}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[11px]">
                          {isOrange && (
                            <span className={`font-semibold ${isSelected ? 'text-orange-100' : 'text-orange-600 dark:text-orange-400'}`}>
                              Paling Banyak Dibeli ·
                            </span>
                          )}
                          <span className={`font-mono ${isSelected ? 'text-orange-100' : 'text-zinc-500 dark:text-zinc-400'}`}>
                            -{discount || 90}%
                          </span>
                        </div>
                        <p className="text-sm font-bold truncate mt-0.5">{product.name}</p>
                        <div className="flex items-baseline gap-2 font-mono mt-0.5">
                          <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-orange-600 dark:text-orange-400'}`}>
                            {formatRupiah(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className={`text-[11px] line-through ${isSelected ? 'text-orange-200' : 'text-zinc-400'}`}>
                              {formatRupiah(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
