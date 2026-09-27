import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  Users,
  Compass,
  MessageSquare,
  FileText,
  TrendingUp,
  UserCheck,
  UserPlus,
  Coins,
  Settings,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const CommandPalette: React.FC = () => {
  const navigate = useNavigate();
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    leads,
    candidates,
    discoveryOpportunities,
    setUserRole,
    currentUser,
  } = useAppStore();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isCommandPaletteOpen]);

  // Command items setup
  const navCommands = [
    { id: 'nav-dash', category: 'Navigation', title: 'Dashboard', icon: LayoutDashboard, action: () => navigate('/app/dashboard') },
    { id: 'nav-leads', category: 'Navigation', title: 'Leads & CRM', icon: Users, action: () => navigate('/app/leads') },
    { id: 'nav-disc', category: 'Navigation', title: 'Opportunity Discovery', icon: Compass, action: () => navigate('/app/discovery') },
    { id: 'nav-conv', category: 'Navigation', title: 'AI Conversations', icon: MessageSquare, action: () => navigate('/app/conversations') },
    { id: 'nav-prop', category: 'Navigation', title: 'Proposals Studio', icon: FileText, action: () => navigate('/app/proposals') },
    { id: 'nav-rep', category: 'Navigation', title: 'Intelligence Reports', icon: FileText, action: () => navigate('/app/reports') },
    { id: 'nav-rec', category: 'Navigation', title: 'Recruitment & Matching', icon: UserPlus, action: () => navigate('/app/recruitment') },
    { id: 'nav-perf', category: 'Navigation', title: 'Performance Analytics', icon: TrendingUp, action: () => navigate('/app/analytics') },
    { id: 'nav-emp', category: 'Navigation', title: 'Employees & Workforce', icon: Users, action: () => navigate('/app/employees') },
    { id: 'nav-cred', category: 'Navigation', title: 'Credits & Billing', icon: Coins, action: () => navigate('/app/credits') },
    { id: 'nav-set', category: 'Navigation', title: 'Workspace Settings', icon: Settings, action: () => navigate('/app/settings') },
  ];

  const leadCommands = leads.slice(0, 4).map((lead) => ({
    id: `lead-${lead.id}`,
    category: 'Leads & Accounts',
    title: `${lead.company.name} — ${lead.name} (${lead.stage.toUpperCase()})`,
    icon: Users,
    action: () => navigate(`/app/leads/${lead.id}`),
  }));

  const candidateCommands = candidates.slice(0, 3).map((cand) => ({
    id: `cand-${cand.id}`,
    category: 'Candidates',
    title: `${cand.name} — ${cand.role} (${cand.matchScore}% match)`,
    icon: UserPlus,
    action: () => navigate(`/app/recruitment`),
  }));

  const actionCommands = [
    {
      id: 'act-discovery-run',
      category: 'Quick Actions',
      title: 'Run Discovery: Delhi E-commerce Opportunities',
      icon: Compass,
      action: () => navigate('/app/discovery'),
    },
    {
      id: 'act-role-toggle',
      category: 'Quick Actions',
      title: `Switch to ${currentUser.role === 'admin' ? 'Employee' : 'Admin'} Mode`,
      icon: UserCheck,
      action: () => {
        const nextRole = currentUser.role === 'admin' ? 'employee' : 'admin';
        setUserRole(nextRole);
        navigate(nextRole === 'admin' ? '/app/dashboard' : '/employee/dashboard');
      },
    },
  ];

  const allCommands = [...actionCommands, ...navCommands, ...leadCommands, ...candidateCommands];

  const filteredCommands = query.trim() === ''
    ? allCommands.slice(0, 10)
    : allCommands.filter(
        (cmd) =>
          cmd.title.toLowerCase().includes(query.toLowerCase()) ||
          cmd.category.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelect = (index: number) => {
    const cmd = filteredCommands[index];
    if (cmd) {
      setCommandPaletteOpen(false);
      cmd.action();
    }
  };

  const handleKeyDownInMenu = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(selectedIndex);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="fixed inset-0 bg-[#0B0B0D]/50 dark:bg-[#000000]/70 backdrop-blur-xs"
            onClick={() => setCommandPaletteOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="relative w-full max-w-xl rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] text-[#0B0B0D] dark:text-[#F7F7F9] shadow-modal z-10 overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center border-b border-[#E7E7EB] dark:border-[#27272F] px-4 py-3">
              <Search className="h-4 w-4 text-[#71717A] dark:text-[#A1A1AA] mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDownInMenu}
                placeholder="Type a command, prospect name, or keyword..."
                className="w-full bg-transparent text-sm placeholder:text-[#8B8B95] dark:placeholder:text-[#71717A] focus:outline-hidden text-[#0B0B0D] dark:text-[#F7F7F9]"
              />
              <kbd className="text-[10px] rounded border border-[#E7E7EB] dark:border-[#27272F] px-1.5 py-0.5 text-[#71717A] dark:text-[#A1A1AA]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 scrollbar-none">
              {filteredCommands.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  No matching commands or entities found for "{query}".
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredCommands.map((cmd, idx) => {
                    const Icon = cmd.icon;
                    const isSelected = idx === selectedIndex;

                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        onClick={() => handleSelect(idx)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={cn(
                          'w-full flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer',
                          isSelected
                            ? 'bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]'
                            : 'text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9]'
                        )}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className="h-4 w-4 shrink-0 text-[#8F7CFF]" />
                          <span className="font-medium truncate">{cmd.title}</span>
                        </div>
                        <span className="text-[10px] uppercase font-semibold text-[#8B8B95] dark:text-[#71717A] shrink-0 ml-2">
                          {cmd.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer tips */}
            <div className="flex items-center justify-between border-t border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] px-4 py-2 text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
              <span>Navigation: <kbd className="font-mono text-[10px]">↑</kbd> <kbd className="font-mono text-[10px]">↓</kbd></span>
              <span>Select: <kbd className="font-mono text-[10px]">↵</kbd></span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
