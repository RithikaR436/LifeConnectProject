export type UserRoleId =
  | 'student'
  | 'job_seeker'
  | 'professional'
  | 'freelancer'
  | 'daily_wage';

export type AppView =
  | 'landing'
  | 'login'
  | 'register'
  | 'role-select'
  | 'dashboard'
  | 'opportunities'
  | 'profile';

export type AvailabilityOption =
  | 'Open to opportunities'
  | 'Actively looking'
  | 'Available for shifts'
  | 'Focused on current work';

export type WorkModeOption = 'On-site' | 'Remote' | 'Hybrid' | 'Flexible';

export interface ProfileData {
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  bio: string;
  website: string;
  skills: string[];
  availability: AvailabilityOption;
  workMode: WorkModeOption;
  experienceYears: string;
  expectedRate: string;
  avatarHue: 'purple' | 'sky' | 'coral' | 'plum';
}

export interface DashboardTask {
  id: string;
  title: string;
  category: string;
  dueLabel: string;
  completed: boolean;
  priority: 'High' | 'Normal';
}

export interface UserAccount {
  id: string;
  email: string;
  passwordHash: string;
  role: UserRoleId | null;
  createdAt: string;
  profile: ProfileData;
  tasks: DashboardTask[];
  savedOpportunityIds: string[];
  appliedOpportunityIds: string[];
  weeklyProgress: number[];
}

export interface OpportunityItem {
  id: string;
  role: UserRoleId;
  title: string;
  organization: string;
  location: string;
  mode: string;
  compensation: string;
  category: string;
  postedLabel: string;
  summary: string;
  requirements: string[];
  actionLabel: string;
  appliedLabel: string;
}

export interface RoleDefinition {
  id: UserRoleId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  softBg: string;
  inkClass: string;
  borderClass: string;
  solidBgClass: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  primaryActionLabel: string;
  highlights: string[];
  dashboardHeading: string;
  dashboardSubtext: string;
  weeklyChartTitle: string;
  weeklyChartUnit: string;
  taskCategories: string[];
  defaultTasks: DashboardTask[];
  defaultSkills: string[];
  defaultHeadline: string;
  defaultRate: string;
  defaultWeeklyData: number[];
  opportunities: OpportunityItem[];
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}
