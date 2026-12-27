import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Briefcase,
  GraduationCap,
  Laptop,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { ROLES, COMMUNITY_STORIES, PLATFORM_STATS } from '../../data/roles';
import type { UserRoleId } from '../../types/lifeconnect';
import { SafeImage } from '../ui/SafeImage';
import { BrandMark } from '../ui/BrandMark';

interface LandingPageProps {
  onStartWithRole: (roleId?: UserRoleId) => void;
  onOpenLogin: () => void;
  onDemoRole: (roleId: UserRoleId) => void;
  onNotify: (text: string, tone?: 'success' | 'info' | 'error') => void;
}

const ROLE_ICON_MAP = {
  student: GraduationCap,
  job_seeker: Briefcase,
  professional: TrendingUp,
  freelancer: Laptop,
  daily_wage: Wrench,
};

export function LandingPage({
  onStartWithRole,
  onOpenLogin,
  onDemoRole,
  onNotify,
}: LandingPageProps) {
  const [previewRoleId, setPreviewRoleId] = useState<UserRoleId>('student');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const previewRole = ROLES.find((r) => r.id === previewRoleId) ?? ROLES[0];

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    onNotify('You are subscribed to monthly LifeConnect product updates.', 'success');
  };

  return (
    <main className="min-h-screen bg-[#F4F1FC]">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6 animate-fade-up">
            <p className="text-sm font-medium text-[#5B3CE6]">
              One platform for everyone
            </p>
            <h1
              className="mt-3 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1B1633]"
              style={{ textWrap: 'balance' }}
            >
              Every career path, organized in one calm workspace.
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-[#514A6B]">
              Whether you are finishing a degree, applying for jobs, growing in your role,
              managing freelance clients, or picking up daily local shifts, LifeConnect brings
              your tasks, opportunities, and profile together without clutter.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartWithRole()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5B3CE6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Create Free Account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold text-[#1B1633] hover:text-[#5B3CE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline"
              >
                Sign in
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#70688B]">
              <span>Students</span>
              <span aria-hidden="true">·</span>
              <span>Job seekers</span>
              <span aria-hidden="true">·</span>
              <span>Professionals</span>
              <span aria-hidden="true">·</span>
              <span>Freelancers</span>
              <span aria-hidden="true">·</span>
              <span>Daily wage workers</span>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-in">
            <div className="relative h-full min-h-[290px] sm:min-h-[380px] overflow-hidden rounded-2xl bg-white shadow-[0_14px_40px_rgba(45,30,110,0.08)]">
              <SafeImage
                src="/src/assets/images/hero_lifeconnect_community_1798349997910.jpg"
                alt="Diverse group of students, freelancers, and skilled workers collaborating in a bright sunlit hub"
                className="h-full w-full object-cover lg:h-full"
                fallbackLabel="LifeConnect Community Hub"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1B1633]/60 via-[#1B1633]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-white">
                <p className="text-sm font-medium">
                  Built for real schedules, clear pay, and everyday progress
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-b border-[#DFD8F2] py-6 md:grid-cols-4 md:gap-8">
          {PLATFORM_STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl font-bold tracking-tight text-[#1B1633] tabular-nums sm:text-[28px]">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-[#514A6B]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric Role Showcase */}
      <section id="roles" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5B3CE6]">Who LifeConnect serves</p>
            <h2
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1B1633]"
              style={{ textWrap: 'balance' }}
            >
              Five distinct workspaces shaped around how you actually work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#514A6B]">
            Pick your path during signup and switch anytime from your profile without losing your
            account details.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-6">
          {ROLES.map((role, index) => {
            const customSpan =
              index === 0
                ? 'md:col-span-3'
                : index === 1
                ? 'md:col-span-3'
                : index === 2
                ? 'md:col-span-2'
                : index === 3
                ? 'md:col-span-2'
                : 'md:col-span-2';
            const Icon = ROLE_ICON_MAP[role.id];

            return (
              <article
                key={role.id}
                className={`${customSpan} group flex flex-col overflow-hidden rounded-2xl border border-[#DFD8F2] bg-white transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE6FA]">
                  <SafeImage
                    src={role.image}
                    alt={role.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={role.name}
                    accentHex={role.accentHex}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-[#1B1633]">
                      {role.name}
                    </h3>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${role.softBg} ${role.inkClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#514A6B] flex-1">
                    {role.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#70688B]">
                    <span>{role.primaryMetricLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1B1633] tabular-nums">
                      {role.primaryMetricValue}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#F0ECFA] pt-4">
                    <button
                      type="button"
                      onClick={() => onStartWithRole(role.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3CE6] hover:text-[#4A2CD0] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Join as {role.name}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDemoRole(role.id)}
                      className="text-xs font-medium text-[#70688B] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Try preview
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How It Works + Interactive Workspace Preview */}
      <section id="how-it-works" className="bg-white border-y border-[#DFD8F2]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#0369A1]">How it works</p>
              <h2
                className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-[#1B1633]"
                style={{ textWrap: 'balance' }}
              >
                Start simple, grow at your own pace.
              </h2>

              <ol className="mt-8 divide-y divide-[#ECE6FA]">
                {[
                  {
                    step: '01. Choose your role',
                    body: 'Select Student, Job Seeker, Working Professional, Freelancer, or Daily Wage Worker so every screen shows what matters to you.',
                  },
                  {
                    step: '02. Review clear opportunities',
                    body: 'See transparent hourly rates, salaries, fixed project budgets, and shift start times before you commit or apply.',
                  },
                  {
                    step: '03. Track tasks and profile',
                    body: 'Keep your skills, availability, weekly schedule, and applications updated inside one responsive dashboard.',
                  },
                ].map((item) => (
                  <li key={item.step} className="py-5 first:pt-0">
                    <h3 className="font-display text-lg font-semibold text-[#1B1633]">
                      {item.step}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#514A6B]">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DFD8F2] bg-[#F9F7FE] p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#1B1633]">
                    Interactive workspace preview
                  </span>
                  <div
                    role="tablist"
                    aria-label="Preview role workspace"
                    className="flex flex-wrap gap-1 rounded-lg bg-[#ECE6FA] p-1"
                  >
                    {ROLES.map((role) => {
                      const active = role.id === previewRoleId;
                      return (
                        <button
                          key={role.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setPreviewRoleId(role.id)}
                          className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-white text-[#1B1633] shadow-sm'
                              : 'text-[#514A6B] hover:text-[#1B1633]'
                          }`}
                        >
                          {role.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E4DCF5] pt-5 animate-fade-in" key={previewRole.id}>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#1B1633]">
                        {previewRole.dashboardHeading}
                      </h3>
                      <p className="mt-1 text-sm text-[#514A6B]">{previewRole.dashboardSubtext}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <div className="text-xs text-[#70688B]">{previewRole.primaryMetricLabel}</div>
                      <div className="font-display text-2xl font-bold text-[#5B3CE6] tabular-nums">
                        {previewRole.primaryMetricValue}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-[#E9E2F8]">
                    {previewRole.opportunities.slice(0, 3).map((opp) => (
                      <li
                        key={opp.id}
                        className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#1B1633] truncate">
                            {opp.title}
                          </div>
                          <div className="mt-0.5 text-xs text-[#70688B]">
                            <span>{opp.organization}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{opp.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className="font-mono text-xs font-medium text-[#1B1633] tabular-nums">
                            {opp.compensation}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#514A6B]">
                      {previewRole.highlights.slice(0, 2).map((h) => (
                        <span key={h} className="inline-flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
                          {h}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onDemoRole(previewRole.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B3CE6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4A2CD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open live workspace
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stories (Proof Adjacent to Claims) */}
      <section id="stories" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C94534]">Member outcomes</p>
          <h2
            className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-[#1B1633]"
            style={{ textWrap: 'balance' }}
          >
            Built around real goals across every stage of work.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {COMMUNITY_STORIES.map((story) => (
            <figure
              key={story.name}
              className="flex flex-col justify-between border-t border-[#D6CCF0] pt-6"
            >
              <blockquote className="text-[15px] leading-[1.65] text-[#1B1633]">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <div className={`text-xs font-semibold ${story.accent}`}>{story.outcome}</div>
                <div className="mt-2 text-sm font-semibold text-[#1B1633]">{story.name}</div>
                <div className="text-xs text-[#70688B]">
                  {story.role}
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  {story.location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Conversion & Quiet Updates */}
      <section id="updates" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-[#1B1633] px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ready to bring your learning, work, and schedule together?
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#CFC8E8]">
                Create your free account in two minutes or leave your email for monthly updates
                on new local shifts, grants, and platform tools.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartWithRole()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF7E6B] px-6 py-3 text-sm font-semibold text-[#1B1633] hover:bg-[#FF9282] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign in
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleNewsletter} noValidate className="space-y-3">
                <label htmlFor="updates-email" className="block text-sm font-medium text-[#E5E0F5]">
                  Get monthly platform updates
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="updates-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@example.com"
                    className="h-11 flex-1 rounded-lg border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-[#B9B0D8] focus:border-[#7DD3FC] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-11 rounded-lg bg-white px-5 text-sm font-semibold text-[#1B1633] hover:bg-[#F4F1FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-[#FFB3A8]">{newsletterError}</p>
                )}
                {newsletterSubmitted && (
                  <p className="text-xs text-[#7DD3FC]">
                    Thanks for subscribing. We only send useful monthly updates.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DFD8F2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <div>
            <BrandMark />
            <p className="mt-2 text-xs text-[#70688B]">
              One platform for students, job seekers, professionals, freelancers, and daily wage workers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#514A6B]">
            <a href="#roles" className="hover:text-[#1B1633] transition-colors">Who it helps</a>
            <a href="#how-it-works" className="hover:text-[#1B1633] transition-colors">How it works</a>
            <a href="#stories" className="hover:text-[#1B1633] transition-colors">Stories</a>
            <button
              type="button"
              onClick={onOpenLogin}
              className="hover:text-[#1B1633] transition-colors cursor-pointer"
            >
              Sign in
            </button>
          </div>
          <p className="text-xs text-[#70688B]">
            © {new Date().getFullYear()} LifeConnect
          </p>
        </div>
      </footer>
    </main>
  );
}
