import { Lead, Proposal, Report } from '../types';

/**
 * Trigger browser download for any string/blob content
 */
export function downloadFile(filename: string, content: string, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8;` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export filtered leads into standard CSV format
 */
export function exportLeadsToCSV(leads: Lead[]) {
  const headers = [
    'ID',
    'Contact Name',
    'Email',
    'Phone',
    'Company',
    'Industry',
    'Location',
    'Lead Score',
    'Buyer Intent',
    'Stage',
    'Budget',
    'Requirement',
    'Assigned Owner',
    'Last Activity',
  ];

  const escapeCSV = (val: any) => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((l) => [
    escapeCSV(l.id),
    escapeCSV(l.name),
    escapeCSV(l.contact.email),
    escapeCSV(l.contact.phone),
    escapeCSV(l.company.name),
    escapeCSV(l.company.industry),
    escapeCSV(l.location),
    escapeCSV(l.score),
    escapeCSV(l.intent),
    escapeCSV(l.stage),
    escapeCSV(l.budgetFormatted || l.budgetMax),
    escapeCSV(l.requirement),
    escapeCSV(l.ownerName || 'Unassigned'),
    escapeCSV(l.lastActivityAt),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  downloadFile(`coemple-leads-${dateStr}.csv`, csvContent, 'text/csv');
}

/**
 * Export full workspace state as JSON backup
 */
export function exportWorkspaceBackup(data: any) {
  const backupObject = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    source: 'CoEmple Business Growth & Workforce Intelligence',
    data,
  };
  const jsonStr = JSON.stringify(backupObject, null, 2);
  const dateStr = new Date().toISOString().split('T')[0];
  downloadFile(`coemple-backup-${dateStr}.json`, jsonStr, 'application/json');
}

/**
 * Trigger print dialog for proposal
 */
export function printDocument() {
  window.print();
}

/**
 * Download a formatted report text / csv
 */
export function downloadReportData(report: Report) {
  let content = `CoEmple Intelligence Report\n============================\n`;
  content += `Title: ${report.title}\n`;
  content += `Type: ${report.type}\n`;
  content += `Date: ${report.createdDate}\n`;
  content += `Prepared By: ${report.ownerName}\n\n`;
  content += `Executive Summary:\n${report.summaryText}\n\n`;
  content += `Key Performance Indicators:\n`;
  Object.entries(report.metricsSummary).forEach(([k, v]) => {
    content += `- ${k}: ${v}\n`;
  });

  const slug = report.title.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
  downloadFile(`${slug}-report.txt`, content, 'text/plain');
}

/**
 * Download invoice text document
 */
export function downloadInvoiceDoc(invoiceId: string, planName: string, amount: number) {
  const invoiceText = `
==================================================
           COEMPLE PLATFORM INVOICE
==================================================
Invoice Reference : ${invoiceId}
Date Generated    : ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
Workspace Account : Nova Digital Services (Owner: Alex Rivera)
Service Tier      : ${planName} Plan (Monthly Subscription)
Currency / Total  : INR ₹${amount.toLocaleString('en-IN')}
Payment Status    : PAID (Automated Stripe/Razorpay Settlement)

Breakdown:
1. Base Platform Workspace (Seats & AI Engine)  : Included
2. Discovery Signals & Monthly Credit Quota    : Included
3. Standard 24/7 SLA & Team Dashboards         : Included

Thank you for choosing CoEmple!
Support: contact@coemple.com | https://coemple.com
==================================================
`;
  downloadFile(`${invoiceId}.txt`, invoiceText.trim(), 'text/plain');
}
