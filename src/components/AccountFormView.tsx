import React, { useState, useEffect, useRef } from 'react';
import { ProductItem, OrderAccountData, GameId } from '../types';
import { formatRupiah, GAME_DETAILS, getDiscountPercentage } from '../data/products';
import {
  ArrowRight,
  User,
  ShieldCheck,
  AlertTriangle,
  Server,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Info,
  HelpCircle,
} from 'lucide-react';

interface AccountFormViewProps {
  gameId: GameId;
  product: ProductItem;
  initialAccountData: OrderAccountData;
  onSubmit: (data: OrderAccountData) => void;
  onBack: () => void;
}

export const AccountFormView: React.FC<AccountFormViewProps> = ({
  gameId,
  product,
  initialAccountData,
  onSubmit,
}) => {
  const [uid, setUid] = useState(initialAccountData.uid || '');
  const [serverId, setServerId] = useState(initialAccountData.serverId || '');
  const [nickname, setNickname] = useState(initialAccountData.nickname || '');
  const [username, setUsername] = useState(initialAccountData.username || '');
  const [errorMessage, setErrorMessage] = useState('');

  // Free Fire Nickname Auto-Checker State
  const [isCheckingNickname, setIsCheckingNickname] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState(false);
  const [notFoundNotice, setNotFoundNotice] = useState<string | null>(null);
  const [showIdGuide, setShowIdGuide] = useState(false);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const isFreeFire = gameId === 'freefire';
  const isRoblox = gameId === 'roblox';
  const isMobileLegend = gameId === 'mobilelegend';
  const isFcMobile = gameId === 'fcmobile';
  const isPokemonUnite = gameId === 'pokemonunite';

  const gameInfo = GAME_DETAILS[gameId] || {
    name: isFreeFire
      ? 'Free Fire'
      : isRoblox
      ? 'Roblox'
      : isMobileLegend
      ? 'Mobile Legends'
      : isFcMobile
      ? 'FC Mobile'
      : isPokemonUnite
      ? 'Pokemon Unite'
      : 'Game',
    publisher: 'Game Publisher',
    tag: 'OFFICIAL',
  };

  const discountPercent = getDiscountPercentage(product.price, product.originalPrice);

  // Debounced auto-check nickname when Free Fire UID changes
  useEffect(() => {
    if (!isFreeFire) return;

    const cleanUid = uid.trim();
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (cleanUid.length >= 8 && /^\d+$/.test(cleanUid)) {
      debounceTimerRef.current = setTimeout(() => {
        checkFreeFireNickname(cleanUid);
      }, 400);
    } else {
      setIsVerified(false);
      setNotFoundNotice(null);
      if (!isManualEdit) {
        setNickname('');
      }
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [uid, isFreeFire]);

  // Function to call our backend Express endpoint (/api/check-nickname)
  const checkFreeFireNickname = async (targetId: string) => {
    setIsCheckingNickname(true);
    setErrorMessage('');
    setNotFoundNotice(null);

    try {
      const response = await fetch('/api/check-nickname', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: targetId,
          game_code: 'freefire',
        }),
      });

      const data = await response.json();

      if (response.ok && data && data.status && data.nickname) {
        setNickname(data.nickname);
        setIsVerified(true);
        setNotFoundNotice(null);
      } else {
        setIsVerified(false);
        setNotFoundNotice(
          data?.message || `ID ${targetId} tidak ditemukan di server Free Fire. Silakan periksa kembali UID kamu atau isi nickname secara manual.`
        );
      }
    } catch (err) {
      console.warn('Gagal cek nickname via backend:', err);
      setIsVerified(false);
      setNotFoundNotice('Tidak dapat menghubungkan ke server validasi ID. Kamu dapat memasukkan nickname secara manual.');
    } finally {
      setIsCheckingNickname(false);
    }
  };

  const handleOnlyDigits = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void,
    maxLen = 25
  ) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, maxLen);
    setter(val);
    if (errorMessage) setErrorMessage('');
    if (notFoundNotice) setNotFoundNotice(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (isFreeFire) {
      const cleanUid = uid.trim();
      if (!cleanUid) {
        setErrorMessage('User ID / UID Free Fire wajib diisi.');
        return;
      }
      if (!/^\d+$/.test(cleanUid) || cleanUid.length < 8 || cleanUid.length > 15) {
        setErrorMessage('User ID Free Fire harus berupa 8-15 digit angka yang valid.');
        return;
      }

      onSubmit({
        gameId: 'freefire',
        uid: cleanUid,
        nickname: nickname.trim() || undefined,
      });
    } else if (isRoblox) {
      const cleanUsername = username.trim();
      if (!cleanUsername) {
        setErrorMessage('Username Roblox wajib diisi.');
        return;
      }
      if (cleanUsername.length < 3 || cleanUsername.length > 20) {
        setErrorMessage('Username Roblox harus antara 3 - 20 karakter.');
        return;
      }

      onSubmit({
        gameId: 'roblox',
        username: cleanUsername,
      });
    } else if (isMobileLegend) {
      const cleanUid = uid.trim();
      const cleanServer = serverId.trim();

      if (!cleanUid) {
        setErrorMessage('User ID Mobile Legends wajib diisi.');
        return;
      }
      if (!cleanServer) {
        setErrorMessage('Server Zone ID Mobile Legends wajib diisi.');
        return;
      }

      if (!/^\d+$/.test(cleanUid) || cleanUid.length < 8 || cleanUid.length > 10) {
        setErrorMessage('User ID Mobile Legends harus berupa 8-10 digit angka.');
        return;
      }
      if (!/^\d+$/.test(cleanServer) || cleanServer.length < 4 || cleanServer.length > 5) {
        setErrorMessage('Zone Server ID Mobile Legends harus berupa 4-5 digit angka.');
        return;
      }

      onSubmit({
        gameId: 'mobilelegend',
        uid: cleanUid,
        serverId: cleanServer,
        nickname: nickname.trim() || undefined,
      });
    } else if (isFcMobile) {
      const cleanUid = uid.trim();
      if (!cleanUid) {
        setErrorMessage('UID Akun FC Mobile wajib diisi.');
        return;
      }
      if (!/^\d+$/.test(cleanUid) || cleanUid.length !== 18) {
        setErrorMessage('UID FC Mobile harus tepat berjumlah 18 digit angka.');
        return;
      }

      onSubmit({
        gameId: 'fcmobile',
        uid: cleanUid,
        nickname: nickname.trim() || undefined,
      });
    } else if (isPokemonUnite) {
      const cleanUid = uid.trim();
      if (!cleanUid) {
        setErrorMessage('Trainer ID Pokemon Unite wajib diisi.');
        return;
      }
      if (!/^\d+$/.test(cleanUid) || cleanUid.length !== 7) {
        setErrorMessage('Trainer ID Pokemon Unite harus tepat berjumlah 7 digit angka.');
        return;
      }

      onSubmit({
        gameId: 'pokemonunite',
        uid: cleanUid,
        nickname: nickname.trim() || undefined,
      });
    } else {
      const cleanUid = uid.trim();
      if (!cleanUid) {
        setErrorMessage('UID akun wajib diisi.');
        return;
      }
      onSubmit({
        gameId,
        uid: cleanUid,
        nickname: nickname.trim() || undefined,
      });
    }
  };

  return (
    <div className="py-6 sm:py-8 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Top Bar: 3-Step Breadcrumb */}
      <div className="flex flex-wrap items-center justify-end gap-4 pb-4 mb-6 border-b border-teal-900/10 dark:border-white/10">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>01. Produk</span>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-rose-700 dark:text-rose-400">02. Data Akun</span>
          <span aria-hidden="true">/</span>
          <span>03. Pembayaran</span>
        </div>
      </div>

      {/* 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left 7 Cols: Account Input Form */}
        <div className="lg:col-span-7 rounded-2xl border border-rose-900/15 dark:border-rose-500/20 bg-white dark:bg-[#111115] p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 mb-1">
                Verifikasi Tujuan Pengiriman
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-950 dark:text-white tracking-tight">
                Data Akun {gameInfo.name}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1">
                Pastikan ID akun sesuai agar item langsung terkirim ke akun kamu.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowIdGuide(!showIdGuide)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-700/25 dark:border-rose-400/30 text-rose-800 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Petunjuk ID</span>
            </button>
          </div>

          {showIdGuide && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-700/20 dark:border-rose-500/30 text-xs sm:text-sm text-rose-950 dark:text-rose-100">
              <div className="font-semibold mb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                <span>Cara Menemukan ID Akun</span>
              </div>
              {isFreeFire && (
                <p className="leading-relaxed opacity-90">
                  Buka profil Free Fire di pojok kiri atas lobi. Salin nomor <strong>User ID (UID)</strong> tepat di bawah avatar dan nickname kamu.
                </p>
              )}
              {isMobileLegend && (
                <p className="leading-relaxed opacity-90">
                  Buka profil Mobile Legends di pojok kiri atas. Contoh format: <strong>12345678 (2024)</strong>. Masukkan angka depan pada User ID dan angka di dalam kurung pada Zone ID.
                </p>
              )}
              {isRoblox && (
                <p className="leading-relaxed opacity-90">
                  Masukkan <strong>Username Roblox</strong> saat login (contoh: <code>GamerPro99</code>), bukan Display Name.
                </p>
              )}
              {isFcMobile && (
                <p className="leading-relaxed opacity-90">
                  Buka menu Pengaturan &gt; Profil Akun di FC Mobile, lalu salin 18 digit UID akun kamu.
                </p>
              )}
              {isPokemonUnite && (
                <p className="leading-relaxed opacity-90">
                  Buka profil Trainer di menu utama Pokemon Unite, lalu salin 7 digit Trainer ID kamu.
                </p>
              )}
            </div>
          )}

          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-xs sm:text-sm flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span className="font-medium">{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* FREE FIRE */}
            {isFreeFire && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <span>User ID / UID Free Fire</span>
                    </label>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {uid.length}/15
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={uid}
                      onChange={(e) => handleOnlyDigits(e, setUid, 15)}
                      placeholder="Contoh: 225009777"
                      className="w-full pl-4 pr-12 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white font-mono text-base font-bold tracking-wider placeholder:text-zinc-400 focus:outline-none focus:border-rose-600 dark:focus:border-rose-400 transition-colors"
                    />
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                      {isCheckingNickname ? (
                        <Loader2 className="w-4 h-4 text-rose-600 animate-spin" />
                      ) : isVerified ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="text-[11px] font-mono text-zinc-400">UID</span>
                      )}
                    </div>
                  </div>
                </div>

                {isCheckingNickname && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-600/25 flex items-center gap-2.5 text-xs text-rose-800 dark:text-rose-200">
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>Memeriksa ID {uid} ke server Free Fire...</span>
                  </div>
                )}

                {!isCheckingNickname && isVerified && nickname && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-600/35 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Akun Terverifikasi</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsManualEdit(!isManualEdit)}
                        className="text-xs font-medium text-zinc-600 dark:text-zinc-400 underline cursor-pointer"
                      >
                        {isManualEdit ? 'Selesai' : 'Ubah'}
                      </button>
                    </div>
                    <div className="text-sm text-zinc-700 dark:text-zinc-300">
                      Nickname: <strong className="font-mono text-zinc-950 dark:text-white">{nickname}</strong>
                    </div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                      Region: Indonesia (ID) · Siap menerima item
                    </div>
                  </div>
                )}

                {!isCheckingNickname && notFoundNotice && (
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-500/40 text-xs text-amber-950 dark:text-amber-100 space-y-1">
                    <p className="font-semibold">ID Akun Belum Terdeteksi</p>
                    <p className="opacity-85 leading-relaxed">{notFoundNotice}</p>
                  </div>
                )}

                {(isManualEdit || (!isVerified && uid.length >= 8 && !isCheckingNickname)) && (
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Nickname Free Fire (isi manual jika belum terdeteksi)
                    </label>
                    <input
                      type="text"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="Masukkan nickname Free Fire"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-rose-600"
                    />
                  </div>
                )}

                {uid.length >= 8 && !isCheckingNickname && (
                  <button
                    type="button"
                    onClick={() => checkFreeFireNickname(uid)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Cek Ulang ID</span>
                  </button>
                )}
              </div>
            )}

            {/* MOBILE LEGENDS */}
            {isMobileLegend && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <span>User ID MLBB</span>
                      </label>
                      <span className="text-xs font-mono text-zinc-500">{uid.length}/10</span>
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={uid}
                      onChange={(e) => handleOnlyDigits(e, setUid, 10)}
                      placeholder="Contoh: 12345678"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white font-mono text-base font-bold focus:outline-none focus:border-rose-600"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <Server className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                        <span>Zone ID</span>
                      </label>
                      <span className="text-xs font-mono text-zinc-500">{serverId.length}/5</span>
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={serverId}
                      onChange={(e) => handleOnlyDigits(e, setServerId, 5)}
                      placeholder="2024"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white font-mono text-base font-bold text-center focus:outline-none focus:border-rose-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Nickname Game (opsional)
                  </label>
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Contoh: RRQ_Lemon"
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-rose-600"
                  />
                </div>
              </div>
            )}

            {/* ROBLOX */}
            {isRoblox && (
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      <span>Username Roblox</span>
                    </label>
                    <span className="text-xs font-mono text-zinc-500">{username.length}/20</span>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-zinc-500 font-mono font-bold">
                      @
                    </span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="Contoh: Builderman123"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white font-semibold text-base focus:outline-none focus:border-rose-600"
                    />
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Gunakan username asli saat login, bukan Display Name.
                </p>
              </div>
            )}

            {/* FC MOBILE & POKEMON UNITE */}
            {(isFcMobile || isPokemonUnite) && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                      <span>
                        {isFcMobile ? 'UID Akun FC Mobile (18 Digit)' : 'Trainer ID Pokemon Unite (7 Digit)'}
                      </span>
                    </label>
                    <span className="text-xs font-mono text-zinc-500">
                      {uid.length} / {isFcMobile ? 18 : 7}
                    </span>
                  </div>

                  <input
                    type="text"
                    inputMode="numeric"
                    value={uid}
                    onChange={(e) => handleOnlyDigits(e, setUid, isFcMobile ? 18 : 7)}
                    placeholder={isFcMobile ? 'Contoh: 100234567890123456' : 'Contoh: 1234567'}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-white font-mono text-base font-bold focus:outline-none focus:border-rose-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Nickname Game (opsional)
                  </label>
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Masukkan nickname (opsional)"
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-rose-600"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm bg-rose-600 hover:bg-rose-500 text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lanjut Pilih Pembayaran</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right 5 Cols: Order Ticket Summary */}
        <aside className="lg:col-span-5 rounded-2xl border border-rose-900/15 dark:border-rose-500/20 bg-white dark:bg-[#111115] p-6 space-y-5">
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Ringkasan Item Dipilih
          </p>

          <div className="flex items-center gap-4 pb-5 border-b border-zinc-900/10 dark:border-white/10">
            <div className="w-16 h-16 rounded-xl bg-rose-50 dark:bg-rose-950/60 p-2 flex items-center justify-center shrink-0">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <div className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                {gameInfo.name} {discountPercent ? `· Hemat ${discountPercent}%` : ''}
              </div>
              <h2 className="font-display font-bold text-lg text-zinc-950 dark:text-white truncate">
                {product.name}
              </h2>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            {product.originalPrice && (
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>Harga Normal</span>
                <span className="font-mono line-through">{formatRupiah(product.originalPrice)}</span>
              </div>
            )}
            <div className="flex justify-between items-baseline">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total Tagihan</span>
              <span className="font-mono font-bold text-xl text-rose-700 dark:text-rose-400">
                {formatRupiah(product.price)}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900/10 dark:border-white/10 flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <span>
              100% Aman tanpa password. Kami hanya memerlukan ID publik game kamu untuk pengiriman otomatis 1–3 menit.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
