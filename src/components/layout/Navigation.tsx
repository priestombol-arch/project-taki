import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  CheckSquare,
  BookOpen,
  Trophy,
  BarChart3,
  Settings,
  ShieldCheck,
  LogOut,
  Bell,
  Menu,
  User,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useChallengeDayState } from '@/hooks/useChallengeDayState';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown } from '@/components/ui/Dropdown';

const desktopNavItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/roadmap', label: 'My Track', icon: Compass },
  { to: '/tasks', label: 'Daily Tasks', icon: CheckSquare },
  { to: '/resources', label: 'Learn & Resources', icon: BookOpen },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/progress', label: 'My Progress', icon: BarChart3 },
];

const mobileNavItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/roadmap', label: 'Track', icon: Compass },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/resources', label: 'Learn', icon: BookOpen },
  { to: '/leaderboard', label: 'Rank', icon: Trophy },
];

export function Navigation() {
  const { signOut } = useAuth();
  const { profile, isAdmin } = useProfile();
  const { activeDay } = useChallengeDayState();

  const currentDayLabel = activeDay
    ? `Day ${String(activeDay.day_number).padStart(2, '0')} / 30`
    : '30-Day Sprint';

  return (
    <>
      {/* Desktop Persistent Left Sidebar (252px) */}
      <aside className="hidden lg:flex lg:w-[252px] lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 bg-bg-secondary border-r border-border-subtle z-30">
        {/* Top: Wordmark & Challenge Indicator */}
        <div className="p-5 border-b border-border-subtle space-y-3">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-control bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center font-semibold text-white text-sm shrink-0">
              T
            </div>
            <div>
              <p className="text-base font-semibold text-text-primary tracking-tight leading-none">
                Project Taki
              </p>
              <p className="text-xs text-text-secondary mt-1">AI Execution Platform</p>
            </div>
          </Link>

          <div className="flex items-center justify-between rounded-control bg-bg-primary/70 border border-border-subtle px-3 py-1.5 text-xs">
            <span className="text-text-secondary font-medium">Challenge</span>
            <span className="font-semibold text-accent-blue tabular-nums">{currentDayLabel}</span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto" aria-label="Primary navigation">
          {desktopNavItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/25'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04] border border-transparent'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}

          {isAdmin && (
            <NavLink
              to="/admin/submissions"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent-purple/15 text-accent-violet border border-accent-purple/25'
                    : 'text-accent-violet/80 hover:text-accent-violet hover:bg-accent-purple/10 border border-transparent'
                }`
              }
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Admin Review</span>
            </NavLink>
          )}
        </nav>

        {/* Bottom: Profile, Settings, Logout */}
        <div className="p-3.5 border-t border-border-subtle space-y-1.5">
          {profile && (
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `flex items-center gap-3 px-2.5 py-2 rounded-control transition-colors ${
                  isActive
                    ? 'bg-accent-blue/15 border border-accent-blue/25'
                    : 'hover:bg-white/[0.04] border border-transparent'
                }`
              }
            >
              <Avatar name={profile.first_name} avatarPath={profile.avatar_path} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text-primary truncate">
                  {profile.first_name}
                </p>
                <p className="text-xs text-text-muted truncate">@{profile.username}</p>
              </div>
            </NavLink>
          )}

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-control text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/25'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04] border border-transparent'
              }`
            }
          >
            <Settings className="h-4 w-4 shrink-0" />
            <span>Profile &amp; Settings</span>
          </NavLink>

          <button
            type="button"
            onClick={() => void signOut()}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-control text-sm font-medium text-text-secondary hover:text-status-danger hover:bg-status-danger/10 transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Compact Header */}
      <header className="lg:hidden sticky top-0 z-30 glass-surface border-b border-border-subtle px-4 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link to="/dashboard" className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-control bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center font-semibold text-white text-xs shrink-0">
              T
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate leading-none">
                Project Taki
              </p>
              <p className="text-xs text-accent-blue font-medium mt-0.5 tabular-nums">
                {currentDayLabel}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/settings"
              aria-label="Notification settings"
              className="h-9 w-9 rounded-control bg-bg-elevated border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary"
            >
              <Bell className="h-4 w-4" />
            </Link>

            <Dropdown
              ariaLabel="More navigation options"
              trigger={() => (
                <span className="flex items-center gap-1.5 rounded-control bg-bg-elevated border border-border-subtle pl-1.5 pr-2.5 py-1 min-h-[36px]">
                  {profile ? (
                    <Avatar name={profile.first_name} avatarPath={profile.avatar_path} size="xs" />
                  ) : (
                    <User className="h-4 w-4 text-text-secondary" />
                  )}
                  <Menu className="h-4 w-4 text-text-secondary" />
                </span>
              )}
            >
              {(close) => (
                <div className="space-y-1">
                  <Link
                    to="/progress"
                    role="menuitem"
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-control px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                  >
                    <BarChart3 className="h-4 w-4" />
                    My Progress
                  </Link>
                  <Link
                    to="/profile"
                    role="menuitem"
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-control px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                  >
                    <User className="h-4 w-4" />
                    Profile &amp; Card
                  </Link>
                  <Link
                    to="/settings"
                    role="menuitem"
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-control px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin/submissions"
                      role="menuitem"
                      onClick={close}
                      className="flex items-center gap-2.5 rounded-control px-3 py-2 text-sm text-accent-violet hover:bg-accent-purple/10"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Admin Review
                    </Link>
                  )}
                  <div className="border-t border-border-subtle my-1" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      close();
                      void signOut();
                    }}
                    className="w-full flex items-center gap-2.5 rounded-control px-3 py-2 text-sm text-status-danger hover:bg-status-danger/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </Dropdown>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-surface border-t border-border-subtle px-2 py-1.5 flex items-center justify-around"
      >
        {mobileNavItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-control px-2.5 py-1.5 min-w-[56px] min-h-[44px] text-xs font-medium transition-colors ${
                isActive ? 'text-accent-blue bg-accent-blue/10' : 'text-text-secondary hover:text-text-primary'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
