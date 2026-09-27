import { ContactInquiry, InquiryFormData } from '../types/contact';

/**
 * Frontend-only Contact Service Abstraction.
 * Simulates asynchronous submission, generates fictional reference IDs (e.g., COE-48291),
 * and prepares for clean future backend REST/GraphQL integration (e.g. POST /api/contact).
 */
export const contactService = {
  async submitInquiry(data: InquiryFormData): Promise<ContactInquiry> {
    // Simulate network latency (850ms)
    await new Promise((resolve) => setTimeout(resolve, 850));

    // Generate fictional reference ID formatted as COE-XXXXX
    const randomCode = Math.floor(10000 + Math.random() * 90000);
    const referenceId = `COE-${randomCode}`;

    const inquiryRecord: ContactInquiry = {
      id: referenceId,
      name: data.name.trim(),
      email: data.email.trim(),
      company: data.company.trim(),
      phone: data.phone.trim() || undefined,
      companySize: data.companySize || undefined,
      industry: data.industry || undefined,
      enquiryType: data.enquiryType,
      helpWith: data.helpWith.trim() || undefined,
      preferredContact: data.preferredContact,
      message: data.message.trim(),
      createdAt: new Date().toISOString(),
      status: 'received',
    };

    // Store in session storage for demo persistence if needed
    try {
      const stored = sessionStorage.getItem('coemple_recent_inquiries');
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(inquiryRecord);
      sessionStorage.setItem('coemple_recent_inquiries', JSON.stringify(list.slice(0, 10)));
    } catch {
      // In case session storage is unavailable
    }

    return inquiryRecord;
  },
};
