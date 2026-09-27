import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';

interface FinalCtaSectionProps {
  onScrollToForm: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onScrollToForm }) => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Subtle lavender radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#8F7CFF]/10 dark:bg-[#8F7CFF]/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] border border-[#8F7CFF]/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
            TAKE THE NEXT STEP
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF] leading-tight">
            Have a question? Start with a conversation.
          </h2>

          <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            Whether you're exploring CoEmple for the first time or already building with it, we're here to help you take the next step.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onScrollToForm}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#0B0B0D] dark:bg-[#8F7CFF] hover:bg-[#141417] dark:hover:bg-[#6F5CE7] transition-all shadow-md hover:shadow-lg cursor-pointer group"
          >
            <span>Contact CoEmple</span>
            <ArrowUp className="h-4 w-4 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <Link
            to="/features"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] hover:bg-[#F7F7F9] dark:hover:bg-[#1A1A1F] transition-colors"
          >
            <span>Explore Features</span>
            <ArrowRight className="h-4 w-4 text-[#8B8B95]" />
          </Link>
        </div>

        <div className="pt-6 text-xs text-[#8B8B95]">
          Protected by enterprise security • No spam • Dedicated specialist response
        </div>
      </div>
    </section>
  );
};
