import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Check, ArrowRight, ArrowLeft, Building2, Target, Users, Zap, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, leads } = useAppStore();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    businessName: currentUser.workspaceName || 'Nova Digital Growth',
    industry: 'Digital Agency & Web Solutions',
    businessSize: '10–25 employees',
    location: 'Delhi NCR, India',
    website: 'https://novadigital.in',

    // Step 2
    offerings: ['Custom Web Development', 'Shopify & E-Commerce', 'B2B Web Portals'],
    pricingRange: '₹50,000 – ₹2,50,000',
    targetAudience: 'Growing D2C Retailers, B2B Manufacturers & Startups',

    // Step 3
    targetIndustry: 'Retail & E-commerce, Logistics, Healthcare',
    targetGeography: 'Delhi NCR, Bangalore, Mumbai',
    decisionMaker: 'Founders, Managing Directors, CTOs',
    budgetRange: '₹60,000 – ₹1,50,000',

    // Step 4
    growthGoals: [
      'Get more pre-qualified leads',
      'Automate WhatsApp & Email conversations',
      'Generate structured milestone proposals',
    ],
  });

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      navigate('/app/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const toggleOffering = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      offerings: prev.offerings.includes(item)
        ? prev.offerings.filter((i) => i !== item)
        : [...prev.offerings, item],
    }));
  };

  const toggleGoal = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      growthGoals: prev.growthGoals.includes(item)
        ? prev.growthGoals.filter((i) => i !== item)
        : [...prev.growthGoals, item],
    }));
  };

  const stepsList = [
    { num: 1, title: 'Business Profile' },
    { num: 2, title: 'Offerings & Pricing' },
    { num: 3, title: 'Target Market' },
    { num: 4, title: 'Growth Goals' },
    { num: 5, title: 'Ready' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 bg-[#F7F7F9] dark:bg-[#0B0B0D]">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress Bar & Header */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="CoEmple" className="h-9 w-9 object-contain" />
            <span className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              CoEmple Setup
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {stepsList.map((s) => (
              <div
                key={s.num}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  step === s.num
                    ? 'w-6 bg-[#8F7CFF]'
                    : step > s.num
                    ? 'w-3 bg-[#8F7CFF]/50'
                    : 'w-3 bg-[#E7E7EB] dark:bg-[#27272F]'
                )}
              />
            ))}
          </div>
        </div>

        {/* Step Card */}
        <Card className="p-6 sm:p-8 space-y-6 shadow-modal">
          {/* STEP 1: Tell us about your business */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Step 1 of 5
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
                  Tell us about your business
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  This establishes your company baseline for AI discovery scans.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Business Size
                  </label>
                  <select
                    value={formData.businessSize}
                    onChange={(e) => setFormData({ ...formData, businessSize: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  >
                    <option value="1–5 employees">1–5 employees</option>
                    <option value="5–15 employees">5–15 employees</option>
                    <option value="15–50 employees">15–50 employees</option>
                    <option value="50+ employees">50+ employees</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Website
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: What do you sell? */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Step 2 of 5
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
                  What services or products do you offer?
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  CoEmple uses your offerings to match buyer requirements automatically.
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Select Key Services
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Custom Web Development',
                    'Shopify & E-Commerce',
                    'B2B Web Portals',
                    'Mobile App Development',
                    'UI/UX Design Systems',
                    'SEO & Growth Marketing',
                  ].map((service) => {
                    const isSelected = formData.offerings.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleOffering(service)}
                        className={cn(
                          'p-3 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between',
                          isSelected
                            ? 'border-[#8F7CFF] bg-[#EEEAFE]/60 text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]'
                            : 'border-[#E7E7EB] dark:border-[#27272F] text-[#52525B] dark:text-[#A1A1AA] hover:border-[#DDD6FE]'
                        )}
                      >
                        <span>{service}</span>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      Average Project Pricing
                    </label>
                    <input
                      type="text"
                      value={formData.pricingRange}
                      onChange={(e) => setFormData({ ...formData, pricingRange: e.target.value })}
                      className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      Target Buyer Persona
                    </label>
                    <input
                      type="text"
                      value={formData.targetAudience}
                      onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                      className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Who are you trying to reach? */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Step 3 of 5
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
                  Who are you trying to reach?
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  Configure your primary market parameters for Discovery queries.
                </p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Target Industries
                  </label>
                  <input
                    type="text"
                    value={formData.targetIndustry}
                    onChange={(e) => setFormData({ ...formData, targetIndustry: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      Geographic Focus
                    </label>
                    <input
                      type="text"
                      value={formData.targetGeography}
                      onChange={(e) => setFormData({ ...formData, targetGeography: e.target.value })}
                      className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      Decision Maker Roles
                    </label>
                    <input
                      type="text"
                      value={formData.decisionMaker}
                      onChange={(e) => setFormData({ ...formData, decisionMaker: e.target.value })}
                      className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    Target Deal Budget Range
                  </label>
                  <input
                    type="text"
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Choose your growth goal */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Step 4 of 5
                </span>
                <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
                  Choose your primary growth goals
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  CoEmple tailors dashboard widgets and AI prompts based on your milestones.
                </p>
              </div>

              <div className="space-y-2">
                {[
                  'Get more pre-qualified leads',
                  'Automate WhatsApp & Email conversations',
                  'Generate structured milestone proposals',
                  'Increase proposal-to-win conversion rate',
                  'Manage employee sales quotas and workloads',
                  'Hire technical and sales team members',
                ].map((goal) => {
                  const isSelected = formData.growthGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal)}
                      className={cn(
                        'w-full p-3 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between',
                        isSelected
                          ? 'border-[#8F7CFF] bg-[#EEEAFE]/60 text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]'
                          : 'border-[#E7E7EB] dark:border-[#27272F] text-[#52525B] dark:text-[#A1A1AA] hover:border-[#DDD6FE]'
                      )}
                    >
                      <span>{goal}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Workspace Ready */}
          {step === 5 && (
            <div className="space-y-6 text-center py-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF]">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Workspace configuration complete
                </h2>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] max-w-sm mx-auto">
                  Your AI growth engine is primed with realistic discovery models and ready for active opportunity tracking.
                </p>
              </div>

              <div className="rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] p-4 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#71717A] dark:text-[#A1A1AA]">Organization:</span>
                  <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{formData.businessName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#71717A] dark:text-[#A1A1AA]">Core Services:</span>
                  <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{formData.offerings.slice(0, 2).join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#71717A] dark:text-[#A1A1AA]">Initial Opportunities:</span>
                  <span className="font-semibold text-[#8F7CFF]">284 Delhi Matches Available</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer Controls */}
          <div className="flex items-center justify-between border-t border-[#E7E7EB] dark:border-[#27272F] pt-4">
            {step > 1 ? (
              <Button size="sm" variant="outline" onClick={handleBack} leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
                Back
              </Button>
            ) : (
              <div />
            )}

            <Button
              size="sm"
              variant="lavender"
              onClick={handleNext}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              {step === 5 ? 'Open Dashboard' : 'Continue'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
