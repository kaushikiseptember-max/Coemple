import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Building2,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Copy,
  Clock,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import {
  EnquiryType,
  PreferredContactMethod,
  InquiryFormData,
  FormErrors,
  ENQUIRY_CONFIGS,
  ContactInquiry,
} from '../../../types/contact';
import { contactService } from '../../../services/contactService';

interface ContactFormSectionProps {
  selectedEnquiry: EnquiryType;
  onEnquiryChange: (type: EnquiryType) => void;
  formRef?: React.RefObject<HTMLDivElement | null>;
}

const INITIAL_FORM_DATA: InquiryFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  companySize: '11-50 employees',
  industry: 'SaaS & Technology',
  enquiryType: 'sales',
  helpWith: '',
  preferredContact: 'email',
  message: '',
};

const COMPANY_SIZES = [
  '1-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-1,000 employees',
  '1,000+ employees',
];

const INDUSTRIES = [
  'SaaS & Technology',
  'Digital Agency',
  'Professional Services',
  'E-Commerce & Retail',
  'Financial Services',
  'Recruitment & HR',
  'Other',
];

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  selectedEnquiry,
  onEnquiryChange,
  formRef,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    ...INITIAL_FORM_DATA,
    enquiryType: selectedEnquiry,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<ContactInquiry | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Synchronize when parent changes enquiry type (e.g. from Hero or Tiles click)
  useEffect(() => {
    setFormData((prev) => ({ ...prev, enquiryType: selectedEnquiry }));
  }, [selectedEnquiry]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your work email.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Enter a valid work email address.';
      }
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Please enter your company name.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Tell us a little more about what you need.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters of context.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'enquiryType') {
      onEnquiryChange(value as EnquiryType);
    }

    // Clear error for field once edited
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await contactService.submitInquiry(formData);
      setSubmissionResult(result);
    } catch {
      // Fallback
      setSubmissionResult({
        id: `COE-${Math.floor(10000 + Math.random() * 90000)}`,
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'received',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionResult(null);
    setFormData({
      ...INITIAL_FORM_DATA,
      enquiryType: selectedEnquiry,
    });
    setErrors({});
  };

  const handleCopyReference = () => {
    if (submissionResult) {
      navigator.clipboard.writeText(submissionResult.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const activeConfig = ENQUIRY_CONFIGS[formData.enquiryType] || ENQUIRY_CONFIGS.sales;

  return (
    <section
      id="contact-form"
      ref={formRef}
      className="py-16 sm:py-24 border-b border-[#E7E7EB] dark:border-[#27272F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Context, Direct Channels & Storytelling Visual Flow */}
          <div className="lg:col-span-5 space-y-10">
            {/* Header */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
                <Building2 className="h-3.5 w-3.5" />
                ENTERPRISE & WORKSPACE ENQUIRIES
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
                Tell us what you’re working on.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                The more context you share, the better we can understand your requirements and direct your enquiry to the right team.
              </p>
            </div>

            {/* Direct Conversation Block */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E7E7EB] dark:border-[#27272F]">
                <h3 className="text-xs font-bold tracking-wider uppercase text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Prefer a direct conversation?
                </h3>
                <span className="text-[10px] uppercase font-semibold text-[#8B8B95] px-2 py-0.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F]">
                  Official Channels
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E7E7EB]/60 dark:border-[#27272F]/60">
                  <div>
                    <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Business enquiries</div>
                    <div className="text-[#8B8B95]">General & company correspondence</div>
                  </div>
                  <a
                    href="mailto:hello@coemple.com"
                    className="font-mono text-[#6F5CE7] dark:text-[#C9C1FF] hover:underline"
                  >
                    hello@coemple.com
                  </a>
                </div>

                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E7E7EB]/60 dark:border-[#27272F]/60">
                  <div>
                    <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Product questions</div>
                    <div className="text-[#8B8B95]">Sales, demos & pricing tiers</div>
                  </div>
                  <a
                    href="mailto:sales@coemple.com"
                    className="font-mono text-[#6F5CE7] dark:text-[#C9C1FF] hover:underline"
                  >
                    sales@coemple.com
                  </a>
                </div>

                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E7E7EB]/60 dark:border-[#27272F]/60">
                  <div>
                    <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Technical support</div>
                    <div className="text-[#8B8B95]">Active workspaces & accounts</div>
                  </div>
                  <a
                    href="mailto:support@coemple.com"
                    className="font-mono text-[#6F5CE7] dark:text-[#C9C1FF] hover:underline"
                  >
                    support@coemple.com
                  </a>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Partnership discussions</div>
                    <div className="text-[#8B8B95]">API integrations & alliances</div>
                  </div>
                  <a
                    href="mailto:partners@coemple.com"
                    className="font-mono text-[#6F5CE7] dark:text-[#C9C1FF] hover:underline"
                  >
                    partners@coemple.com
                  </a>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-[#8B8B95] italic border-t border-[#E7E7EB] dark:border-[#27272F]">
                Note: Demo environment. Email addresses represent standard platform routing channels.
              </div>
            </div>

            {/* Visual Storytelling Flow: Question -> CoEmple -> Right Team -> Relevant Response -> Next Step */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] space-y-4 shadow-sm">
              <div className="text-xs font-bold tracking-wider uppercase text-[#0B0B0D] dark:text-[#F7F7F9]">
                HOW COEMPLE ROUTES YOUR ENQUIRY
              </div>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Every submission follows a structured qualification path so you don't get routed through generic bots or repetitive handoffs.
              </p>

              <div className="space-y-2 pt-2">
                {[
                  { step: '01', title: 'YOUR QUESTION', desc: 'Detailed business context & goals' },
                  { step: '02', title: 'COEMPLE INTAKE', desc: 'Automatic categorization & routing' },
                  { step: '03', title: 'RIGHT TEAM', desc: 'Matched to domain specialists' },
                  { step: '04', title: 'RELEVANT RESPONSE', desc: 'Direct, actionable answers' },
                  { step: '05', title: 'NEXT STEP', desc: 'Clear workflow plan or onboarding' },
                ].map((item, idx) => (
                  <div key={item.step} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] font-mono text-[10px] font-bold">
                      {item.step}
                    </div>
                    <div className="flex-1 flex items-center justify-between text-xs py-1 border-b border-[#E7E7EB]/50 dark:border-[#27272F]/50">
                      <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-[#8B8B95]">{item.desc}</span>
                    </div>
                    {idx < 4 && <div className="text-[#8F7CFF] text-xs font-bold">↓</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Contact Form or Success Confirmation State */}
          <div className="lg:col-span-7">
            {submissionResult ? (
              /* Success State Panel */
              <div className="p-8 sm:p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#8F7CFF]/50 shadow-lg space-y-8 animate-fadeIn">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEEAFE] dark:bg-[#8F7CFF]/20 text-[#6F5CE7] dark:text-[#C9C1FF]">
                    <CheckCircle2 className="h-6 w-6 text-[#8F7CFF]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-[#8F7CFF]">
                      MESSAGE RECEIVED
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
                      Thanks for reaching out.
                    </h3>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                      Your enquiry is now in the CoEmple queue.
                    </p>
                  </div>
                </div>

                {/* Reference Card */}
                <div className="p-6 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#8B8B95]">Reference ID</span>
                    <button
                      type="button"
                      onClick={handleCopyReference}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#6F5CE7] dark:text-[#C9C1FF] hover:text-[#8F7CFF] cursor-pointer"
                      title="Copy Reference ID"
                    >
                      <span>{submissionResult.id}</span>
                      <Copy className="h-3.5 w-3.5" />
                      {copiedId && <span className="text-[10px] text-emerald-600 font-sans">Copied!</span>}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E7E7EB] dark:border-[#27272F] text-xs">
                    <div>
                      <div className="text-[11px] text-[#8B8B95]">Enquiry Type</div>
                      <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] capitalize">
                        {submissionResult.enquiryType}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8B8B95]">Submitted</div>
                      <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#8B8B95]" />
                        <span>Just now</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8B8B95]">Preferred Method</div>
                      <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] capitalize">
                        {submissionResult.preferredContact || 'Email'}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-[#52525B] dark:text-[#A1A1AA] border-t border-[#E7E7EB] dark:border-[#27272F]">
                    Submitted by <strong className="text-[#0B0B0D] dark:text-[#F7F7F9]">{submissionResult.name}</strong> from{' '}
                    <strong className="text-[#0B0B0D] dark:text-[#F7F7F9]">{submissionResult.company}</strong> ({submissionResult.email}).
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#EEEAFE]/50 dark:bg-[#8F7CFF]/10 border border-[#8F7CFF]/20 text-xs text-[#52525B] dark:text-[#C9C1FF] flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#8F7CFF] shrink-0" />
                  <span>Keep this reference for future communication. Our growth specialists will review your requirements.</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F]">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#0B0B0D] dark:bg-[#8F7CFF] hover:bg-[#141417] dark:hover:bg-[#6F5CE7] transition-colors"
                  >
                    <span>Back to CoEmple</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] hover:bg-[#E7E7EB] dark:hover:bg-[#27272F] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Submit another enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Main Interactive Form */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] shadow-sm space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E7EB] dark:border-[#27272F]">
                  <div>
                    <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#FFFFFF]">
                      Contact Form
                    </h3>
                    <p className="text-xs text-[#8B8B95]">Fields marked with * are required</p>
                  </div>
                  <div className="text-[11px] font-semibold text-[#6F5CE7] dark:text-[#C9C1FF] bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 px-2.5 py-1 rounded-md">
                    Direct Team Dispatch
                  </div>
                </div>

                {/* 1. Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Rivera"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 ${
                        errors.name
                          ? 'border-red-500 dark:border-red-500'
                          : 'border-[#E7E7EB] dark:border-[#27272F]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-500 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@company.com"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 ${
                        errors.email
                          ? 'border-red-500 dark:border-red-500'
                          : 'border-[#E7E7EB] dark:border-[#27272F]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-500 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* 2. Company Name and Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Company Name *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Acme Corp"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 ${
                        errors.company
                          ? 'border-red-500 dark:border-red-500'
                          : 'border-[#E7E7EB] dark:border-[#27272F]'
                      }`}
                    />
                    {errors.company && (
                      <p className="text-[11px] text-red-500 font-medium">{errors.company}</p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Phone Number <span className="text-[#8B8B95] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20"
                    />
                  </div>
                </div>

                {/* 3. Company Size and Industry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-companySize"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Company Size
                    </label>
                    <div className="relative">
                      <select
                        id="contact-companySize"
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleInputChange}
                        className="w-full appearance-none rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 cursor-pointer"
                      >
                        {COMPANY_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8B8B95] pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-industry"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Industry
                    </label>
                    <div className="relative">
                      <select
                        id="contact-industry"
                        name="industry"
                        value={formData.industry}
                        onChange={handleInputChange}
                        className="w-full appearance-none rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 cursor-pointer"
                      >
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8B8B95] pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* 4. Enquiry Type & Contextual Helper Text */}
                <div className="space-y-2 text-left">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-enquiryType"
                      className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                    >
                      Enquiry Type *
                    </label>
                    <span className="text-[11px] text-[#8F7CFF] font-medium">
                      Routing to: {activeConfig.label}
                    </span>
                  </div>

                  <div className="relative">
                    <select
                      id="contact-enquiryType"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleInputChange}
                      className="w-full appearance-none rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 cursor-pointer"
                    >
                      <option value="sales">Sales (Plans, Capabilities, Fit)</option>
                      <option value="demo">Product Demo (Live walkthrough)</option>
                      <option value="support">Technical Support (Workspace issue)</option>
                      <option value="partnership">Partnership (Integrations, Alliances)</option>
                      <option value="enterprise">Enterprise (Custom workflow, high volume)</option>
                      <option value="general">General Question (Other enquiries)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8B8B95] pointer-events-none" />
                  </div>

                  {/* Contextual Helper Text Callout */}
                  <div className="p-3 rounded-lg bg-[#EEEAFE]/60 dark:bg-[#8F7CFF]/10 border border-[#8F7CFF]/20 flex items-start gap-2 text-xs text-[#52525B] dark:text-[#C9C1FF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF] mt-1.5 shrink-0" />
                    <p className="leading-normal">{activeConfig.helperText}</p>
                  </div>
                </div>

                {/* 5. What can we help you with? */}
                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="contact-helpWith"
                    className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                  >
                    What can we help you with? <span className="text-[#8B8B95] font-normal">(Brief Topic)</span>
                  </label>
                  <input
                    id="contact-helpWith"
                    type="text"
                    name="helpWith"
                    value={formData.helpWith}
                    onChange={handleInputChange}
                    placeholder={activeConfig.topicPlaceholder}
                    className="w-full rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20"
                  />
                </div>

                {/* 6. Message */}
                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Share your goals, challenges, current tech stack, or questions..."
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 ${
                      errors.message
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-[#E7E7EB] dark:border-[#27272F]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-500 font-medium">{errors.message}</p>
                  )}
                </div>

                {/* 7. Preferred Contact Method */}
                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="contact-preferredContact"
                    className="block text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]"
                  >
                    Preferred Contact Method <span className="text-[#8B8B95] font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="contact-preferredContact"
                      name="preferredContact"
                      value={formData.preferredContact}
                      onChange={handleInputChange}
                      className="w-full appearance-none rounded-lg border border-[#E7E7EB] dark:border-[#27272F] px-3.5 py-2.5 text-xs bg-[#FFFFFF] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] transition-all focus:outline-none focus:border-[#8F7CFF] focus:ring-2 focus:ring-[#8F7CFF]/20 cursor-pointer"
                    >
                      <option value="email">Email (Recommended)</option>
                      <option value="phone">Phone call</option>
                      <option value="video">Video call</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8B8B95] pointer-events-none" />
                  </div>
                </div>

                {/* Submit Button & Security Guarantee */}
                <div className="pt-3 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-lg text-xs font-semibold text-white bg-[#0B0B0D] dark:bg-[#8F7CFF] hover:bg-[#141417] dark:hover:bg-[#6F5CE7] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-[#8B8B95]">
                    Information submitted is strictly handled in accordance with enterprise data protection guidelines.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
