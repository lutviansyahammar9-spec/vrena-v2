import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export interface SliderSlide {
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
}

export const HOME_SLIDER_SLOTS: SliderSlide[] = [
  {
    id: 'slide-1212-sale',
    imageUrl: '/assets/aistudio/file_00000000cad48207a83de3b1efc581a8_6ec9447b.png',
    alt: 'Promo 12.12 Big Sale Vrena Store 1 sampai 31 Desember',
    title: 'Promo 12.12 Big Sale · 1 – 31 Desember',
  },
  {
    id: 'slide-qris',
    imageUrl: '/assets/aistudio/file_00000000b83082118be1957072b3e240_52f12ee6.png',
    alt: 'Top Up Game Lebih Praktis Bisa Pakai QRIS di Vrena Store',
    title: 'Top Up Lebih Praktis Pakai QRIS',
  },
  {
    id: 'slide-roblox',
    imageUrl: '/assets/aistudio/file_00000000205482078d4e08be2afedee5_abc6e899.png',
    alt: 'Top Up Roblox Lebih Praktis Cuma Pakai Username',
    title: 'Top Up Roblox Cuma Pakai Username',
  },
];

export const HomeBannerSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HOME_SLIDER_SLOTS.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const timer = setInterval(goToNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  };

  return (
    <section
      aria-label="Banner Promo Utama"
      className="pt-5 sm:pt-6 pb-2 max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div
        tabIndex={0}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        className="group relative w-full aspect-video rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-[#111115] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 select-none"
      >
        {/* Sliding 16:9 Full-Bleed Track */}
        <div
          className="flex w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {HOME_SLIDER_SLOTS.map((slide, idx) => {
            const hasFailed = failedSlides[slide.id] || !slide.imageUrl;

            return (
              <div
                key={slide.id}
                className="w-full h-full shrink-0 relative bg-[#111115]"
                aria-hidden={activeIndex !== idx}
              >
                {hasFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141418] to-[#09090B]">
                    <div className="w-12 h-12 rounded-xl bg-rose-600/15 text-rose-500 flex items-center justify-center mb-3">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <p className="font-display font-bold text-base sm:text-lg text-white">
                      {slide.title}
                    </p>
                    <p className="font-mono text-xs text-zinc-400 mt-1">
                      Slot Gambar #{idx + 1} · 1920 × 1080 px (16:9)
                    </p>
                  </div>
                ) : (
                  <img
                    src={slide.imageUrl}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover object-center block"
                    draggable={false}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Previous / Next Arrow Controls */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Slide sebelumnya"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-rose-600 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Slide berikutnya"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-rose-600 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom Dot Indicators */}
        {totalSlides > 1 && (
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
            {HOME_SLIDER_SLOTS.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Pilih slide ${idx + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'w-6 bg-rose-500'
                      : 'w-2 bg-white/55 hover:bg-white'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
