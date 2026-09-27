import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { HeroHeadline } from './HeroHeadline';
import { HeroDashboard } from './HeroDashboard';

export const HomeHero: React.FC = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden home-hero-canvas">
      <div className="home-hero-noise" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <HeroHeadline />

        <div className="mx-auto mt-6 max-w-xl space-y-3">
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            CoEmple helps businesses discover opportunities, qualify prospects, automate repetitive sales work, organize customer intelligence and understand the people driving growth.
          </p>
          <p className="text-sm text-[#71717A] leading-relaxed">
            From the first signal to the final outcome, CoEmple connects the work that moves a business forward.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            size="lg"
            variant="lavender"
            onClick={() => scrollToSection('product-overview')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore CoEmple
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-[#3F3F4E] text-white hover:bg-[#1A1A1F]"
            onClick={() => scrollToSection('product-workflow')}
          >
            See how it works
          </Button>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
};
