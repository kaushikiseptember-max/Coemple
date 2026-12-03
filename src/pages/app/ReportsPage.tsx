import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { Report } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { formatDate } from '../../lib/utils';
import { downloadReportData } from '../../lib/exportUtils';
import {
  FileText,
  Download,
  Eye,
  Plus,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { reports, addReport, currentUser } = useAppStore();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  // New report form state
  const [newTitle, setNewTitle] = useState('Weekly Revenue & Qualification Brief');
  const reportTypes = [
    'Weekly sales report',
    'Customer requirement report',
    'Employee performance report',
    'Lead report',
  ] as const satisfies readonly Report['type'][];
  const [newType, setNewType] = useState<Report['type']>(reportTypes[0]);
  const [newSummary, setNewSummary] = useState(
    'Lead intake pace grew 22% this cycle with 4 new commercial proposals submitted. Discovery signals in retail and logistics exhibit higher conversion probability.'
  );

  const filterTypes = ['All Types', ...reportTypes];
  const [filterType, setFilterType] = useState('All Types');

  const filteredReports = reports.filter((r) => {
    if (filterType === 'All Types') return true;
    return r.type === filterType;
  });

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addReport({
      title: newTitle.trim(),
      type: newType,
      ownerName: currentUser.name,
      status: 'Ready',
      downloadFormat: 'PDF',
      summaryText: newSummary.trim(),
      metricsSummary: {
        'Qualified Pipeline': '₹18,50,000',
        'Conversion Velocity': '14.2 days',
        'AI Response Efficiency': '98.4%',
        'Closed Deals': '6 won',
      },
    });

    setIsGenerateModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Reports & Intelligence Library
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              {reports.length} Reports
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Automated intelligence briefs on deal velocity, team performance, and service demand clusters.
          </p>
        </div>

        <Button
          size="sm"
          variant="lavender"
          onClick={() => setIsGenerateModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Generate New Report
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        {filterTypes.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`rounded px-3 py-1.5 font-semibold transition-all whitespace-nowrap ${
              filterType === t
                ? 'bg-[#8F7CFF] text-white shadow-subtle'
                : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Reports Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-semibold">Report Title</th>
                <th className="py-3 pr-3 font-semibold">Type</th>
                <th className="py-3 pr-3 font-semibold">Created Date</th>
                <th className="py-3 pr-3 font-semibold">Owner</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 pr-3 font-semibold">Format</th>
                <th className="py-3 pr-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB]/60 dark:divide-[#27272F]/60">
              {filteredReports.map((rep) => (
                <tr
                  key={rep.id}
                  onClick={() => setSelectedReport(rep)}
                  className="hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60 cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-4 font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#8F7CFF]" />
                      <span>{rep.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-3 text-[#52525B] dark:text-[#A1A1AA]">
                    {rep.type}
                  </td>
                  <td className="py-3.5 pr-3 text-[#71717A] dark:text-[#A1A1AA]">
                    {formatDate(rep.createdDate)}
                  </td>
                  <td className="py-3.5 pr-3 text-[#52525B] dark:text-[#A1A1AA]">
                    {rep.ownerName}
                  </td>
                  <td className="py-3.5 pr-3">
                    <span className="rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-2 py-0.5 text-[10px] font-semibold">
                      {rep.status}
                    </span>
                  </td>
                  <td className="py-3.5 pr-3 font-mono text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                    {rep.downloadFormat}
                  </td>
                  <td className="py-3.5 pr-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => setSelectedReport(rep)}
                        title="View report"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => downloadReportData(rep)}
                        title="Download report file"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Report Preview Dialog */}
      {selectedReport && (
        <Dialog
          isOpen={!!selectedReport}
          onClose={() => setSelectedReport(null)}
          title={selectedReport.title}
          description={`Report generated on ${formatDate(selectedReport.createdDate)} by ${selectedReport.ownerName}`}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-4 text-[#52525B] dark:text-[#D4D4D8] leading-relaxed">
              {selectedReport.summaryText}
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9] uppercase text-[10px] tracking-wider">
                Key Performance Metrics
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(selectedReport.metricsSummary).map(([key, val]) => (
                  <div
                    key={key}
                    className="p-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417]"
                  >
                    <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">{key}</span>
                    <div className="text-base font-bold text-[#8F7CFF] mono-num mt-0.5">
                      {val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <Button size="sm" variant="outline" onClick={() => setSelectedReport(null)}>
                Close
              </Button>
              <Button
                size="sm"
                variant="lavender"
                onClick={() => downloadReportData(selectedReport)}
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Download Data File
              </Button>
            </div>
          </div>
        </Dialog>
      )}

      {/* Generate Report Dialog */}
      {isGenerateModalOpen && (
        <Dialog
          isOpen={isGenerateModalOpen}
          onClose={() => setIsGenerateModalOpen(false)}
          title="Generate Executive Intelligence Report"
          description="Synthesize pipeline velocity, customer demand, and workforce telemetry into a structured brief."
          maxWidth="md"
        >
          <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Report Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Report Category</label>
              <select
                value={newType}
                onChange={(e) => {
                  const selectedType = reportTypes.find((type) => type === e.target.value);
                  if (selectedType) setNewType(selectedType);
                }}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              >
                <option value="Weekly sales report">Weekly sales report</option>
                <option value="Customer requirement report">Customer requirement report</option>
                <option value="Employee performance report">Employee performance report</option>
                <option value="Lead report">Lead report</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Executive Summary Context</label>
              <textarea
                rows={3}
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] p-2.5 focus-ring leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <Button type="button" size="sm" variant="outline" onClick={() => setIsGenerateModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" variant="lavender" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                Generate & Save Brief
              </Button>
            </div>
          </form>
        </Dialog>
      )}
    </div>
  );
};
