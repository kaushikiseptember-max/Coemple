import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HomeHero } from './home/HomeHero';
import { ProblemSection } from './home/ProblemSection';
import { ProductOverview } from './home/ProductOverview';
import { OpportunityDiscovery } from './home/OpportunityDiscovery';
import { AISalesWorkflow } from './home/AISalesWorkflow';
import { HumanHandoff } from './home/HumanHandoff';
import { ConversationReport } from './home/ConversationReport';
import { AnalyticsPreview } from './home/AnalyticsPreview';
import { WorkforceSection } from './home/WorkforceSection';
import { RecruitmentPreview } from './home/RecruitmentPreview';
import { BeforeAfter } from './home/BeforeAfter';
import { AudienceSection } from './home/AudienceSection';
import { FinalCTA } from './home/FinalCTA';

export const LandingPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div className="bg-[#0B0B0D] text-[#F7F7F9]">
      <HomeHero />
      <ProblemSection />
      <ProductOverview />
      <OpportunityDiscovery />
      <AISalesWorkflow />
      <HumanHandoff />
      <ConversationReport />
      <AnalyticsPreview />
      <WorkforceSection />
      <RecruitmentPreview />
      <BeforeAfter />
      <AudienceSection />
      <FinalCTA />
    </div>
  );
};
