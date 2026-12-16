import React from 'react';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

interface PaymentExpiredModalProps {
  onRetry: () => void;
  onBackToHome: () => void;
}

export const PaymentExpiredModal: React.FC<PaymentExpiredModalProps> = ({
  onRetry,
  onBackToHome,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-rose-500/30 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-center shadow-2xl">
        <div className="w-14 h-14 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-7 h-7" />
        </div>

        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-zinc-950 dark:text-white">
          Waktu Pembayaran Habis
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Batas waktu 10 menit untuk pembayaran QRIS telah berakhir. Silakan buat pesanan baru untuk mendapatkan kode QRIS terbaru.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Buat Pesanan Baru</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
};
