import React from 'react';
import { OrderRecord } from '../types';
import { formatRupiah, formatAccountDisplay } from '../data/products';
import { History, X, Trash2 } from 'lucide-react';

interface OrderHistoryModalProps {
  orders: OrderRecord[];
  onClose: () => void;
  onClearHistory: () => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  orders,
  onClose,
  onClearHistory,
}) => {
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-zinc-900/15 dark:border-white/15 bg-white dark:bg-zinc-950 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-zinc-950 dark:text-white">
              Riwayat Pesanan
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Daftar transaksi yang tersimpan di peramban ini
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mx-auto mb-3 text-zinc-400">
                <History className="w-7 h-7" />
              </div>
              <h4 className="font-display font-bold text-base text-zinc-950 dark:text-white">
                Belum Ada Riwayat Pesanan
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Pesanan yang kamu selesaikan akan otomatis tersimpan di sini.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderId}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-zinc-950 dark:text-white">
                      {order.orderId}
                    </span>
                    <span aria-hidden="true" className="text-zinc-400">·</span>
                    <span className="text-zinc-500 dark:text-zinc-400">{order.createdAt}</span>
                  </div>

                  <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-zinc-500 dark:text-zinc-400 block">Game &amp; Produk</span>
                    <strong className="text-zinc-950 dark:text-white text-sm">
                      {order.gameName} — {order.productName}
                    </strong>
                  </div>

                  <div>
                    <span className="text-zinc-500 dark:text-zinc-400 block">Akun Tujuan</span>
                    <strong className="font-mono text-zinc-950 dark:text-white text-sm">
                      {formatAccountDisplay(order.accountData)}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Metode: <strong className="text-zinc-950 dark:text-white">{order.paymentMethodName}</strong>
                  </span>

                  <span className="font-mono tabular-nums text-sm font-bold text-amber-700 dark:text-amber-400">
                    {formatRupiah(order.price)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {orders.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            {confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                  Hapus semua riwayat?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmDelete(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Semua</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
