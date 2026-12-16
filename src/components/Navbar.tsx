import React, { useState } from 'react';
import { ViewState } from '../types';
import {
  Sun,
  Moon,
  Receipt,
  Menu,
  X,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  orderCount: number;
  onOpenHistory: () => void;
  canGoBack?: boolean;
  onBack?: () => void;
}

const ACCENT_UNDERLINE: Record<string, string> = {
  home: 'border-rose-600 text-rose-600 dark:text-rose-500',
  freefire: 'border-red-600 text-red-600 dark:text-red-500',
  roblox: 'border-sky-600 text-sky-600 dark:text-sky-400',
  mobilelegend: 'border-violet-600 text-violet-600 dark:text-violet-400',
  fcmobile: 'border-emerald-600 text-emerald-600 dark:text-emerald-400',
  pokemonunite: 'border-orange-600 text-orange-600 dark:text-orange-400',
  bloodstrike: 'border-red-600 text-red-600 dark:text-red-500',
};

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  isDark,
  onToggleTheme,
  orderCount,
  onOpenHistory,
  canGoBack = false,
  onBack,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  const navGames: { id: ViewState; name: string; publisher: string }[] = [
    { id: 'freefire', name: 'Free Fire', publisher: 'Garena' },
    { id: 'roblox', name: 'Roblox', publisher: 'Roblox Corp' },
    { id: 'mobilelegend', name: 'Mobile Legends', publisher: 'Moonton' },
    { id: 'fcmobile', name: 'FC Mobile', publisher: 'EA SPORTS' },
    { id: 'pokemonunite', name: 'Pokemon Unite', publisher: 'Pokemon Co.' },
    { id: 'bloodstrike', name: 'Blood Strike', publisher: 'NetEase' },
  ];

  const activeAccent = ACCENT_UNDERLINE[currentView] || 'border-rose-600 text-rose-600 dark:text-rose-400';
  const isMoreGameActive = currentView === 'fcmobile' || currentView === 'pokemonunite' || currentView === 'bloodstrike';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl border-b border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-[#09090B]/90 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 sm:gap-8 h-16">
          {/* Zone 1: Sticky Back Button (when on subpage) + Brand Logo & Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {canGoBack && onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Kembali"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 bg-zinc-100/80 dark:bg-white/5 hover:bg-rose-600 hover:border-rose-600 hover:text-white text-zinc-900 dark:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Kembali</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('home')}
              className="inline-flex items-center gap-2.5 font-display font-extrabold text-base sm:text-xl tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 rounded-sm"
            >
              <img
                src="/assets/aistudio/file_000000004c8c8211bd1cefddb828cc25_6cb3901c.png"
                alt="Logo Vrena Store"
                referrerPolicy="no-referrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-zinc-200 dark:border-white/15 shrink-0"
              />
              <span>
                VRENA <span className="text-rose-600 dark:text-rose-500">STORE</span>
              </span>
            </button>
          </div>

          {/* Zone 2: 5 Clean Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'home'
                  ? activeAccent + ' font-semibold'
                  : 'border-transparent text-zinc-600 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Beranda
            </button>

            <button
              type="button"
              onClick={() => handleNav('freefire')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'freefire'
                  ? activeAccent + ' font-semibold'
                  : 'border-transparent text-zinc-600 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Free Fire
            </button>

            <button
              type="button"
              onClick={() => handleNav('roblox')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'roblox'
                  ? activeAccent + ' font-semibold'
                  : 'border-transparent text-zinc-600 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Roblox
            </button>

            <button
              type="button"
              onClick={() => handleNav('mobilelegend')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'mobilelegend'
                  ? activeAccent + ' font-semibold'
                  : 'border-transparent text-zinc-600 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              Mobile Legends
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`inline-flex items-center gap-1 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMoreGameActive
                    ? activeAccent + ' font-semibold'
                    : 'border-transparent text-zinc-600 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <span>Katalog Lainnya</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div
                  onMouseLeave={() => setMoreDropdownOpen(false)}
                  className="absolute left-0 mt-3 w-60 rounded-xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-white/10 shadow-2xl p-1.5 z-50"
                >
                  {navGames.map((game) => (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => handleNav(game.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        currentView === game.id
                          ? 'bg-rose-600 text-white font-semibold'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{game.name}</span>
                      <span className="text-[11px] opacity-65">{game.publisher}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Primary Action + Theme Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Ganti Tema Tampilan"
              title={isDark ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'}
              className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 bg-transparent hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-700 dark:text-zinc-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>Riwayat</span>
              {orderCount > 0 && (
                <span className="font-mono text-[11px] opacity-80">
                  ({orderCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center lg:hidden cursor-pointer"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentView === 'home'
                ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
            }`}
          >
            Beranda
          </button>

          <div className="pt-2 pb-1 px-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Katalog Game
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => handleNav(game.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  currentView === game.id
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
                }`}
              >
                {game.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
