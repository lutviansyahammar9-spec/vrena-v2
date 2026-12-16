import React from 'react';
import { createPortal } from 'react-dom';
import { ProductItem } from '../types';
import { formatRupiah } from '../data/products';
import { ArrowRight, X } from 'lucide-react';

interface StickySummaryBarProps {
  selectedProduct: ProductItem | null;
  onContinue: () => void;
  onClear?: () => void;
  accentButtonClass?: string;
}

export const StickySummaryBar: React.FC<StickySummaryBarProps> = ({
  selectedProduct,
  onContinue,
  onClear,
  accentButtonClass = 'bg-rose-600 hover:bg-rose-500 text-white',
}) => {
  if (!selectedProduct || typeof document === 'undefined') {
    return null;
  }

  const content = (
    <aside
      aria-label="Ringkasan Pilihan Produk"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-24px)] max-w-2xl pointer-events-none"
    >
      <div className="pointer-events-auto rounded-2xl bg-[#141418] dark:bg-[#141418] text-white border border-white/15 shadow-2xl px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-lg bg-white/10 p-1 flex items-center justify-center shrink-0">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm font-bold truncate text-white">
              {selectedProduct.name}
            </p>
            <div className="flex items-baseline gap-2 font-mono text-xs sm:text-sm">
              <span className="font-bold text-rose-400 whitespace-nowrap">
                {formatRupiah(selectedProduct.price)}
              </span>
              {selectedProduct.originalPrice && (
                <span className="text-[11px] text-zinc-400 line-through whitespace-nowrap">
                  {formatRupiah(selectedProduct.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="w-9 h-9 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Batalkan pilihan"
              aria-label="Batalkan pilihan produk"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onContinue}
            className={`px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 ${accentButtonClass}`}
          >
            <span>Lanjut Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );

  return createPortal(content, document.body);
};
