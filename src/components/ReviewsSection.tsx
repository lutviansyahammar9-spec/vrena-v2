import React, { useState } from 'react';
import { STORE_STATS, REVIEWS_DATA } from '../data/reviews';
import { Star } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [selectedGameFilter, setSelectedGameFilter] = useState<string>('all');

  const filteredReviews = selectedGameFilter === 'all'
    ? REVIEWS_DATA
    : REVIEWS_DATA.filter((r) => r.game.toLowerCase().includes(selectedGameFilter.toLowerCase()));

  const gameFilters = [
    { id: 'all', label: 'Semua', count: STORE_STATS.totalReviews },
    { id: 'free fire', label: 'Free Fire', count: 58 },
    { id: 'mobile legends', label: 'Mobile Legends', count: 46 },
    { id: 'roblox', label: 'Roblox', count: 24 },
    { id: 'fc mobile', label: 'FC Mobile', count: 15 },
  ];

  return (
    <section className="py-10 sm:py-12 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Header & Rating Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-200 dark:border-white/10 mb-6">
        <div>
          <p className="text-xs font-semibold text-rose-600 dark:text-rose-500 mb-1.5">
            Kata Mereka yang Udah Jajan
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-white">
            Review Real Para Gamer
          </h2>
          <p className="text-sm text-zinc-700 dark:text-white mt-1">
            Rating jujur dari {STORE_STATS.totalReviews} player yang udah top up di sini ({STORE_STATS.satisfactionRate} puas parah).
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="font-mono font-bold text-3xl sm:text-4xl text-zinc-950 dark:text-white">
            {STORE_STATS.overallRating}
            <span className="text-sm font-normal text-zinc-600 dark:text-white/80">/{STORE_STATS.maxRating}</span>
          </div>
          <div>
            <div className="flex items-center gap-0.5 text-rose-600 dark:text-rose-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs font-medium text-zinc-800 dark:text-white mt-1">
              {STORE_STATS.totalReviews} review asli
            </p>
          </div>
        </div>
      </div>

      {/* Filter Segmented Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
        {gameFilters.map((tab) => {
          const isActive = selectedGameFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedGameFilter(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isActive
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white dark:bg-[#111115] text-zinc-800 dark:text-white border-zinc-200 dark:border-white/10 hover:border-rose-500/50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {/* Clean 2-Column Editorial Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReviews.map((rev) => (
          <article
            key={rev.id}
            className="p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-200 min-w-0">
                  <span className="font-semibold text-zinc-950 dark:text-white shrink-0">{rev.name}</span>
                  <span aria-hidden="true" className="text-zinc-400">·</span>
                  <span className="shrink-0 font-medium text-zinc-800 dark:text-white">{rev.game}</span>
                  <span aria-hidden="true" className="text-zinc-400">·</span>
                  <span className="truncate text-zinc-600 dark:text-zinc-300">{rev.item}</span>
                </div>

                <span className="font-mono text-xs font-bold text-zinc-950 dark:text-white shrink-0">
                  {rev.rating.toFixed(1)} <span className="text-rose-500">★</span>
                </span>
              </div>

              <p className="text-sm text-zinc-900 dark:text-white leading-relaxed">
                “{rev.comment}”
              </p>
            </div>

            <div className="text-xs flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-white/10">
              <span className="text-zinc-500 dark:text-zinc-400">{rev.timeAgo}</span>
              <span className="font-medium text-zinc-800 dark:text-white">
                {rev.verified ? 'Pembeli Asli' : 'Pembeli'}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
