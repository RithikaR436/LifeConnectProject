import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Briefcase,
  GraduationCap,
  Laptop,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { ROLES } from '../../data/roles';
import type { UserRoleId } from '../../types/lifeconnect';
import { BrandMark } from '../ui/BrandMark';
import { SafeImage } from '../ui/SafeImage';

interface RoleSelectionPageProps {
  userName: string;
  currentRole: UserRoleId | null;
  onConfirmRole: (roleId: UserRoleId, resetWorkspace: boolean) => void;
  onCancel?: () => void;
}

const ROLE_ICON_MAP = {
  student: GraduationCap,
  job_seeker: Briefcase,
  professional: TrendingUp,
  freelancer: Laptop,
  daily_wage: Wrench,
};

export function RoleSelectionPage({
  userName,
  currentRole,
  onConfirmRole,
  onCancel,
}: RoleSelectionPageProps) {
  const [selected, setSelected] = useState<UserRoleId>(currentRole ?? 'student');
  const [resetDefaults, setResetDefaults] = useState(currentRole === null);

  const selectedRole = ROLES.find((r) => r.id === selected) ?? ROLES[0];

  return (
    <div className="min-h-screen bg-[#F4F1FC] flex flex-col">
      <header className="border-b border-[#DFD8F2] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <BrandMark />
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-sm font-medium text-[#514A6B] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to dashboard
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#5B3CE6]">
            {currentRole ? 'Switch your workspace role' : `Welcome, ${userName.split(' ')[0] || 'there'}`}
          </p>
          <h1
            className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#1B1633]"
            style={{ textWrap: 'balance' }}
          >
            Choose the path that best fits what you do today.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#514A6B]">
            Your dashboard, task categories, and featured opportunities adapt automatically. You
            can change roles anytime from your profile.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Select your LifeConnect role"
          className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ROLES.map((role) => {
            const isSelected = selected === role.id;
            const Icon = ROLE_ICON_MAP[role.id];

            return (
              <button
                key={role.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelected(role.id)}
                className={`group text-left flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#5B3CE6] ring-2 ring-[#5B3CE6]/20 shadow-[0_12px_30px_rgba(91,60,230,0.1)]'
                    : 'border-[#DFD8F2] hover:border-[#B9AAE9]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE6FA]">
                  <SafeImage
                    src={role.image}
                    alt={role.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={role.name}
                    accentHex={role.accentHex}
                  />
                  <span
                    className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[#5B3CE6] bg-[#5B3CE6] text-white'
                        : 'border-white/70 bg-white/85 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-[#1B1633]">
                      {role.name}
                    </h2>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${role.softBg} ${role.inkClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#514A6B] flex-1">
                    {role.tagline}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#F0ECFA] pt-3 text-xs text-[#514A6B]">
                    {role.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 text-[#5B3CE6] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <div className="text-sm font-semibold text-[#1B1633]">
              Selected: {selectedRole.name}
            </div>
            {currentRole && currentRole !== selected ? (
              <label className="mt-1.5 inline-flex items-center gap-2 text-xs text-[#514A6B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={resetDefaults}
                  onChange={(e) => setResetDefaults(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#5B3CE6]"
                />
                Load starter checklist and skills for {selectedRole.name}
              </label>
            ) : (
              <p className="mt-0.5 text-xs text-[#70688B]">
                {selectedRole.dashboardSubtext}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onConfirmRole(selected, resetDefaults || currentRole === null)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5B3CE6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Continue to {selectedRole.name} Dashboard
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </main>
    </div>
  );
}
