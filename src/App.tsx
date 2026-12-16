/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ViewState,
  GameId,
  ProductItem,
  OrderAccountData,
  PaymentMethodId,
  OrderRecord,
  ToastMessage,
} from './types';
import { PAYMENT_METHODS, getGameName } from './data/products';
import { Navbar } from './components/Navbar';
import { HomeBannerSlider } from './components/HomeBannerSlider';
import { GameCards } from './components/GameCards';
import { FreeFireView } from './components/FreeFireView';
import { RobloxView } from './components/RobloxView';
import { MobileLegendView } from './components/MobileLegendView';
import { FcMobileView } from './components/FcMobileView';
import { PokemonUniteView } from './components/PokemonUniteView';
import { BloodStrikeView } from './components/BloodStrikeView';
import { StickySummaryBar } from './components/StickySummaryBar';
import { AccountFormView } from './components/AccountFormView';
import { PaymentSelectView } from './components/PaymentSelectView';
import { PaymentQrisView } from './components/PaymentQrisView';
import { PaymentPendingView } from './components/PaymentPendingView';
import { PaymentExpiredModal } from './components/PaymentExpiredModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ToastContainer } from './components/ToastContainer';
import { ReviewsSection } from './components/ReviewsSection';
import { TrustStatsSection } from './components/TrustStatsSection';
import { Loader2, ShieldCheck } from 'lucide-react';

function getPageCanvasClass(view: ViewState, selectedPayment: PaymentMethodId | null): string {
  switch (view) {
    case 'freefire':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#0D0809] dark:text-zinc-100';
    case 'roblox':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#080B12] dark:text-zinc-100';
    case 'mobilelegend':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#0C0814] dark:text-zinc-100';
    case 'fcmobile':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#070E0B] dark:text-zinc-100';
    case 'pokemonunite':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#0F0910] dark:text-zinc-100';
    case 'bloodstrike':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#0A0A0C] dark:text-zinc-100';
    case 'checkout-account':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#09090D] dark:text-zinc-100';
    case 'checkout-payment':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#09090D] dark:text-zinc-100';
    case 'payment-qris':
      if (selectedPayment === 'gopay') {
        return 'bg-zinc-50 text-zinc-950 dark:bg-[#070E0A] dark:text-zinc-100';
      }
      if (selectedPayment === 'dana') {
        return 'bg-zinc-50 text-zinc-950 dark:bg-[#070B12] dark:text-zinc-100';
      }
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#070D0B] dark:text-zinc-100';
    case 'payment-pending':
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#09090D] dark:text-zinc-100';
    case 'home':
    default:
      return 'bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-100';
  }
}

export default function App() {
  // Theme state (Modern Obsidian Dark default / Crisp White Light toggleable)
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('vrena_theme_v2');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('vrena_theme_v2', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      localStorage.setItem('vrena_theme_v2', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // View state navigation
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeGame, setActiveGame] = useState<GameId>('freefire');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Account form data
  const [accountData, setAccountData] = useState<OrderAccountData>({
    gameId: 'freefire',
    uid: '',
    serverId: '',
    nickname: '',
    username: '',
  });

  // Payment method
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodId | null>(null);

  // Promo Stock (Initial 12)
  const [promoStock, setPromoStock] = useState<number>(() => {
    const saved = localStorage.getItem('vrena_ff_promo_stock') || localStorage.getItem('kenos_ff_promo_stock');
    return saved ? parseInt(saved, 10) : 12;
  });

  // Order history
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const saved = localStorage.getItem('vrena_orders') || localStorage.getItem('kenos_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Active pending order for waiting view
  const [pendingOrder, setPendingOrder] = useState<OrderRecord | null>(null);

  // History modal open/close
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Loading state overlay
  const [isLoading] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Handle Game Selection from Home / Nav
  const handleSelectGame = (view: ViewState) => {
    if (
      view === 'freefire' ||
      view === 'roblox' ||
      view === 'mobilelegend' ||
      view === 'fcmobile' ||
      view === 'pokemonunite' ||
      view === 'bloodstrike'
    ) {
      setActiveGame(view as GameId);
      setAccountData({
        gameId: view as GameId,
        uid: '',
        serverId: '',
        nickname: '',
        username: '',
      });
    }
    setSelectedProduct(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Product Selection
  const handleSelectProduct = (product: ProductItem) => {
    if (product.isSoldOut) return;
    setSelectedProduct(product);
  };

  // Handle Checkout Continue from Sticky Bar
  const handleStartCheckout = () => {
    if (!selectedProduct) {
      showToast('Silakan pilih produk terlebih dahulu.', 'error');
      return;
    }
    setCurrentView('checkout-account');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Account Form Submit
  const handleAccountSubmit = (data: OrderAccountData) => {
    setAccountData(data);
    setCurrentView('checkout-payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Payment Selection Continue (all methods use QR pane)
  const handlePaymentSelectContinue = () => {
    if (!selectedPayment) {
      showToast('Silakan pilih salah satu metode pembayaran.', 'error');
      return;
    }

    setCurrentView('payment-qris');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Finalize Confirmation & Enter Persistent Pending State
  const handleConfirmPayment = () => {
    if (!selectedProduct) return;

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderId = `VRN-${randomNum}`;

    const paymentMethodObj = PAYMENT_METHODS.find((m) => m.id === selectedPayment);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newOrder: OrderRecord = {
      orderId,
      gameId: activeGame,
      gameName: getGameName(activeGame),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      price: selectedProduct.price,
      accountData,
      paymentMethod: selectedPayment || 'qris',
      paymentMethodName: paymentMethodObj ? paymentMethodObj.name : 'QRIS All Payment',
      createdAt: formattedDate,
      status: 'Menunggu Pembayaran Diterima',
    };

    // If 1000 diamond promo, decrement stock
    if (selectedProduct.id === 'ff-dm-1000-promo' && promoStock > 0) {
      const updatedStock = Math.max(1, promoStock - 1);
      setPromoStock(updatedStock);
      localStorage.setItem('vrena_ff_promo_stock', updatedStock.toString());
    }

    // Save to order history in localStorage
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('vrena_orders', JSON.stringify(updatedOrders));

    setPendingOrder(newOrder);
    setCurrentView('payment-pending');
    showToast('Pesanan tercatat, menunggu pembayaran diterima.', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to Home
  const handleResetToHome = () => {
    setSelectedProduct(null);
    setSelectedPayment(null);
    setPendingOrder(null);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clear all history
  const handleClearHistory = () => {
    setOrders([]);
    localStorage.removeItem('vrena_orders');
    localStorage.removeItem('kenos_orders');
    showToast('Riwayat pesanan berhasil dibersihkan.', 'info');
  };

  const canvasClass = getPageCanvasClass(currentView, selectedPayment);

  const getHeaderBackHandler = (): (() => void) | undefined => {
    if (
      currentView === 'freefire' ||
      currentView === 'roblox' ||
      currentView === 'mobilelegend' ||
      currentView === 'fcmobile' ||
      currentView === 'pokemonunite' ||
      currentView === 'bloodstrike'
    ) {
      return () => {
        setCurrentView('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    if (currentView === 'checkout-account') {
      return () => {
        setCurrentView(activeGame);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    if (currentView === 'checkout-payment') {
      return () => {
        setCurrentView('checkout-account');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    if (currentView === 'payment-qris') {
      return () => {
        setCurrentView('checkout-payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    if (currentView === 'payment-pending') {
      return handleResetToHome;
    }
    return undefined;
  };

  const headerBackHandler = getHeaderBackHandler();

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${canvasClass}`}>
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Global Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          if (
            view === 'freefire' ||
            view === 'roblox' ||
            view === 'mobilelegend' ||
            view === 'fcmobile' ||
            view === 'pokemonunite' ||
            view === 'bloodstrike'
          ) {
            handleSelectGame(view);
          } else {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        orderCount={orders.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        canGoBack={Boolean(headerBackHandler)}
        onBack={headerBackHandler}
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
            <Loader2 className="w-7 h-7 animate-spin text-rose-600" />
            <p className="text-xs font-semibold">Memuat Halaman...</p>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        <div key={currentView} className="page-smooth-enter">
          {/* HOMEPAGE */}
          {currentView === 'home' && (
            <div>
              <HomeBannerSlider />
              <GameCards onSelectGame={handleSelectGame} />
              <TrustStatsSection />
              <ReviewsSection />
            </div>
          )}

          {/* 1. FREE FIRE CATALOG */}
          {currentView === 'freefire' && (
            <>
              <FreeFireView
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToHome={() => setCurrentView('home')}
                promoStock={promoStock}
              />
              <StickySummaryBar
                selectedProduct={selectedProduct}
                onContinue={handleStartCheckout}
                onClear={() => setSelectedProduct(null)}
                accentButtonClass="bg-red-600 hover:bg-red-500 text-white"
              />
            </>
          )}

          {/* 2. ROBLOX CATALOG */}
          {currentView === 'roblox' && (
            <>
              <RobloxView
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToHome={() => setCurrentView('home')}
              />
              <StickySummaryBar
                selectedProduct={selectedProduct}
                onContinue={handleStartCheckout}
                onClear={() => setSelectedProduct(null)}
                accentButtonClass="bg-sky-600 hover:bg-sky-500 text-white"
              />
            </>
          )}

          {/* 3. MOBILE LEGENDS CATALOG */}
          {currentView === 'mobilelegend' && (
            <>
              <MobileLegendView
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToHome={() => setCurrentView('home')}
              />
              <StickySummaryBar
                selectedProduct={selectedProduct}
                onContinue={handleStartCheckout}
                onClear={() => setSelectedProduct(null)}
                accentButtonClass="bg-violet-600 hover:bg-violet-500 text-white"
              />
            </>
          )}

          {/* 4. FC MOBILE CATALOG */}
          {currentView === 'fcmobile' && (
            <>
              <FcMobileView
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToHome={() => setCurrentView('home')}
              />
              <StickySummaryBar
                selectedProduct={selectedProduct}
                onContinue={handleStartCheckout}
                onClear={() => setSelectedProduct(null)}
                accentButtonClass="bg-emerald-600 hover:bg-emerald-500 text-white"
              />
            </>
          )}

          {/* 5. POKEMON UNITE CATALOG */}
          {currentView === 'pokemonunite' && (
            <>
              <PokemonUniteView
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProduct}
                onBackToHome={() => setCurrentView('home')}
              />
              <StickySummaryBar
                selectedProduct={selectedProduct}
                onContinue={handleStartCheckout}
                onClear={() => setSelectedProduct(null)}
                accentButtonClass="bg-orange-600 hover:bg-orange-500 text-white"
              />
            </>
          )}

          {/* 6. BLOOD STRIKE CATALOG (Belum Tersedia) */}
          {currentView === 'bloodstrike' && (
            <BloodStrikeView onBackToHome={() => setCurrentView('home')} />
          )}

          {/* ACCOUNT DATA FORM */}
          {currentView === 'checkout-account' && selectedProduct && (
            <AccountFormView
              gameId={activeGame}
              product={selectedProduct}
              initialAccountData={accountData}
              onSubmit={handleAccountSubmit}
              onBack={() => setCurrentView(activeGame)}
            />
          )}

          {/* PAYMENT METHOD SELECTOR */}
          {currentView === 'checkout-payment' && selectedProduct && (
            <PaymentSelectView
              product={selectedProduct}
              accountData={accountData}
              selectedPayment={selectedPayment}
              onSelectPayment={(id) => {
                setSelectedPayment(id);
              }}
              onContinue={handlePaymentSelectContinue}
              onBack={() => setCurrentView('checkout-account')}
            />
          )}

          {/* UNIFIED QR PAYMENT VIEW (QRIS All Payment / DANA / GoPay) */}
          {currentView === 'payment-qris' && selectedProduct && (
            <PaymentQrisView
              methodId={selectedPayment || 'qris'}
              product={selectedProduct}
              accountData={accountData}
              onConfirmPayment={handleConfirmPayment}
              onExpired={() => setCurrentView('payment-expired')}
            />
          )}

          {/* PERSISTENT PENDING WAITING VIEW */}
          {currentView === 'payment-pending' && pendingOrder && (
            <PaymentPendingView
              order={pendingOrder}
              onBackToHome={handleResetToHome}
              onOpenHistory={() => setIsHistoryOpen(true)}
            />
          )}

          {/* QRIS EXPIRED MODAL */}
          {currentView === 'payment-expired' && (
            <PaymentExpiredModal
              onRetry={() => {
                setCurrentView(activeGame);
                setSelectedProduct(null);
              }}
              onBackToHome={handleResetToHome}
            />
          )}
        </div>
      </main>

      {/* ORDER HISTORY MODAL */}
      {isHistoryOpen && (
        <OrderHistoryModal
          orders={orders}
          onClose={() => setIsHistoryOpen(false)}
          onClearHistory={handleClearHistory}
        />
      )}

      {/* Global Footer */}
      <footer className="border-t border-zinc-900/10 dark:border-white/10 py-8 px-4 sm:px-6 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-zinc-950 dark:text-white tracking-tight">
              VRENA STORE
            </span>
            <span aria-hidden="true">·</span>
            <span>&copy; {new Date().getFullYear()} Hak Cipta Dilindungi</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-rose-600 dark:text-rose-500" />
              <span>100% Legal &amp; Terpercaya</span>
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-zinc-900/10 dark:border-white/10 text-[11px] text-zinc-500 dark:text-zinc-500 text-center sm:text-left">
          Vrena Store merupakan toko digital game terpercaya. Seluruh gambar, karakter, dan aset merek game adalah hak cipta dari masing-masing publisher terkait (Garena, Roblox, Moonton, Electronic Arts, The Pokemon Company, dan NetEase Games).
        </div>
      </footer>
    </div>
  );
}
