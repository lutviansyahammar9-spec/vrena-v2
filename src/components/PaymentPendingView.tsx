import React from 'react';
import { OrderRecord } from '../types';
import { formatRupiah, formatAccountDisplay } from '../data/products';
import { Loader2, Clock, Home, History } from 'lucide-react';

interface PaymentPendingViewProps {
  order: OrderRecord;
  onBackToHome: () => void;
  onOpenHistory: () => void;
}

export const PaymentPendingView: React.FC<PaymentPendingViewProps> = ({
  order,
  onBackToHome,
  onOpenHistory,
}) => {
  return (
    <div className="py-8 sm:py-12 max-w-2xl mx-auto px-4 sm:px-6">
      <div className="rounded-2xl border border-amber-500/30 bg-white dark:bg-[#111115] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-zinc-200 dark:border-white/10">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Pending · {order.status}</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight">
              Menunggu Pembayaran Diterima
            </h1>
          </div>
        </div>

        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-500/25 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
          Pesanan kamu sudah tercatat dan sedang dalam status <strong>pending</strong>. Sistem akan terus menunggu hingga pembayaran diterima dan diverifikasi. Simpan nomor pesanan di bawah sebagai referensi transaksi.
        </div>

        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs sm:text-sm px-4">
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Status Transaksi</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{order.status}</span>
            </span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Nomor Pesanan</span>
            <span className="font-mono font-bold text-zinc-950 dark:text-white">{order.orderId}</span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Game</span>
            <span className="font-semibold text-zinc-950 dark:text-white">{order.gameName}</span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Produk</span>
            <span className="font-semibold text-zinc-950 dark:text-white">{order.productName}</span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Akun Tujuan</span>
            <span className="font-mono font-semibold text-zinc-950 dark:text-white text-right break-all">
              {formatAccountDisplay(order.accountData)}
            </span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Metode Pembayaran</span>
            <span className="font-semibold text-zinc-950 dark:text-white">{order.paymentMethodName}</span>
          </div>
          <div className="py-3 flex justify-between gap-2">
            <span className="text-zinc-500 dark:text-zinc-400">Waktu</span>
            <span className="text-zinc-700 dark:text-zinc-300">{order.createdAt}</span>
          </div>
          <div className="py-3 flex justify-between items-baseline">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total Pembayaran</span>
            <span className="font-mono tabular-nums font-bold text-lg text-amber-700 dark:text-amber-400">
              {formatRupiah(order.price)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <History className="w-4 h-4" />
            <span>Cek Riwayat Pesanan</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
};
