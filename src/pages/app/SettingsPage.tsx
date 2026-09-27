import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import {
  Settings,
  User,
  Building2,
  Link as LinkIcon,
  Shield,
  CheckCircle2,
  Sliders,
  Check,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { currentUser, employees } = useAppStore();
  const [activeTab, setActiveTab] = useState('profile');

  // AI Configuration State
  const [handoffThreshold, setHandoffThreshold] = useState(85);
  const [aiTone, setAiTone] = useState('professional');
  const [autoOutreach, setAutoOutreach] = useState(true);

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
    { id: 'ai', label: 'AI & Automation Rules', icon: <Sliders className="w-3.5 h-3.5" /> },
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
            <Button size="sm" variant="lavender" onClick={() => alert('Business settings updated.')}>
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
              AI Agent & Automation Rules
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Define qualification thresholds for human sales handoffs and outreach tone.
            </p>
          </div>

          <div className="space-y-4 text-xs">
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
            <Button size="sm" variant="lavender" onClick={() => alert('AI configuration saved.')}>
              Save AI Rules
            </Button>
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
    </div>
  );
};
