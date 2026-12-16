import React, { useState, useMemo } from 'react';
import { ViewState } from '../types';
import { STORE_ASSETS } from '../data/products';
import { ArrowRight } from 'lucide-react';

interface GameCardsProps {
  onSelectGame: (view: ViewState) => void;
}

interface GameCardItem {
  id: ViewState;
  name: string;
  publisher: string;
  subtitle: string;
  tag: string;
  statusText: string;
  image: string;
  startingPrice: string;
  category: 'popular' | 'mobile' | 'pc';
  isAvailable: boolean;
  accentHover: string;
}

export const GameCards: React.FC<GameCardsProps> = ({ onSelectGame }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'popular' | 'mobile'>('all');

  const games: GameCardItem[] = [
    {
      id: 'freefire',
      name: 'Free Fire',
      publisher: 'Garena',
      subtitle: 'Diamond, Member & Jasa Gift',
      tag: 'FF',
      statusText: 'Terlaris',
      image: STORE_ASSETS.freefireCard,
      startingPrice: 'Rp 5.000',
      category: 'popular',
      isAvailable: true,
      accentHover: 'group-hover:text-red-600 dark:group-hover:text-red-400',
    },
    {
      id: 'roblox',
      name: 'Roblox',
      publisher: 'Roblox Corporation',
      subtitle: 'Robux Instan Tanpa Password',
      tag: 'RBX',
      statusText: 'Populer',
      image: STORE_ASSETS.robloxCard,
      startingPrice: 'Rp 5.000',
      category: 'popular',
      isAvailable: true,
      accentHover: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
    },
    {
      id: 'mobilelegend',
      name: 'Mobile Legends',
      publisher: 'Moonton',
      subtitle: 'Diamond & Weekly Pass',
      tag: 'MLBB',
      statusText: 'Bestseller',
      image: STORE_ASSETS.mobilelegendCard,
      startingPrice: 'Rp 5.000',
      category: 'popular',
      isAvailable: true,
      accentHover: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
    },
    {
      id: 'fcmobile',
      name: 'EA SPORTS FC Mobile',
      publisher: 'Electronic Arts',
      subtitle: 'Silver & FC Points',
      tag: 'FCM',
      statusText: 'Resmi',
      image: STORE_ASSETS.fcmobileCard,
      startingPrice: 'Rp 5.000',
      category: 'mobile',
      isAvailable: true,
      accentHover: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
    },
    {
      id: 'pokemonunite',
      name: 'Pokemon Unite',
      publisher: 'The Pokemon Company',
      subtitle: 'Aeos Gems (ID) Instan',
      tag: 'UNITE',
      statusText: 'Instan',
      image: STORE_ASSETS.pokemonuniteCard,
      startingPrice: 'Rp 5.000',
      category: 'mobile',
      isAvailable: true,
      accentHover: 'group-hover:text-orange-600 dark:group-hover:text-orange-400',
    },
    {
      id: 'bloodstrike',
      name: 'Blood Strike',
      publisher: 'NetEase Games',
      subtitle: 'Gold Battle Royale',
      tag: 'BS',
      statusText: 'Segera Hadir',
      image: STORE_ASSETS.bloodstrikeCard,
      startingPrice: 'Belum Tersedia',
      category: 'mobile',
      isAvailable: false,
      accentHover: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
    },
  ];

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'popular') {
        return game.category === 'popular' || game.statusText === 'Terlaris' || game.statusText === 'Bestseller';
      }
      return game.category === 'mobile' || game.id !== 'roblox';
    });
  }, [activeCategory]);

  return (
    <section id="katalog-game" className="pt-4 sm:pt-5 pb-6 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Segmented Category Tabs */}
      <div className="flex items-center justify-center pb-5 border-b border-zinc-200 dark:border-white/10 mb-6">
        <div className="inline-flex items-center p-1 rounded-xl bg-zinc-200/70 dark:bg-[#111115] border border-zinc-200 dark:border-white/10">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-rose-600 text-white'
                : 'text-zinc-700 dark:text-white hover:text-zinc-950 dark:hover:text-rose-400'
            }`}
          >
            Semua ({games.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('popular')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'popular'
                ? 'bg-rose-600 text-white'
                : 'text-zinc-700 dark:text-white hover:text-zinc-950 dark:hover:text-rose-400'
            }`}
          >
            Populer
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('mobile')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'mobile'
                ? 'bg-rose-600 text-white'
                : 'text-zinc-700 dark:text-white hover:text-zinc-950 dark:hover:text-rose-400'
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {filteredGames.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectGame(game.id)}
              className="group text-left rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] hover:border-rose-500/60 dark:hover:border-rose-500/60 transition-all duration-200 hover:-translate-y-0.5 flex flex-col cursor-pointer"
            >
              {/* Clean 4:5 Uniform Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                <img
                  src={game.image}
                  alt={game.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    !game.isAvailable ? 'grayscale opacity-75' : ''
                  }`}
                  loading="lazy"
                />
              </div>

              {/* Unboxed Editorial Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                    <span>{game.publisher}</span>
                    <span aria-hidden="true">·</span>
                    <span className={game.isAvailable ? 'text-rose-600 dark:text-rose-400 font-semibold' : ''}>
                      {game.statusText}
                    </span>
                  </div>

                  <h3 className={`font-display font-bold text-base sm:text-lg text-zinc-950 dark:text-white leading-snug transition-colors ${game.accentHover}`}>
                    {game.name}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-1">
                    {game.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-900/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
                      Mulai dari
                    </span>
                    <span className={`font-mono font-bold text-xs sm:text-sm ${
                      game.isAvailable ? 'text-zinc-950 dark:text-white' : 'text-zinc-500'
                    }`}>
                      {game.startingPrice}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 dark:text-white group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                    <span>{game.isAvailable ? 'Buka' : 'Info'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
    </section>
  );
};
