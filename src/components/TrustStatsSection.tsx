import React from 'react';
import { STORE_STATS } from '../data/reviews';

export const TrustStatsSection: React.FC = () => {
  const stats = [
    { label: 'Total Order Kelar', value: STORE_STATS.totalOrders, note: 'Sejak awal buka' },
    { label: 'Customer Langganan', value: STORE_STATS.repeatCustomers, note: 'Rajin repeat order' },
    { label: 'Rating Asli Pembeli', value: `${STORE_STATS.overallRating} / ${STORE_STATS.maxRating}`, note: `${STORE_STATS.totalReviews} review real` },
    { label: 'Proses Kirim Kilat', value: STORE_STATS.avgProcessingTime, note: 'Auto masuk 24 jam nonstop' },
  ];

  return (
    <section className="py-8 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-white/10">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6">
              <p className="text-xs text-zinc-900 dark:text-white font-semibold">
                {stat.label}
              </p>
              <div className="font-mono font-bold text-2xl sm:text-3xl tracking-tight text-zinc-950 dark:text-white mt-1.5">
                {stat.value}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-200 mt-1">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
