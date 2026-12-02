import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { cn } from '../../lib/utils';
import {
  LayoutDashboard,
  Users,
  Compass,
  MessageSquare,
  FileText,
  BarChart3,
  TrendingUp,
  UserCheck,
  UserPlus,
  Coins,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  Building2,
  X,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onMobileClose }) => {
  const location = useLocation();
  const {
    isSidebarCollapsed,
    toggleSidebar,
    creditBalance,
    subscription,
    currentUser,
  } = useAppStore();

  const isEmployeeView = location.pathname.startsWith('/employee');

  const workspaceNav = [
    { name: 'Overview', path: '/app/dashboard', icon: LayoutDashboard },
    { name: 'Leads', path: '/app/leads', icon: Users },
    { name: 'Discovery', path: '/app/discovery', icon: Compass },
    { name: 'Conversations', path: '/app/conversations', icon: MessageSquare },
    { name: 'Proposals', path: '/app/proposals', icon: FileText },
    { name: 'Reports', path: '/app/reports', icon: BarChart3 },
    { name: 'Analytics', path: '/app/analytics', icon: TrendingUp },
  ];

  const teamNav = [
    { name: 'Employees', path: '/app/employees', icon: UserCheck },
    { name: 'Recruitment', path: '/app/recruitment', icon: UserPlus },
  ];

  const financeNav = [
    { name: 'Credits', path: '/app/credits', icon: Coins },
    { name: 'Billing', path: '/app/billing', icon: CreditCard },
  ];

  const settingsNav = [
    { name: 'Settings', path: '/app/settings', icon: Settings },
  ];

  const employeeNav = [
    { name: 'My Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
    { name: 'Assigned Leads', path: '/employee/leads', icon: Users },
    { name: 'Conversations', path: '/employee/conversations', icon: MessageSquare },
    { name: 'My Tasks', path: '/employee/tasks', icon: FileText },
    { name: 'My Performance', path: '/employee/performance', icon: TrendingUp },
    { name: 'My Profile', path: '/employee/profile', icon: Settings },
  ];

  const renderNavGroup = (title: string, items: { name: string; path: string; icon: any }[]) => (
    <div className="mb-5">
      {!isSidebarCollapsed && (
        <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A]">
          {title}
        </div>
      )}
      <div className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/app/dashboard' && item.path !== '/employee/dashboard' && location.pathname.startsWith(item.path));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => onMobileClose?.()}
              title={isSidebarCollapsed ? item.name : undefined}
              className={cn(
                'group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.14)] dark:text-[#C9C1FF]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9]'
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#8F7CFF]" />
              )}
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0 transition-colors',
                  isActive
                    ? 'text-[#8F7CFF]'
                    : 'text-[#71717A] dark:text-[#8B8B95] group-hover:text-[#0B0B0D] dark:group-hover:text-[#F7F7F9]'
                )}
              />
              {(!isSidebarCollapsed || isMobileOpen) && <span className="truncate">{item.name}</span>}
            </NavLink>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Sidebar (hidden on mobile) */}
      <aside
        className={cn(
          'hidden md:flex flex-col border-r border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] transition-all duration-200 select-none z-30 shrink-0 h-screen',
          isSidebarCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Brand Header */}
        <div className="flex h-14 items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] px-4">
          <NavLink to="/" className="flex items-center gap-2.5 overflow-hidden">
            <img src="/logo.svg" alt="CoEmple" className="h-10 w-10 shrink-0 object-contain" />
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] leading-none">
                  CoEmple
                </span>
                <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A] mt-0.5 font-medium leading-none">
                  Growth Engine
                </span>
              </div>
            )}
          </NavLink>

          <button
            type="button"
            onClick={toggleSidebar}
            className="rounded p-1 text-[#71717A] hover:bg-[#F0F0F4] hover:text-[#0B0B0D] dark:text-[#A1A1AA] dark:hover:bg-[#22222A] dark:hover:text-[#F7F7F9] transition-colors"
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isSidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 scrollbar-none">
          {isEmployeeView ? (
            renderNavGroup('Employee Space', employeeNav)
          ) : (
            <>
              {renderNavGroup('Workspace', workspaceNav)}
              {renderNavGroup('Team Intelligence', teamNav)}
              {renderNavGroup('Commercials', financeNav)}
              {renderNavGroup('System', settingsNav)}
            </>
          )}
        </div>

        {/* Bottom Workspace & Credit Footer */}
        {!isSidebarCollapsed ? (
          <div className="border-t border-[#E7E7EB] dark:border-[#27272F] p-3 space-y-3 bg-[#F7F7F9]/50 dark:bg-[#1A1A1F]/30">
            {/* Workspace Pill */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 overflow-hidden">
                <Building2 className="w-3.5 h-3.5 text-[#8F7CFF] shrink-0" />
                <div className="flex flex-col truncate">
                  <span className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] truncate">
                    {currentUser.workspaceName}
                  </span>
                  <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A]">
                    {subscription.planName}
                  </span>
                </div>
              </div>
              <span className="rounded bg-[#EEEAFE] px-1.5 py-0.5 text-[9px] font-bold text-[#6F5CE7] uppercase dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]">
                Active
              </span>
            </div>

            {/* Credit Progress Meter */}
            <NavLink
              to="/app/credits"
              className="block p-2 rounded-md bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] hover:border-[#DDD6FE] transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-[#71717A] dark:text-[#A1A1AA] font-medium">Monthly Credits</span>
                <span className="font-semibold mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {creditBalance.monthlyUsed.toLocaleString()} / {creditBalance.monthlyTotal.toLocaleString()}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#F0F0F4] dark:bg-[#22222A] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8F7CFF] rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, creditBalance.percentage)}%` }}
                />
              </div>
            </NavLink>
          </div>
        ) : (
          <div className="border-t border-[#E7E7EB] dark:border-[#27272F] p-3 flex justify-center">
            <NavLink
              to="/app/credits"
              title={`Credits: ${creditBalance.percentage}% used`}
              className="p-2 rounded-md hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] text-[#8F7CFF]"
            >
              <Coins className="w-4 h-4" />
            </NavLink>
          </div>
        )}
      </aside>

      {/* 2. Mobile Responsive Drawer & Backdrop */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={onMobileClose}
          />

          {/* Drawer Content */}
          <aside className="relative flex flex-col w-72 max-w-[85vw] h-full bg-[#FFFFFF] dark:bg-[#141417] border-r border-[#E7E7EB] dark:border-[#27272F] shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {/* Header */}
            <div className="flex h-14 items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] px-4">
              <NavLink to="/" onClick={onMobileClose} className="flex items-center gap-2.5">
                <img src="/logo.svg" alt="CoEmple" className="h-9 w-9 shrink-0 object-contain" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
                    CoEmple
                  </span>
                  <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A]">
                    Growth Engine
                  </span>
                </div>
              </NavLink>

              <button
                type="button"
                onClick={onMobileClose}
                className="rounded-md p-1.5 text-[#71717A] hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] text-[#0B0B0D] dark:text-[#F7F7F9]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 overflow-y-auto px-3 py-4 scrollbar-none">
              {isEmployeeView ? (
                renderNavGroup('Employee Space', employeeNav)
              ) : (
                <>
                  {renderNavGroup('Workspace', workspaceNav)}
                  {renderNavGroup('Team Intelligence', teamNav)}
                  {renderNavGroup('Commercials', financeNav)}
                  {renderNavGroup('System', settingsNav)}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#E7E7EB] dark:border-[#27272F] p-3 space-y-3 bg-[#F7F7F9]/50 dark:bg-[#1A1A1F]/30">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Building2 className="w-3.5 h-3.5 text-[#8F7CFF] shrink-0" />
                  <div className="flex flex-col truncate">
                    <span className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] truncate">
                      {currentUser.workspaceName}
                    </span>
                    <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A]">
                      {subscription.planName}
                    </span>
                  </div>
                </div>
                <span className="rounded bg-[#EEEAFE] px-1.5 py-0.5 text-[9px] font-bold text-[#6F5CE7] uppercase dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]">
                  Active
                </span>
              </div>

              <NavLink
                to="/app/credits"
                onClick={onMobileClose}
                className="block p-2 rounded-md bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F]"
              >
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-[#71717A] dark:text-[#A1A1AA] font-medium">Credits</span>
                  <span className="font-semibold mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {creditBalance.monthlyUsed.toLocaleString()} / {creditBalance.monthlyTotal.toLocaleString()}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#F0F0F4] dark:bg-[#22222A] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8F7CFF] rounded-full"
                    style={{ width: `${Math.min(100, creditBalance.percentage)}%` }}
                  />
                </div>
              </NavLink>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
