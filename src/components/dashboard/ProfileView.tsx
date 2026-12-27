import { useState, type FormEvent } from 'react';
import { Plus, X, Repeat, Trash2 } from 'lucide-react';
import type {
  AvailabilityOption,
  ProfileData,
  RoleDefinition,
  UserAccount,
  WorkModeOption,
} from '../../types/lifeconnect';
import { getInitials } from '../../utils/storage';

interface ProfileViewProps {
  account: UserAccount;
  role: RoleDefinition;
  onSaveProfile: (updated: ProfileData) => void;
  onOpenRoleSwitch: () => void;
  onDeleteAccount: () => void;
}

const AVATAR_COLORS: Array<{ id: ProfileData['avatarHue']; label: string; bg: string }> = [
  { id: 'purple', label: 'Royal Purple', bg: 'bg-[#5B3CE6]' },
  { id: 'sky', label: 'Sky Blue', bg: 'bg-[#0284C7]' },
  { id: 'coral', label: 'Soft Coral', bg: 'bg-[#E05643]' },
  { id: 'plum', label: 'Deep Indigo', bg: 'bg-[#341E9E]' },
];

const AVAILABILITY_OPTIONS: AvailabilityOption[] = [
  'Open to opportunities',
  'Actively looking',
  'Available for shifts',
  'Focused on current work',
];

const WORK_MODE_OPTIONS: WorkModeOption[] = ['On-site', 'Remote', 'Hybrid', 'Flexible'];

export function ProfileView({
  account,
  role,
  onSaveProfile,
  onOpenRoleSwitch,
  onDeleteAccount,
}: ProfileViewProps) {
  const [form, setForm] = useState<ProfileData>({ ...account.profile });
  const [skillInput, setSkillInput] = useState('');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const initials = getInitials(form.fullName || account.profile.fullName);
  const currentHueBg =
    AVATAR_COLORS.find((c) => c.id === form.avatarHue)?.bg ?? 'bg-[#5B3CE6]';

  const handleAddSkill = () => {
    const cleaned = skillInput.trim();
    if (!cleaned) return;
    if (form.skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      setSkillInput('');
      return;
    }
    setForm((prev) => ({ ...prev, skills: [...prev.skills, cleaned] }));
    setSkillInput('');
  };

  const handleRemoveSkill = (skill: string) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (form.website.trim() && !/^https?:\/\/.+/.test(form.website.trim())) {
      setError('Website URL should start with https:// or http://.');
      return;
    }
    setError('');
    onSaveProfile({
      ...form,
      fullName: form.fullName.trim(),
      headline: form.headline.trim(),
      location: form.location.trim(),
      phone: form.phone.trim(),
      bio: form.bio.trim(),
      website: form.website.trim(),
      expectedRate: form.expectedRate.trim(),
    });
  };

  const completenessChecks = [
    Boolean(form.fullName.trim()),
    Boolean(form.headline.trim()),
    Boolean(form.location.trim()),
    Boolean(form.bio.trim()),
    form.skills.length >= 3,
    Boolean(form.expectedRate.trim()),
  ];
  const completenessPct = Math.round(
    (completenessChecks.filter(Boolean).length / completenessChecks.length) * 100
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1633]">
            Profile & preferences
          </h1>
          <p className="mt-1 text-sm text-[#514A6B]">
            Keep your personal details, skills, and availability current for your {role.name} workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenRoleSwitch}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#DFD8F2] bg-white px-4 py-2 text-sm font-semibold text-[#1B1633] hover:border-[#5B3CE6] hover:text-[#5B3CE6] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Repeat className="h-4 w-4" aria-hidden="true" />
          Switch role ({role.name})
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Profile Preview Card */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-[#DFD8F2] bg-white p-6">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white ${currentHueBg}`}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#1B1633] truncate">
                  {form.fullName || 'Your Name'}
                </h2>
                <p className="text-xs text-[#70688B] truncate">{account.email}</p>
                <p className="mt-1 text-xs font-medium text-[#5B3CE6]">{role.name}</p>
              </div>
            </div>

            <div className="mt-5">
              <span className="text-xs text-[#70688B]">Avatar accent</span>
              <div className="mt-2 flex items-center gap-2.5">
                {AVATAR_COLORS.map((color) => {
                  const active = form.avatarHue === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, avatarHue: color.id }))}
                      aria-label={`Choose ${color.label} avatar color`}
                      aria-pressed={active}
                      className={`h-7 w-7 rounded-full ${color.bg} transition-transform cursor-pointer ${
                        active ? 'ring-2 ring-offset-2 ring-[#5B3CE6] scale-105' : 'opacity-80 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[#F0ECFA] pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#514A6B]">Profile completeness</span>
                <span className="font-mono font-semibold text-[#1B1633] tabular-nums">
                  {completenessPct}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EEE9FD]">
                <div
                  className="h-full rounded-full bg-[#5B3CE6] transition-all duration-300"
                  style={{ width: `${completenessPct}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#70688B]">
                Add a short bio, location, and at least three skills so others understand your background quickly.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DFD8F2] bg-white p-5">
            <h3 className="text-sm font-semibold text-[#1B1633]">Account data</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#70688B]">
              Your profile and checklist are saved locally in this browser.
            </p>
            {confirmDelete ? (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-medium text-[#C94534]">
                  Delete this local account and sign out?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onDeleteAccount}
                    className="rounded-lg bg-[#C94534] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#AD3728] cursor-pointer"
                  >
                    Yes, delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg px-3 py-2 text-xs font-medium text-[#514A6B] hover:text-[#1B1633] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#C94534] hover:underline cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove local account
              </button>
            )}
          </div>
        </aside>

        {/* Editable Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-2xl border border-[#DFD8F2] bg-white p-6 sm:p-8 space-y-6"
        >
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1B1633]">
              Personal & work details
            </h2>
            <p className="mt-0.5 text-xs text-[#70688B]">
              Changes apply immediately after saving.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-sm font-medium text-[#1B1633]">
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-location" className="block text-sm font-medium text-[#1B1633]">
                City / neighborhood
              </label>
              <input
                id="prof-location"
                type="text"
                value={form.location}
                onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                placeholder="Austin, TX"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-headline" className="block text-sm font-medium text-[#1B1633]">
              Short headline
            </label>
            <input
              id="prof-headline"
              type="text"
              value={form.headline}
              onChange={(e) => setForm((prev) => ({ ...prev, headline: e.target.value }))}
              placeholder="e.g., Final-year design student, or Experienced site technician"
              className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-sm font-medium text-[#1B1633]">
              About you
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              placeholder="Share what you are working toward, what experience you bring, or what kind of opportunities fit best."
              className="mt-1.5 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 py-2.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none resize-y"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-phone" className="block text-sm font-medium text-[#1B1633]">
                Phone number (optional)
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="+1 (555) 234-5678"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-website" className="block text-sm font-medium text-[#1B1633]">
                Portfolio or link (optional)
              </label>
              <input
                id="prof-website"
                type="url"
                value={form.website}
                onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                placeholder="https://yourportfolio.com"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 border-t border-[#F0ECFA] pt-6">
            <div>
              <label htmlFor="prof-avail" className="block text-sm font-medium text-[#1B1633]">
                Availability
              </label>
              <select
                id="prof-avail"
                value={form.availability}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    availability: e.target.value as AvailabilityOption,
                  }))
                }
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              >
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-mode" className="block text-sm font-medium text-[#1B1633]">
                Work mode
              </label>
              <select
                id="prof-mode"
                value={form.workMode}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    workMode: e.target.value as WorkModeOption,
                  }))
                }
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              >
                {WORK_MODE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-rate" className="block text-sm font-medium text-[#1B1633]">
                Rate / target pay
              </label>
              <input
                id="prof-rate"
                type="text"
                value={form.expectedRate}
                onChange={(e) => setForm((prev) => ({ ...prev, expectedRate: e.target.value }))}
                placeholder="$22 / hr"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
            </div>
          </div>

          {/* Skills Manager */}
          <div className="border-t border-[#F0ECFA] pt-6">
            <label htmlFor="prof-skill-input" className="block text-sm font-medium text-[#1B1633]">
              Skills & strengths
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="prof-skill-input"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Add a skill (press Enter)"
                className="h-10 flex-1 rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD8F2] bg-[#F9F7FE] px-4 text-sm font-semibold text-[#5B3CE6] hover:bg-[#EEE9FD] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add
              </button>
            </div>

            {form.skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {form.skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label={`Remove skill ${skill}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#DFD8F2] bg-[#F9F7FE] px-2.5 py-1 text-xs font-medium text-[#1B1633] hover:border-[#C94534] hover:text-[#C94534] transition-colors cursor-pointer"
                  >
                    <span>{skill}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-[#FFF0EE] px-3.5 py-2.5 text-sm text-[#C94534]">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#F0ECFA] pt-5">
            <button
              type="button"
              onClick={() => {
                setForm({ ...account.profile });
                setError('');
              }}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#514A6B] hover:text-[#1B1633] cursor-pointer"
            >
              Reset changes
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#5B3CE6] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors cursor-pointer"
            >
              Save profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
