import React from 'react';
import { Card } from '../../components/ui/Card';

// About Modular Components
import AboutHero from './about/AboutHero';
import ProblemSection from './about/ProblemSection';
import OpportunityPipeline from './about/OpportunityPipeline';
import ProductJourney from './about/ProductJourney';
import AICapabilities from './about/AICapabilities';
import OpportunityIntelligence from './about/OpportunityIntelligence';
import { ConversationSection, ReportSection } from './about/ConversationAndReport';
import AnalyticsPreview from './about/AnalyticsPreview';
import WorkforceIntelligence from './about/WorkforceIntelligence';
import { RecruitmentIntelligence } from './about/RecruitmentIntelligence';
import { BeforeAfterSlider } from './about/BeforeAfterSlider';
import { BusinessBenefits } from './about/BusinessBenefits';
import { HumanAISplit } from './about/HumanAISplit';
import { TrustAndSources } from './about/TrustAndSources';
import { AudienceAndUsage } from './about/AudienceAndUsage';
import { VisionAndPhilosophy } from './about/VisionAndPhilosophy';

export const AboutPage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO + SYSTEM MAP */}
      <AboutHero />

      {/* 2. THE PROBLEM */}
      <ProblemSection />

      {/* 3. COEMPLE ANSWER: PIPELINE */}
      <OpportunityPipeline />

      {/* 4. INTERACTIVE COEMPLE IN ACTION (7-Step Demo) */}
      <ProductJourney />

      {/* 5. AI CAPABILITIES (6 Interactive Tiles) */}
      <AICapabilities />

      {/* 6. OPPORTUNITY INTELLIGENCE (Funnel & Fit) */}
      <OpportunityIntelligence />

      {/* 7. REAL-TIME CUSTOMER CONVERSATIONS */}
      <ConversationSection />

      {/* 8. REPORT GENERATION STUDIO */}
      <ReportSection />

      {/* 9. ANALYTICS & REVENUE PROJECTIONS */}
      <AnalyticsPreview />

      {/* 10. WORKFORCE & EMPLOYEE INTELLIGENCE */}
      <WorkforceIntelligence />

      {/* 11. RECRUITMENT INTELLIGENCE & MATCHING */}
      <RecruitmentIntelligence />

      {/* 12. BEFORE / AFTER DRAGGABLE SLIDER */}
      <BeforeAfterSlider />

      {/* 13. BUSINESS BENEFITS */}
      <BusinessBenefits />

      {/* 14. HUMAN + AI SYMBIOSIS */}
      <HumanAISplit />

      {/* 15 & 16. TRUST, GOVERNANCE & DATA SOURCES */}
      <TrustAndSources />

      {/* 17 & 18. AUDIENCE & USAGE CREDITS */}
      <AudienceAndUsage />

      {/* 19, 20 & 21. PRODUCT PHILOSOPHY, ROADMAP & FINAL CTA */}
      <VisionAndPhilosophy />
    </div>
  );
};
export { ContactPage } from './contact/ContactPage';
