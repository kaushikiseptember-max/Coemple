import React, { useState, useRef } from 'react';
import { EnquiryType } from '../../../types/contact';
import { ContactHero } from './ContactHero';
import { ContactOptionsGrid } from './ContactOptionsGrid';
import { ContactFormSection } from './ContactFormSection';
import { ResponseTimelineSection } from './ResponseTimelineSection';
import { TrustSection } from './TrustSection';
import { EnterpriseSection } from './EnterpriseSection';
import { PartnershipSection } from './PartnershipSection';
import { ProductConnectionSection } from './ProductConnectionSection';
import { ContactFaqSection } from './ContactFaqSection';
import { FinalCtaSection } from './FinalCtaSection';

export const ContactPage: React.FC = () => {
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryType>('sales');
  const formRef = useRef<HTMLDivElement | null>(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const el = document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSelectEnquiry = (type: EnquiryType) => {
    setSelectedEnquiry(type);
  };

  const handleTileSelect = (type: EnquiryType) => {
    setSelectedEnquiry(type);
    scrollToForm();
  };

  return (
    <div className="overflow-x-hidden min-h-screen bg-[#F7F7F9] dark:bg-[#0B0B0D] text-[#0B0B0D] dark:text-[#F7F7F9]">
      {/* 1. HERO WITH INTERACTIVE COMMUNICATION NETWORK VISUAL */}
      <ContactHero
        onSelectEnquiry={handleSelectEnquiry}
        onScrollToForm={scrollToForm}
      />

      {/* 2. CONTACT OPTIONS ("HOW CAN WE HELP?" 4 TILES) */}
      <ContactOptionsGrid onSelectOption={handleTileSelect} />

      {/* 3. PRIMARY CONTACT FORM & CONTEXTUAL DIRECT CHANNELS */}
      <ContactFormSection
        selectedEnquiry={selectedEnquiry}
        onEnquiryChange={handleSelectEnquiry}
        formRef={formRef}
      />

      {/* 4. RESPONSE EXPECTATION TIMELINE ("WHAT HAPPENS NEXT?") */}
      <ResponseTimelineSection />

      {/* 5. TRUST / COMMUNICATION PRINCIPLES (RELEVANT, CONTEXTUAL, HUMAN) */}
      <TrustSection />

      {/* 6. ENTERPRISE ENQUIRY SECTION ("BUILDING SOMETHING BIGGER?") */}
      <EnterpriseSection
        onSelectEnterprise={handleSelectEnquiry}
        onScrollToForm={scrollToForm}
      />

      {/* 7. PARTNERSHIP SECTION ("BUILD WITH COEMPLE" & INTERCONNECTED NODES) */}
      <PartnershipSection
        onSelectPartnership={handleSelectEnquiry}
        onScrollToForm={scrollToForm}
      />

      {/* 8. CONTACT + PRODUCT CONNECTION CARDS ("NOT SURE WHERE TO START?") */}
      <ProductConnectionSection />

      {/* 9. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <ContactFaqSection />

      {/* 10. FINAL CTA WITH SUBTLE LAVENDER GLOW */}
      <FinalCtaSection onScrollToForm={scrollToForm} />
    </div>
  );
};

export default ContactPage;
