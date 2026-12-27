import { useEffect, useState, useCallback, type ReactNode } from 'react';
import { Navbar } from './components/layout/Navbar';
import { LandingPage } from './components/landing/LandingPage';
import { AuthPages } from './components/auth/AuthPages';
import { RoleSelectionPage } from './components/auth/RoleSelectionPage';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { OpportunitiesView } from './components/dashboard/OpportunitiesView';
import { ProfileView } from './components/dashboard/ProfileView';
import { ToastContainer } from './components/ui/ToastContainer';
import { ROLE_MAP } from './data/roles';
import type {
  AppView,
  DashboardTask,
  OpportunityItem,
  ProfileData,
  ToastMessage,
  UserAccount,
  UserRoleId,
} from './types/lifeconnect';
import {
  applyRoleDefaultsToAccount,
  createAccountRecord,
  hashPassword,
  loadAccounts,
  loadActiveUserId,
  saveAccounts,
  saveActiveUserId,
} from './utils/storage';

const DEMO_NAMES: Record<UserRoleId, string> = {
  student: 'Maya Patel',
  job_seeker: 'Daniel Brooks',
  professional: 'Nadia Okafor',
  freelancer: 'Claire Bennett',
  daily_wage: 'Samir Haddad',
};

export default function App() {
  const [accounts, setAccounts] = useState<UserAccount[]>(() => loadAccounts());
  const [activeUserId, setActiveUserId] = useState<string | null>(() => loadActiveUserId());
  const [view, setView] = useState<AppView>('landing');
  const [preselectedRole, setPreselectedRole] = useState<UserRoleId | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const activeAccount = accounts.find((a) => a.id === activeUserId) ?? null;

  useEffect(() => {
    saveAccounts(accounts);
  }, [accounts]);

  useEffect(() => {
    saveActiveUserId(activeUserId);
  }, [activeUserId]);

  const notify = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const navigate = useCallback((nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateActiveAccount = useCallback(
    (updater: (current: UserAccount) => UserAccount) => {
      if (!activeUserId) return;
      setAccounts((prev) =>
        prev.map((acct) => (acct.id === activeUserId ? updater(acct) : acct))
      );
    },
    [activeUserId]
  );

  const handleStartWithRole = (roleId?: UserRoleId) => {
    setPreselectedRole(roleId ?? null);
    navigate('register');
  };

  const handleDemoLogin = (roleId: UserRoleId) => {
    const demoEmail = `demo.${roleId}@lifeconnect.local`;
    const existing = accounts.find((a) => a.email === demoEmail);
    if (existing) {
      setActiveUserId(existing.id);
      navigate('dashboard');
      notify(`Opened ${ROLE_MAP[roleId].name} workspace preview.`, 'info');
      return;
    }

    const demoAccount = createAccountRecord({
      fullName: DEMO_NAMES[roleId],
      email: demoEmail,
      password: 'demo-preview-account',
      role: roleId,
    });
    setAccounts((prev) => [...prev, demoAccount]);
    setActiveUserId(demoAccount.id);
    navigate('dashboard');
    notify(`Loaded sample ${ROLE_MAP[roleId].name} workspace.`, 'success');
  };

  const handleRegister = (params: {
    fullName: string;
    email: string;
    password: string;
    role: UserRoleId | null;
  }): string | null => {
    const existing = accounts.find((a) => a.email === params.email);
    if (existing) {
      return 'An account with this email already exists. Try signing in instead.';
    }

    const created = createAccountRecord(params);
    setAccounts((prev) => [...prev, created]);
    setActiveUserId(created.id);

    if (params.role) {
      navigate('dashboard');
      notify(`Welcome to LifeConnect, ${created.profile.fullName.split(' ')[0]}!`);
    } else {
      navigate('role-select');
      notify('Account created. Choose your role to personalize your workspace.', 'info');
    }
    return null;
  };

  const handleLogin = (email: string, password: string): string | null => {
    const found = accounts.find((a) => a.email === email);
    if (!found) {
      return 'No account found for that email on this browser. Create a free account or pick a demo role below.';
    }
    if (found.passwordHash !== hashPassword(password)) {
      return 'Incorrect password. Please try again.';
    }

    setActiveUserId(found.id);
    if (found.role) {
      navigate('dashboard');
      notify(`Welcome back, ${found.profile.fullName.split(' ')[0]}.`);
    } else {
      navigate('role-select');
    }
    return null;
  };

  const handleConfirmRole = (roleId: UserRoleId, resetWorkspace: boolean) => {
    if (!activeAccount) return;
    updateActiveAccount((curr) => applyRoleDefaultsToAccount(curr, roleId, resetWorkspace));
    navigate('dashboard');
    notify(`Your workspace is set to ${ROLE_MAP[roleId].name}.`);
  };

  const handleSignOut = () => {
    setActiveUserId(null);
    navigate('landing');
    notify('You have signed out safely.', 'info');
  };

  const handleDeleteAccount = () => {
    if (!activeUserId) return;
    setAccounts((prev) => prev.filter((a) => a.id !== activeUserId));
    setActiveUserId(null);
    navigate('landing');
    notify('Local account removed from this browser.', 'info');
  };

  const handleAddTask = (task: Omit<DashboardTask, 'id' | 'completed'>) => {
    const item: DashboardTask = {
      ...task,
      id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      completed: false,
    };
    updateActiveAccount((curr) => ({
      ...curr,
      tasks: [item, ...curr.tasks],
    }));
    notify('Added to your action plan.');
  };

  const handleToggleTask = (taskId: string) => {
    updateActiveAccount((curr) => ({
      ...curr,
      tasks: curr.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    updateActiveAccount((curr) => ({
      ...curr,
      tasks: curr.tasks.filter((t) => t.id !== taskId),
    }));
    notify('Removed entry from checklist.', 'info');
  };

  const handleToggleSaveOpportunity = (oppId: string) => {
    if (!activeAccount) return;
    const isAlreadySaved = activeAccount.savedOpportunityIds.includes(oppId);
    updateActiveAccount((curr) => ({
      ...curr,
      savedOpportunityIds: isAlreadySaved
        ? curr.savedOpportunityIds.filter((id) => id !== oppId)
        : [...curr.savedOpportunityIds, oppId],
    }));
    notify(isAlreadySaved ? 'Removed from saved listings.' : 'Saved to your list.', 'info');
  };

  const handleApplyOpportunity = (opp: OpportunityItem) => {
    if (!activeAccount) return;
    if (activeAccount.appliedOpportunityIds.includes(opp.id)) return;
    updateActiveAccount((curr) => ({
      ...curr,
      appliedOpportunityIds: [...curr.appliedOpportunityIds, opp.id],
      savedOpportunityIds: curr.savedOpportunityIds.includes(opp.id)
        ? curr.savedOpportunityIds
        : [...curr.savedOpportunityIds, opp.id],
    }));
    notify(`${opp.appliedLabel}: ${opp.title}`);
  };

  const handleLogWeeklyProgress = (delta: number) => {
    const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0 ... Sun = 6
    updateActiveAccount((curr) => {
      const next = [...curr.weeklyProgress];
      if (next.length !== 7) return curr;
      next[todayIdx] = Number((next[todayIdx] + delta).toFixed(1));
      return { ...curr, weeklyProgress: next };
    });
    notify('Weekly progress updated.');
  };

  const handleSaveProfile = (updated: ProfileData) => {
    updateActiveAccount((curr) => ({ ...curr, profile: updated }));
    notify('Profile saved successfully.');
  };

  let screen: ReactNode;

  if (view === 'login' || view === 'register') {
    screen = (
      <AuthPages
        mode={view}
        preselectedRole={preselectedRole}
        onSwitchMode={(nextMode) => setView(nextMode)}
        onBackHome={() => navigate('landing')}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onDemoLogin={handleDemoLogin}
      />
    );
  } else if (view === 'role-select' && activeAccount) {
    screen = (
      <RoleSelectionPage
        userName={activeAccount.profile.fullName}
        currentRole={activeAccount.role}
        onConfirmRole={handleConfirmRole}
        onCancel={activeAccount.role ? () => navigate('dashboard') : undefined}
      />
    );
  } else if (
    (view === 'dashboard' || view === 'opportunities' || view === 'profile') &&
    activeAccount &&
    activeAccount.role
  ) {
    const activeRole = ROLE_MAP[activeAccount.role];
    screen = (
      <DashboardLayout
        account={activeAccount}
        role={activeRole}
        activeView={view}
        savedCount={activeAccount.savedOpportunityIds.length}
        onNavigate={navigate}
        onOpenRoleSwitch={() => navigate('role-select')}
        onSignOut={handleSignOut}
      >
        {view === 'dashboard' && (
          <DashboardOverview
            account={activeAccount}
            role={activeRole}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onToggleSaveOpportunity={handleToggleSaveOpportunity}
            onApplyOpportunity={handleApplyOpportunity}
            onLogWeeklyProgress={handleLogWeeklyProgress}
            onViewAllOpportunities={() => navigate('opportunities')}
            onOpenProfile={() => navigate('profile')}
          />
        )}
        {view === 'opportunities' && (
          <OpportunitiesView
            account={activeAccount}
            activeRole={activeRole}
            onToggleSave={handleToggleSaveOpportunity}
            onApply={handleApplyOpportunity}
          />
        )}
        {view === 'profile' && (
          <ProfileView
            account={activeAccount}
            role={activeRole}
            onSaveProfile={handleSaveProfile}
            onOpenRoleSwitch={() => navigate('role-select')}
            onDeleteAccount={handleDeleteAccount}
          />
        )}
      </DashboardLayout>
    );
  } else {
    screen = (
      <>
        <Navbar
          isSignedIn={Boolean(activeAccount)}
          onGoHome={() => navigate('landing')}
          onOpenAuth={(mode) => {
            setPreselectedRole(null);
            navigate(mode);
          }}
          onOpenDashboard={() => {
            if (activeAccount?.role) {
              navigate('dashboard');
            } else if (activeAccount) {
              navigate('role-select');
            } else {
              navigate('register');
            }
          }}
        />
        <LandingPage
          onStartWithRole={handleStartWithRole}
          onOpenLogin={() => navigate('login')}
          onDemoRole={handleDemoLogin}
          onNotify={notify}
        />
      </>
    );
  }

  return (
    <>
      {screen}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
