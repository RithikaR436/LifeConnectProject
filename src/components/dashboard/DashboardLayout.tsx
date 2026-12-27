import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  Compass,
  UserCircle2,
  Repeat,
  LogOut,
  Menu,
  X,
  Home,
} from 'lucide-react';
import type { AppView, RoleDefinition, UserAccount } from '../../types/lifeconnect';
import { BrandMark } from '../ui/BrandMark';
import { getInitials } from '../../utils/storage';

interface DashboardLayoutProps {
  account: UserAccount;
  role: RoleDefinition;
  activeView: Extract<AppView, 'dashboard' | 'opportunities' | 'profile'>;
  savedCount: number;
  onNavigate: (view: AppView) => void;
  onOpenRoleSwitch: () => void;
  onSignOut: () => void;
  children: ReactNode;
}

const AVATAR_STYLES: Record<UserAccount['profile']['avatarHue'], string> = {
  purple: 'bg-[#5B3CE6] text-white',
  sky: 'bg-[#0284C7] text-white',
  coral: 'bg-[#E05643] text-white',
  plum: 'bg-[#341E9E] text-white',
};

export function DashboardLayout({
  account,
  role,
  activeView,
  savedCount,
  onNavigate,
  onOpenRoleSwitch,
  onSignOut,
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: Array<{
    id: Extract<AppView, 'dashboard' | 'opportunities' | 'profile'>;
    label: string;
    icon: typeof LayoutDashboard;
    meta?: string;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'opportunities',
      label: 'Opportunities',
      icon: Compass,
      meta: savedCount > 0 ? `${savedCount} saved` : undefined,
    },
    { id: 'profile', label: 'Profile', icon: UserCircle2 },
  ];

  const viewTitle =
    activeView === 'dashboard'
      ? role.dashboardHeading
      : activeView === 'opportunities'
      ? 'Opportunities'
      : 'Profile & Settings';

  const initials = getInitials(account.profile.fullName);
  const avatarClass = AVATAR_STYLES[account.profile.avatarHue] ?? AVATAR_STYLES.purple;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-[#DFD8F2]">
      <div className="flex h-16 items-center justify-between border-b border-[#ECE6FA] px-5">
        <BrandMark onClick={() => onNavigate('landing')} />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden rounded-lg p-1.5 text-[#514A6B] hover:bg-[#F4F1FC] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Role Summary Block */}
      <div className="px-5 pt-5 pb-4">
        <div className="text-xs font-medium text-[#70688B]">Active role</div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="font-display text-base font-semibold text-[#1B1633] truncate">
            {role.name}
          </span>
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              onOpenRoleSwitch();
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#5B3CE6] hover:text-[#4A2CD0] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Repeat className="h-3 w-3" aria-hidden="true" />
            Switch
          </button>
        </div>
      </div>

      {/* Primary Workspace Nav */}
      <nav aria-label="Workspace navigation" className="flex-1 space-y-1 px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                onNavigate(item.id);
              }}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#EEE9FD] text-[#4A2CD0]'
                  : 'text-[#514A6B] hover:bg-[#F7F4FD] hover:text-[#1B1633]'
              }`}
            >
              <span className="inline-flex items-center gap-3 whitespace-nowrap">
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                {item.label}
              </span>
              {item.meta && (
                <span className="text-xs font-normal text-[#70688B] tabular-nums">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}

        <div className="my-3 border-t border-[#ECE6FA]" />

        <button
          type="button"
          onClick={() => {
            setSidebarOpen(false);
            onNavigate('landing');
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#514A6B] hover:bg-[#F7F4FD] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Home className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          Landing page
        </button>
      </nav>

      {/* Bottom User Card */}
      <div className="border-t border-[#ECE6FA] p-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarClass}`}
            aria-hidden="true"
          >
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-[#1B1633]">
              {account.profile.fullName}
            </div>
            <div className="truncate text-xs text-[#70688B]">{account.email}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DFD8F2] bg-white px-3 py-2 text-xs font-semibold text-[#514A6B] hover:bg-[#F4F1FC] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F1FC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1B1633]/40 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full animate-fade-in">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#DFD8F2] bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#1B1633] hover:bg-[#F4F1FC] cursor-pointer shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#70688B] whitespace-nowrap">LifeConnect</span>
              <span className="hidden sm:inline text-[#B9B0D8]" aria-hidden="true">/</span>
              <span className="font-semibold text-[#1B1633] truncate">{viewTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[#1B1633] hover:bg-[#F4F1FC] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${avatarClass}`}
                aria-hidden="true"
              >
                {initials}
              </span>
              <span className="hidden sm:inline max-w-[140px] truncate">
                {account.profile.fullName.split(' ')[0]}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-8 sm:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
