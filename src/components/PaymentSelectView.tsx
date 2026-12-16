import React from 'react';
import { ProductItem, OrderAccountData, PaymentMethodId } from '../types';
import { PAYMENT_METHODS, formatRupiah, getGameName, formatAccountDisplay } from '../data/products';
import { ArrowRight, Check } from 'lucide-react';

interface PaymentSelectViewProps {
  product: ProductItem;
  accountData: OrderAccountData;
  selectedPayment: PaymentMethodId | null;
  onSelectPayment: (method: PaymentMethodId) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const PaymentSelectView: React.FC<PaymentSelectViewProps> = ({
  product,
  accountData,
  selectedPayment,
  onSelectPayment,
  onContinue,
}) => {
  return (
    <div className="py-6 sm:py-8 max-w-5xl mx-auto px-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-end gap-4 pb-4 mb-6 border-b border-rose-900/10 dark:border-white/10">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>01. Produk</span>
          <span aria-hidden="true">/</span>
          <span>02. Data Akun</span>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-rose-700 dark:text-rose-400">03. Pembayaran</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <aside className="lg:col-span-5 rounded-2xl border border-rose-900/15 dark:border-rose-500/20 bg-white dark:bg-[#111115] p-6 space-y-4">
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
            Rincian Pesanan
          </p>
          <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
            Invoice Sementara
          </h2>

          <div className="divide-y divide-zinc-900/10 dark:divide-white/10 text-sm">
            <div className="py-3 flex justify-between gap-3">
              <span className="text-zinc-500 dark:text-zinc-400">Game</span>
              <span className="font-semibold text-zinc-950 dark:text-white text-right">
                {getGameName(product.gameId)}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <span className="text-zinc-500 dark:text-zinc-400">Produk</span>
              <span className="font-semibold text-zinc-950 dark:text-white text-right">
                {product.name}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <span className="text-zinc-500 dark:text-zinc-400">Akun Tujuan</span>
              <span className="font-mono font-semibold text-rose-700 dark:text-rose-400 text-right break-all">
                {formatAccountDisplay(accountData)}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900/15 dark:border-white/15 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              Total Bayar
            </span>
            <div className="text-right font-mono tabular-nums">
              {product.originalPrice && (
                <span className="text-xs text-zinc-400 line-through block">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
              <span className="text-2xl font-bold text-rose-700 dark:text-rose-400">
                {formatRupiah(product.price)}
              </span>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-7 rounded-2xl border border-rose-900/15 dark:border-rose-500/20 bg-white dark:bg-[#111115] p-6 sm:p-8">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight mb-1">
            Pilih Metode Pembayaran
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mb-6">
            Semua pembayaran pakai scan QR sesuai nominal item dan bebas biaya admin tambahan.
          </p>

          <div className="space-y-3 mb-6">
            {PAYMENT_METHODS.map((method) => {
              const isSelected = selectedPayment === method.id;

              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onSelectPayment(method.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-rose-700 text-white border-rose-700 shadow-md'
                      : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800 hover:border-rose-500'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0 border border-zinc-200">
                      <img
                        src={method.image}
                        alt={method.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-base">
                          {method.name}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            isSelected ? 'text-rose-100' : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {method.id === 'qris' ? '· Semua E-Wallet & Bank' : '· Scan QR'}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-0.5 line-clamp-2 ${
                          isSelected ? 'text-rose-100' : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {method.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                      isSelected
                        ? 'bg-white text-rose-700 border-white'
                        : 'border-zinc-300 dark:border-zinc-700 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onContinue}
            disabled={!selectedPayment}
            className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
              selectedPayment
                ? 'bg-rose-600 hover:bg-rose-500 text-white cursor-pointer'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
            }`}
          >
            <span>Lanjutkan ke Pembayaran</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
