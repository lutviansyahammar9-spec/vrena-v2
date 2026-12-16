import React, { useState, useEffect } from 'react';
import { ProductItem, OrderAccountData, PaymentMethodId } from '../types';
import {
  PAYMENT_METHODS,
  QRIS_NMID,
  getQrisImageByPrice,
  formatRupiah,
  getGameName,
  formatAccountDisplay,
} from '../data/products';
import {
  Clock,
  CheckCircle2,
  Download,
  QrCode,
  AlertTriangle,
} from 'lucide-react';

interface PaymentQrisViewProps {
  methodId: PaymentMethodId;
  product: ProductItem;
  accountData: OrderAccountData;
  onConfirmPayment: () => void;
  onExpired: () => void;
}

const METHOD_THEME: Record<
  PaymentMethodId,
  {
    surface: string;
    border: string;
    accentText: string;
    button: string;
    hintText: string;
  }
> = {
  qris: {
    surface: 'dark:bg-[#101614]',
    border: 'border-emerald-900/15 dark:border-emerald-500/20',
    accentText: 'text-emerald-700 dark:text-emerald-400',
    button: 'bg-emerald-700 hover:bg-emerald-600 text-white',
    hintText: 'Scan pakai aplikasi apa saja yang mendukung QRIS (DANA, GoPay, OVO, ShopeePay, BCA, Mandiri, BRI, dll).',
  },
  dana: {
    surface: 'dark:bg-[#0D131A]',
    border: 'border-sky-900/15 dark:border-sky-500/25',
    accentText: 'text-sky-700 dark:text-sky-400',
    button: 'bg-sky-600 hover:bg-sky-500 text-white',
    hintText: 'Buka aplikasi DANA, pilih menu Pindai / Scan QR, lalu scan kode QR di samping.',
  },
  gopay: {
    surface: 'dark:bg-[#0D1611]',
    border: 'border-green-900/15 dark:border-green-500/25',
    accentText: 'text-green-700 dark:text-green-400',
    button: 'bg-green-600 hover:bg-green-500 text-white',
    hintText: 'Buka aplikasi GoPay atau Gojek, pilih menu Bayar / Scan QR, lalu scan kode QR di samping.',
  },
};

export const PaymentQrisView: React.FC<PaymentQrisViewProps> = ({
  methodId,
  product,
  accountData,
  onConfirmPayment,
  onExpired,
}) => {
  const method = PAYMENT_METHODS.find((m) => m.id === methodId) || PAYMENT_METHODS[0];
  const theme = METHOD_THEME[methodId] || METHOD_THEME.qris;
  const qrImageSrc = getQrisImageByPrice(product.price);

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const storageKey = 'vrena_qris_expiry';
    const savedExpiry = localStorage.getItem(storageKey);
    const now = Date.now();

    if (savedExpiry) {
      const remaining = Math.floor((parseInt(savedExpiry, 10) - now) / 1000);
      if (remaining > 0) return remaining;
    }

    const newExpiry = now + 10 * 60 * 1000;
    localStorage.setItem(storageKey, newExpiry.toString());
    return 10 * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) {
      localStorage.removeItem('vrena_qris_expiry');
      onExpired();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          localStorage.removeItem('vrena_qris_expiry');
          onExpired();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onExpired]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const handleDownloadQR = async () => {
    if (!qrImageSrc) return;
    const fileName = `QRIS_${product.price}_Vrena_Store.jpeg`;
    try {
      const response = await fetch(qrImageSrc);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch {
      const a = document.createElement('a');
      a.href = qrImageSrc;
      a.download = fileName;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleConfirm = () => {
    if (!qrImageSrc) return;
    localStorage.removeItem('vrena_qris_expiry');
    onConfirmPayment();
  };

  return (
    <div className="py-6 sm:py-8 max-w-5xl mx-auto px-4 sm:px-6">
      <div className={`flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b ${theme.border}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-7 rounded-md bg-white p-1 flex items-center justify-center border border-zinc-200 shrink-0">
            <img
              src={method.image}
              alt={method.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            {method.name}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400">
          <Clock className="w-4 h-4" />
          <span>Batas Waktu: {formattedTime}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className={`lg:col-span-5 rounded-2xl border ${theme.border} bg-white ${theme.surface} p-6 text-center space-y-4`}>
          <div>
            <p className={`text-xs font-semibold ${theme.accentText}`}>
              Pindai Kode QR · {method.name}
            </p>
            <h1 className="font-display font-extrabold text-2xl text-zinc-950 dark:text-white mt-0.5 tabular-nums">
              {formatRupiah(product.price)}
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
              {theme.hintText}
            </p>
          </div>

          {qrImageSrc ? (
            <>
              <div className="inline-block p-2.5 rounded-2xl bg-white border border-zinc-200 max-w-[260px] w-full mx-auto shadow-sm">
                <img
                  src={qrImageSrc}
                  alt={`QR ${method.name} ${formatRupiah(product.price)} Vrena Store`}
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>

              <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                NMID: {QRIS_NMID}
              </div>

              <button
                type="button"
                onClick={handleDownloadQR}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${theme.button}`}
              >
                <Download className="w-4 h-4" />
                <span>Simpan Gambar QR</span>
              </button>
            </>
          ) : (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2 text-left">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Kode QR untuk nominal {formatRupiah(product.price)} belum tersedia.</span>
            </div>
          )}
        </div>

        <div className={`lg:col-span-7 rounded-2xl border ${theme.border} bg-white ${theme.surface} p-6 sm:p-8 space-y-6`}>
          <div>
            <h2 className="font-display font-bold text-xl text-zinc-950 dark:text-white">
              Detail &amp; Konfirmasi Pembayaran
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Pastikan kamu sudah menyelesaikan scan dan bayar sesuai nominal sebelum klik tombol konfirmasi di bawah.
            </p>
          </div>

          <div className="space-y-3 text-sm pb-5 border-b border-zinc-900/10 dark:border-white/10">
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Metode Pembayaran</span>
              <span className="font-semibold text-zinc-950 dark:text-white text-right">
                {method.name}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Produk</span>
              <span className="font-semibold text-zinc-950 dark:text-white text-right">
                {getGameName(product.gameId)} — {product.name}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-400">Akun Tujuan</span>
              <span className={`font-mono font-semibold text-right break-all ${theme.accentText}`}>
                {formatAccountDisplay(accountData)}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total Pembayaran</span>
              <span className={`font-mono tabular-nums font-bold text-xl ${theme.accentText}`}>
                {formatRupiah(product.price)}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 p-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
            <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-white">
              <QrCode className={`w-4 h-4 ${theme.accentText}`} />
              <span>Langkah Pembayaran</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
              <li>Simpan atau langsung scan kode QR {method.name} di samping.</li>
              <li>Pastikan nominal yang tertera di aplikasi sudah tepat <strong className="text-zinc-900 dark:text-white">{formatRupiah(product.price)}</strong>.</li>
              <li>Setelah selesai bayar, klik tombol <strong className="text-zinc-900 dark:text-white">Lanjut Konfirmasi Pembayaran</strong> di bawah.</li>
            </ol>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!qrImageSrc}
            className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
              qrImageSrc
                ? `${theme.button} cursor-pointer`
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Lanjut Konfirmasi Pembayaran</span>
          </button>
        </div>
      </div>
    </div>
  );
};
