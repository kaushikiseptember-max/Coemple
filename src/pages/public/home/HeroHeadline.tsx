import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface HeadlineSlide {
  id: string;
  main: string;
  accent: string;
}

export const HEADLINE_SLIDES: HeadlineSlide[] = [
  {
    id: 'growth-team',
    main: 'YOUR BUSINESS GROWTH TEAM,',
    accent: 'powered by intelligence.',
  },
  {
    id: 'pipeline',
    main: 'DISCOVER HIGH-VALUE PIPELINES,',
    accent: 'close deals faster.',
  },
  {
    id: 'workforce',
    main: 'AUTONOMOUS SALES WORKFORCE,',
    accent: 'scale revenue 24/7.',
  },
  {
    id: 'intelligence',
    main: 'DEEP CUSTOMER SIGNALS,',
    accent: 'convert intelligence to growth.',
  },
];

const SLIDE_DURATION = 4200; // 4.2 seconds per slide

export const HeroHeadline: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic slideshow timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HEADLINE_SLIDES.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HEADLINE_SLIDES[currentIndex];

  /**
   * Renders text where each character slides in one by one from left to right.
   * Words are grouped in nowrap spans so lines never wrap awkwardly mid-word on mobile.
   */
  const renderCharacterSlide = (
    text: string,
    charDelayOffset: number,
    textClassName: string
  ) => {
    const words = text.split(' ');

    return (
      <span className={`inline-flex flex-wrap justify-center items-center ${textClassName}`}>
        {words.map((word, wordIdx) => {
          // Calculate character offset before this word for smooth continuous cascade
          const charsBeforeWord =
            words.slice(0, wordIdx).reduce((acc, w) => acc + w.length + 1, 0);

          return (
            <span key={wordIdx} className="inline-flex whitespace-nowrap">
              {Array.from(word).map((char, charIdx) => {
                const charDelay = charDelayOffset + (charsBeforeWord + charIdx) * 0.022;

                return (
                  <motion.span
                    key={charIdx}
                    initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.32,
                      delay: charDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                );
              })}
              {wordIdx < words.length - 1 && (
                <span className="inline-block">&nbsp;</span>
              )}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Fixed min-height ensures content below never shifts or jumps during slide transitions */}
      <div className="relative min-h-[7.8rem] xs:min-h-[8.5rem] sm:min-h-[10rem] lg:min-h-[12rem] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: 70, filter: 'blur(8px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full text-center"
          >
            <h1 className="text-[1.65rem] xs:text-[1.85rem] sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#F7F7F9] leading-[1.15] text-balance">
              {/* Main Headline (Line 1) */}
              <div className="block">
                {renderCharacterSlide(currentSlide.main, 0.05, 'text-[#F7F7F9]')}
              </div>

              {/* Accent Headline (Line 2 with glow pill) */}
              <div className="block mt-1 sm:mt-2.5">
                <span className="relative inline-block align-bottom px-2 sm:px-3 py-0.5">
                  <span
                    aria-hidden="true"
                    className="hero-accent-glow absolute inset-0 rounded-md pointer-events-none"
                  />
                  <span className="relative z-10">
                    {renderCharacterSlide(
                      currentSlide.accent,
                      0.35, // starts right as line 1 is flowing
                      'text-[#C9C1FF]'
                    )}
                  </span>
                </span>
              </div>
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation & Progress Indicators */}
      <div className="flex items-center justify-center gap-2 mt-3 sm:mt-4">
        {HEADLINE_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.main} ${slide.accent}`}
              className="group relative h-1.5 rounded-full overflow-hidden transition-all duration-300 focus-ring cursor-pointer"
              style={{ width: isActive ? '32px' : '10px' }}
            >
              <span
                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#6F5CE7]/40'
                    : 'bg-[#27272F] group-hover:bg-[#3F3F4E]'
                }`}
              />
              {isActive && !isPaused && (
                <motion.span
                  key={`progress-${idx}`}
                  className="absolute inset-0 bg-[#8F7CFF] origin-left rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
