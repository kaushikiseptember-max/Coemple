import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Dialog } from '../../components/ui/Dialog';
import { exportWorkspaceBackup } from '../../lib/exportUtils';
import { checkGeminiStatus } from '../../services/aiChatService';
import {
  User,
  Building2,
  Link as LinkIcon,
  Shield,
  Sliders,
  Database,
  Download,
  Upload,
  RefreshCw,
  Key,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const store = useAppStore();
  const {
    currentUser,
    employees,
    customGeminiApiKey,
    setCustomGeminiApiKey,
    restoreWorkspaceData,
    resetAllData,
  } = store;

  const [activeTab, setActiveTab] = useState('profile');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // AI Configuration State
  const [handoffThreshold, setHandoffThreshold] = useState(85);
  const [aiTone, setAiTone] = useState('professional');
  const [apiKeyInput, setApiKeyInput] = useState(customGeminiApiKey || '');
  const [apiStatus, setApiStatus] = useState<{ testing?: boolean; success?: boolean; message?: string } | null>(null);

  // Reset Modal State
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const handleTestKey = async () => {
    setApiStatus({ testing: true });
    // temporarily save to store for testing
    setCustomGeminiApiKey(apiKeyInput.trim());
    const res = await checkGeminiStatus();
    setApiStatus({ testing: false, success: res.success, message: res.message });
  };

  const handleSaveApiKey = () => {
    setCustomGeminiApiKey(apiKeyInput.trim());
    showSuccess('Gemini API key saved to local workspace.');
  };

  const handleExportBackup = () => {
    exportWorkspaceBackup({
      currentUser: store.currentUser,
      companies: store.companies,
      contacts: store.contacts,
      leads: store.leads,
      conversations: store.conversations,
      proposals: store.proposals,
      employees: store.employees,
      reports: store.reports,
      subscription: store.subscription,
      creditBalance: store.creditBalance,
    });
    showSuccess('Full workspace backup JSON downloaded.');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        const ok = restoreWorkspaceData(json);
        if (ok) {
          showSuccess('Workspace data successfully restored from backup.');
        } else {
          alert('Invalid backup file format.');
        }
      } catch {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    resetAllData();
    setIsResetConfirmOpen(false);
    showSuccess('Workspace reset to factory demo data.');
  };

  // Mock Integrations State
  const [integrations, setIntegrations] = useState([
    { name: 'Google Search & Web Signals', category: 'Discovery', connected: true },
    { name: 'WhatsApp Business API', category: 'Messaging', connected: true },
    { name: 'Corporate Email (SMTP/IMAP)', category: 'Email', connected: true },
    { name: 'HubSpot / Salesforce CRM', category: 'CRM', connected: false },
    { name: 'Google Calendar / Calendly', category: 'Scheduling', connected: true },
  ]);

  const toggleIntegration = (idx: number) => {
    setIntegrations((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, connected: !item.connected } : item))
    );
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'business', label: 'Business Profile', icon: <Building2 className="w-3.5 h-3.5" /> },
    { id: 'ai', label: 'AI & API Key', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'data', label: 'Data & Backup', icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'integrations', label: 'Integrations', icon: <LinkIcon className="w-3.5 h-3.5" /> },
    { id: 'team', label: 'Team & RBAC', icon: <Shield className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          Workspace Settings & AI Preferences
        </h1>
        <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
          Configure account credentials, commercial parameters, AI qualification thresholds, and team permissions.
        </p>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-lg bg-[#EBF7F0] border border-[#C6EAD7] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:border-[rgba(45,155,104,0.3)] dark:text-[#4ADE80] text-xs font-semibold animate-in fade-in flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <Card className="p-6 space-y-5">
          <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">Personal Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Full Name</label>
              <input
                type="text"
                defaultValue={currentUser.name}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Work Email</label>
              <input
                type="email"
                defaultValue={currentUser.email}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Assigned Role</label>
              <input
                type="text"
                disabled
                defaultValue={currentUser.role.toUpperCase()}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#22222A] px-3 py-2 text-[#71717A]"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Timezone</label>
              <input
                type="text"
                defaultValue="Asia/Kolkata (IST - UTC+5:30)"
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <Button size="sm" variant="lavender" onClick={() => alert('Profile settings saved.')}>
              Save Profile
            </Button>
          </div>
        </Card>
      )}

      {/* Business Tab */}
      {activeTab === 'business' && (
        <Card className="p-6 space-y-5">
          <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">Business Parameters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Organization Name</label>
              <input
                type="text"
                defaultValue={currentUser.workspaceName}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Category</label>
              <input
                type="text"
                defaultValue={currentUser.workspaceCategory}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Website URL</label>
              <input
                type="text"
                defaultValue="https://novadigital.in"
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Primary Currency</label>
              <input
                type="text"
                disabled
                defaultValue="INR (₹) - Indian Rupee"
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#22222A] px-3 py-2 text-[#71717A]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <Button size="sm" variant="lavender" onClick={() => showSuccess('Business settings updated.')}>
              Save Business Details
            </Button>
          </div>
        </Card>
      )}

      {/* AI Configuration Tab */}
      {activeTab === 'ai' && (
        <Card className="p-6 space-y-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              AI Agent & Gemini LLM Settings
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Configure your Google Gemini API key, human handoff triggers, and customer sales persona.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Gemini API Key Box */}
            <div className="p-4 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] space-y-3">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-[#8F7CFF]" />
                <label className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Google Gemini API Key
                </label>
                <span className="rounded bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.2)] px-1.5 py-0.2 text-[9px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
                  Live Integration
                </span>
              </div>
              <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                Enter your API key to power real-time AI sales rep conversations and the workspace floating assistant. If blank, built-in fallback heuristics are used.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="password"
                  placeholder="AIzaSy... or paste your Gemini API key"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  className="flex-1 rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] px-3 py-2 text-xs font-mono focus-ring"
                />
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  disabled={apiStatus?.testing}
                  onClick={handleTestKey}
                  leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${apiStatus?.testing ? 'animate-spin' : ''}`} />}
                >
                  {apiStatus?.testing ? 'Testing...' : 'Test Key'}
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant="lavender"
                  onClick={handleSaveApiKey}
                >
                  Save Key
                </Button>
              </div>

              {apiStatus && !apiStatus.testing && (
                <div
                  className={`p-2.5 rounded text-xs flex items-center gap-2 ${
                    apiStatus.success
                      ? 'bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80]'
                      : 'bg-[#FDECEC] text-[#B02837] dark:bg-[rgba(217,75,91,0.15)] dark:text-[#F87171]'
                  }`}
                >
                  {apiStatus.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                  <span>{apiStatus.success ? 'Gemini API Connected Successfully!' : `Connection issue: ${apiStatus.message}`}</span>
                </div>
              )}
            </div>

            {/* Threshold Slider */}
            <div className="space-y-2 p-4 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
              <div className="flex justify-between">
                <label className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Human Handoff Intent Score Threshold: {handoffThreshold}/100
                </label>
                <span className="text-[#8F7CFF] font-semibold">Recommended: 85+</span>
              </div>
              <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                When AI detects prospect intent score at or above this threshold, a human sales alert banner is generated immediately.
              </p>
              <input
                type="range"
                min="70"
                max="95"
                value={handoffThreshold}
                onChange={(e) => setHandoffThreshold(Number(e.target.value))}
                className="w-full accent-[#8F7CFF]"
              />
            </div>

            {/* Tone Selector */}
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Outreach Conversational Tone</label>
              <select
                value={aiTone}
                onChange={(e) => setAiTone(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs"
              >
                <option value="professional">Professional, Calm & Consultative (Default)</option>
                <option value="executive">Executive & Direct (High value enterprise)</option>
                <option value="startup">Modern & Friendly (D2C and startup founders)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button size="sm" variant="lavender" onClick={() => showSuccess('AI configuration rules updated.')}>
              Save AI Rules
            </Button>
          </div>
        </Card>
      )}

      {/* Data & Backup Tab */}
      {activeTab === 'data' && (
        <Card className="p-6 space-y-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Workspace Data Management & Recovery
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Export full database snapshots, restore previous backups, or reset demo data.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Export Card */}
            <div className="p-4 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  <Download className="w-4 h-4 text-[#8F7CFF]" />
                  <span>Export JSON Backup</span>
                </div>
                <p className="mt-1 text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">
                  Download a structured JSON file containing all active leads, proposals, chat threads, reports, and team allocations.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleExportBackup}
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Download Workspace Snapshot
              </Button>
            </div>

            {/* Import Card */}
            <div className="p-4 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  <Upload className="w-4 h-4 text-[#2D9B68]" />
                  <span>Restore from Backup</span>
                </div>
                <p className="mt-1 text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">
                  Restore previously exported CoEmple JSON files into your local browser workspace.
                </p>
              </div>
              <label className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E7E7EB] dark:border-[#27272F] px-3 py-2 text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F] cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Select JSON File</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Reset Demo Data Card */}
          <div className="p-4 rounded-lg border border-[#FDECEC] dark:border-[rgba(217,75,91,0.3)] bg-[#FDF7F7] dark:bg-[rgba(217,75,91,0.06)] space-y-2">
            <div className="flex items-center gap-2 text-[#B02837] dark:text-[#F87171] font-bold text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>Reset to Factory Demo State</span>
            </div>
            <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
              Restores sample leads, proposals, employees, and conversation threads back to initial defaults.
            </p>
            <div className="pt-2">
              <Button
                type="button"
                size="xs"
                variant="outline"
                className="text-[#B02837] hover:bg-[#FDECEC] border-[#F7C5C5]"
                onClick={() => setIsResetConfirmOpen(true)}
              >
                Reset Demo Workspace
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Integrations Tab */}
      {activeTab === 'integrations' && (
        <Card className="p-6 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Connected Channels & Tools
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Simulate enterprise channel connections for multi-touchpoint data ingestion.
            </p>
          </div>

          <div className="space-y-2.5">
            {integrations.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] flex items-center justify-between text-xs"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">{item.name}</div>
                  <span className="text-[10px] uppercase font-semibold text-[#8B8B95] dark:text-[#71717A]">{item.category}</span>
                </div>

                <Button
                  size="xs"
                  variant={item.connected ? 'outline' : 'lavender'}
                  onClick={() => toggleIntegration(idx)}
                >
                  {item.connected ? 'Connected' : 'Connect'}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Team & RBAC Tab */}
      {activeTab === 'team' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">Team Members & Access Roles</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                <tr>
                  <th className="p-2.5">Name</th>
                  <th className="p-2.5">Email</th>
                  <th className="p-2.5">Department</th>
                  <th className="p-2.5">Permission Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
                <tr>
                  <td className="p-2.5 font-bold">Alex Rivera</td>
                  <td className="p-2.5 text-[#71717A]">alex@novadigital.in</td>
                  <td className="p-2.5">Executive</td>
                  <td className="p-2.5 font-semibold text-[#8F7CFF]">Workspace Admin (Owner)</td>
                </tr>
                {employees.map((e) => (
                  <tr key={e.id}>
                    <td className="p-2.5 font-medium">{e.name}</td>
                    <td className="p-2.5 text-[#71717A]">{e.email}</td>
                    <td className="p-2.5 uppercase text-[10px]">{e.department}</td>
                    <td className="p-2.5 text-[#52525B] dark:text-[#A1A1AA]">Employee Sales Rep</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Reset Confirmation Dialog */}
      {isResetConfirmOpen && (
        <Dialog
          isOpen={isResetConfirmOpen}
          onClose={() => setIsResetConfirmOpen(false)}
          title="Reset Workspace to Default Data?"
          description="This will clear your local changes and reset leads, proposals, conversations, and settings back to factory demo defaults."
          maxWidth="sm"
        >
          <div className="space-y-4 text-xs">
            <p className="text-[#52525B] dark:text-[#D4D4D8]">
              Are you sure you want to proceed? Any manually created leads will be reset.
            </p>
            <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <Button size="sm" variant="outline" onClick={() => setIsResetConfirmOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-[#D94B5B] hover:bg-[#B02837] text-white border-transparent"
                onClick={handleConfirmReset}
              >
                Yes, Reset All Data
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};
