import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { FadeIn, HomeSection } from './shared';

export const FinalCTA: React.FC = () => {
  const scrollToOverview = () => {
    document.getElementById('product-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <HomeSection id="final-cta" className="py-20 sm:pb-28">
      <FadeIn className="rounded-2xl border border-[#27272F] bg-[#141417] px-6 py-12 sm:px-12 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Give your business more leverage.
        </h2>
        <p className="mt-4 mx-auto max-w-xl text-sm text-[#A1A1AA] leading-relaxed">
          Discover better opportunities, automate repetitive work and give your team better information — all from one connected workspace.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            size="lg"
            variant="lavender"
            onClick={scrollToOverview}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore CoEmple
          </Button>
          <Link to="/pricing">
            <Button size="lg" variant="outline" className="border-[#3F3F4E] text-white hover:bg-[#1A1A1F]">
              See Pricing
            </Button>
          </Link>
        </div>
      </FadeIn>
    </HomeSection>
  );
};
