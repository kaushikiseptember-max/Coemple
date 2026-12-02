import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import {
  Search,
  Bell,
  Shield,
  UserCheck,
  Command,
  LogOut,
  Sliders,
  Menu,
} from 'lucide-react';
import { Button } from '../ui/Button';

interface TopbarProps {
  onOpenNotifications: () => void;
  onOpenMobileSidebar?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onOpenNotifications, onOpenMobileSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    currentUser,
    setUserRole,
    notifications,
    setCommandPaletteOpen,
  } = useAppStore();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.startsWith('/app/dashboard')) return 'Growth Engine Overview';
    if (path.startsWith('/app/leads')) return 'Leads & CRM';
    if (path.startsWith('/app/discovery')) return 'Opportunity Discovery';
    if (path.startsWith('/app/conversations')) return 'AI Sales Conversations';
    if (path.startsWith('/app/proposals')) return 'Proposal Studio';
    if (path.startsWith('/app/reports')) return 'Reports & Intelligence';
    if (path.startsWith('/app/analytics')) return 'Performance Analytics';
    if (path.startsWith('/app/employees')) return 'Workforce Productivity';
    if (path.startsWith('/app/recruitment')) return 'Recruitment Intelligence';
    if (path.startsWith('/app/credits')) return 'Credit Allocation & Usage';
    if (path.startsWith('/app/billing')) return 'Plans & Billing';
    if (path.startsWith('/app/settings')) return 'Workspace Settings';
    if (path.startsWith('/employee/dashboard')) return 'Employee Portal';
    if (path.startsWith('/employee/leads')) return 'My Assigned Leads';
    if (path.startsWith('/employee/conversations')) return 'My Conversations';
    if (path.startsWith('/employee/tasks')) return 'My Daily Tasks';
    if (path.startsWith('/employee/performance')) return 'My Performance';
    if (path.startsWith('/employee/profile')) return 'My Profile';
    return 'CoEmple';
  };

  const handleRoleToggle = () => {
    if (currentUser.role === 'admin') {
      setUserRole('employee');
      navigate('/employee/dashboard');
    } else {
      setUserRole('admin');
      navigate('/app/dashboard');
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-14 w-full items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF]/90 dark:bg-[#141417]/90 px-3 sm:px-6 backdrop-blur-md">
      {/* Left: Mobile menu toggle + Page Title & Breadcrumb */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="md:hidden rounded-md p-1.5 text-[#71717A] hover:bg-[#F0F0F4] hover:text-[#0B0B0D] dark:text-[#A1A1AA] dark:hover:bg-[#22222A] dark:hover:text-[#F7F7F9] transition-colors shrink-0"
          aria-label="Open sidebar menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="text-sm font-semibold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] truncate">
          {getPageTitle()}
        </h1>
        <div className="hidden md:flex items-center gap-1.5 text-xs text-[#8B8B95] dark:text-[#71717A] border-l border-[#E7E7EB] dark:border-[#27272F] pl-3">
          <span>{currentUser.workspaceName}</span>
        </div>
      </div>

      {/* Center/Right Actions */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Command Search Trigger (Icon on mobile, input on sm+) */}
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden sm:flex h-8 w-44 sm:w-60 items-center justify-between rounded-md border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] px-2.5 text-xs text-[#71717A] dark:text-[#A1A1AA] hover:border-[#DDD6FE] dark:hover:border-[#3F3F4E] transition-all"
        >
          <div className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Search or jump to...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] px-1.5 py-0.5 text-[10px] font-medium text-[#71717A] dark:text-[#A1A1AA]">
            <Command className="h-2.5 w-2.5" /> K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="sm:hidden rounded-md p-1.5 text-[#71717A] hover:bg-[#F0F0F4] hover:text-[#0B0B0D] dark:text-[#A1A1AA] dark:hover:bg-[#22222A] dark:hover:text-[#F7F7F9]"
          title="Search (Cmd+K)"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Role Switcher Pill */}
        <button
          type="button"
          onClick={handleRoleToggle}
          title={`Switch to ${currentUser.role === 'admin' ? 'Employee' : 'Admin'} view`}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] px-2.5 py-1 text-xs font-semibold text-[#6F5CE7] dark:text-[#C9C1FF] hover:opacity-90 transition-opacity"
        >
          {currentUser.role === 'admin' ? (
            <>
              <Shield className="h-3 w-3" />
              <span>Admin Mode</span>
            </>
          ) : (
            <>
              <UserCheck className="h-3 w-3" />
              <span>Employee Mode</span>
            </>
          )}
        </button>

        {/* Notifications Bell */}
        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative rounded-md p-1.5 text-[#71717A] hover:bg-[#F0F0F4] hover:text-[#0B0B0D] dark:text-[#A1A1AA] dark:hover:bg-[#22222A] dark:hover:text-[#F7F7F9] transition-colors"
          title="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#8F7CFF] text-[10px] font-bold text-white mono-num">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Avatar & Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 rounded-full p-0.5 hover:ring-2 hover:ring-[#8F7CFF]/50 transition-all"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-7 w-7 rounded-full object-cover border border-[#E7E7EB] dark:border-[#27272F]"
            />
          </button>

          {isUserMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsUserMenuOpen(false)}
              />
              <div className="absolute right-0 top-9 z-50 w-56 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-1.5 shadow-dropdown animate-in fade-in zoom-in-95">
                <div className="px-3 py-2 border-b border-[#E7E7EB] dark:border-[#27272F] mb-1">
                  <p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-[#8B8B95] dark:text-[#71717A] truncate">
                    {currentUser.email}
                  </p>
                </div>

                <Link
                  to="/app/settings"
                  onClick={() => setIsUserMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9]"
                >
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Workspace Settings</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    handleRoleToggle();
                    setIsUserMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9]"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>Toggle {currentUser.role === 'admin' ? 'Employee' : 'Admin'} Role</span>
                </button>

                <div className="my-1 border-t border-[#E7E7EB] dark:border-[#27272F]" />

                <Link
                  to="/login"
                  onClick={() => setIsUserMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-[#D94B5B] hover:bg-[#FDECEC] dark:hover:bg-[rgba(217,75,91,0.15)]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
