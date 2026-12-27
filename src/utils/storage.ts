import type { UserAccount, UserRoleId } from '../types/lifeconnect';
import { ROLE_MAP } from '../data/roles';

const ACCOUNTS_KEY = 'lifeconnect_accounts_v1';
const SESSION_KEY = 'lifeconnect_active_user_id_v1';

// Lightweight deterministic hash for client-side demo credential storage
// (User declined Firebase cloud backend; accounts remain local to this browser)
export function hashPassword(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `lc_${(h >>> 0).toString(16)}`;
}

export function loadAccounts(): UserAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: UserAccount[]): void {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadActiveUserId(): string | null {
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveActiveUserId(userId: string | null): void {
  try {
    if (userId) {
      window.localStorage.setItem(SESSION_KEY, userId);
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function createAccountRecord(params: {
  fullName: string;
  email: string;
  password: string;
  role: UserRoleId | null;
}): UserAccount {
  const now = new Date().toISOString();
  const roleDef = params.role ? ROLE_MAP[params.role] : null;
  const hueOptions: Array<'purple' | 'sky' | 'coral' | 'plum'> = [
    'purple',
    'sky',
    'coral',
    'plum',
  ];
  const hue =
    params.role === 'student' || params.role === 'professional'
      ? 'sky'
      : params.role === 'freelancer' || params.role === 'daily_wage'
      ? 'coral'
      : hueOptions[params.fullName.length % hueOptions.length];

  return {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    email: params.email.trim().toLowerCase(),
    passwordHash: hashPassword(params.password),
    role: params.role,
    createdAt: now,
    profile: {
      fullName: params.fullName.trim(),
      headline: roleDef
        ? roleDef.defaultHeadline
        : 'Building my next chapter on LifeConnect',
      location: 'Austin, TX',
      phone: '',
      bio: roleDef
        ? `Using LifeConnect to manage my ${roleDef.name.toLowerCase()} goals, opportunities, and weekly schedule in one calm workspace.`
        : 'Passionate about learning, meaningful work, and staying organized.',
      website: '',
      skills: roleDef ? [...roleDef.defaultSkills] : ['Communication', 'Organization'],
      availability:
        params.role === 'daily_wage'
          ? 'Available for shifts'
          : params.role === 'job_seeker'
          ? 'Actively looking'
          : 'Open to opportunities',
      workMode: params.role === 'daily_wage' ? 'On-site' : 'Hybrid',
      experienceYears: params.role === 'student' ? 'In progress' : '3 years',
      expectedRate: roleDef ? roleDef.defaultRate : 'Flexible',
      avatarHue: hue,
    },
    tasks: roleDef ? roleDef.defaultTasks.map((t) => ({ ...t })) : [],
    savedOpportunityIds: roleDef && roleDef.opportunities[0] ? [roleDef.opportunities[0].id] : [],
    appliedOpportunityIds: [],
    weeklyProgress: roleDef ? [...roleDef.defaultWeeklyData] : [1, 2, 1, 3, 2, 1, 0],
  };
}

export function applyRoleDefaultsToAccount(
  account: UserAccount,
  newRole: UserRoleId,
  resetTasks = true
): UserAccount {
  const roleDef = ROLE_MAP[newRole];
  const hue: 'purple' | 'sky' | 'coral' =
    newRole === 'student' || newRole === 'professional'
      ? 'sky'
      : newRole === 'freelancer' || newRole === 'daily_wage'
      ? 'coral'
      : 'purple';

  return {
    ...account,
    role: newRole,
    profile: {
      ...account.profile,
      headline: account.role === null || resetTasks ? roleDef.defaultHeadline : account.profile.headline,
      skills:
        account.profile.skills.length <= 2 || resetTasks
          ? [...roleDef.defaultSkills]
          : account.profile.skills,
      expectedRate: resetTasks ? roleDef.defaultRate : account.profile.expectedRate,
      availability:
        newRole === 'daily_wage'
          ? 'Available for shifts'
          : newRole === 'job_seeker'
          ? 'Actively looking'
          : account.profile.availability,
      workMode: newRole === 'daily_wage' ? 'On-site' : account.profile.workMode,
      avatarHue: hue,
    },
    tasks:
      account.tasks.length === 0 || resetTasks
        ? roleDef.defaultTasks.map((t) => ({ ...t }))
        : account.tasks,
    savedOpportunityIds:
      account.savedOpportunityIds.length === 0 || resetTasks
        ? roleDef.opportunities[0]
          ? [roleDef.opportunities[0].id]
          : []
        : account.savedOpportunityIds,
    weeklyProgress: [...roleDef.defaultWeeklyData],
  };
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
