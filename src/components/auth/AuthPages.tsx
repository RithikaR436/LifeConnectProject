import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Check } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { SafeImage } from '../ui/SafeImage';
import { ROLE_MAP, ROLES } from '../../data/roles';
import type { UserRoleId } from '../../types/lifeconnect';

interface AuthPagesProps {
  mode: 'login' | 'register';
  preselectedRole: UserRoleId | null;
  onSwitchMode: (mode: 'login' | 'register') => void;
  onBackHome: () => void;
  onLogin: (email: string, password: string) => string | null;
  onRegister: (params: {
    fullName: string;
    email: string;
    password: string;
    role: UserRoleId | null;
  }) => string | null;
  onDemoLogin: (roleId: UserRoleId) => void;
}

export function AuthPages({
  mode,
  preselectedRole,
  onSwitchMode,
  onBackHome,
  onLogin,
  onRegister,
  onDemoLogin,
}: AuthPagesProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');

  const roleDef = preselectedRole ? ROLE_MAP[preselectedRole] : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Enter a valid email address.');
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 2) {
        setFormError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setFormError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setFormError('Passwords do not match.');
        return;
      }
      const err = onRegister({
        fullName: fullName.trim(),
        email: cleanEmail,
        password,
        role: preselectedRole,
      });
      if (err) setFormError(err);
      return;
    }

    if (!password) {
      setFormError('Enter your password to sign in.');
      return;
    }
    const err = onLogin(cleanEmail, password);
    if (err) setFormError(err);
  };

  return (
    <div className="min-h-screen bg-[#F4F1FC] flex flex-col">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <BrandMark onClick={onBackHome} />
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#514A6B] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </button>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-8 sm:px-8 sm:py-12">
        <div className="grid w-full overflow-hidden rounded-2xl border border-[#DFD8F2] bg-white shadow-[0_18px_50px_rgba(45,30,110,0.07)] lg:grid-cols-12">
          {/* Form Column */}
          <div className="p-6 sm:p-10 lg:col-span-6 xl:p-12 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Account access mode"
                className="inline-flex rounded-lg bg-[#F4F1FC] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setFormError('');
                    onSwitchMode('login');
                  }}
                  className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-[#1B1633] shadow-sm'
                      : 'text-[#514A6B] hover:text-[#1B1633]'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => {
                    setFormError('');
                    onSwitchMode('register');
                  }}
                  className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-[#1B1633] shadow-sm'
                      : 'text-[#514A6B] hover:text-[#1B1633]'
                  }`}
                >
                  Create account
                </button>
              </div>

              <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#1B1633]">
                {mode === 'login' ? 'Welcome back' : 'Create your LifeConnect account'}
              </h1>
              <p className="mt-2 text-sm text-[#514A6B]">
                {mode === 'login'
                  ? 'Sign in to access your tasks, saved opportunities, and profile.'
                  : roleDef
                  ? `You will start in the ${roleDef.name} workspace and can switch roles anytime.`
                  : 'Set up your account first, then pick the role that matches your goals.'}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-fullname" className="block text-sm font-medium text-[#1B1633]">
                      Full name
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Rivera"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-sm font-medium text-[#1B1633]">
                    Email address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="auth-password" className="block text-sm font-medium text-[#1B1633]">
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'login' ? 'Enter your password' : 'At least 6 characters'}
                      className="h-11 w-full rounded-lg border border-[#D8D0EC] bg-white pl-3.5 pr-11 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#70688B] hover:text-[#1B1633] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-confirm" className="block text-sm font-medium text-[#1B1633]">
                      Confirm password
                    </label>
                    <input
                      id="auth-confirm"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat your password"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D0EC] bg-white px-3.5 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
                    />
                  </div>
                )}

                {formError && (
                  <p role="alert" className="rounded-lg bg-[#FFF0EE] px-3.5 py-2.5 text-sm text-[#C94534]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#5B3CE6] px-5 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors cursor-pointer"
                >
                  {mode === 'login' ? 'Sign in to workspace' : 'Continue to LifeConnect'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-7 border-t border-[#ECE6FA] pt-5">
                <p className="text-xs text-[#70688B]">
                  Or jump straight into a sample workspace saved locally in your browser:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ROLES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onDemoLogin(r.id)}
                      className="rounded-md border border-[#DFD8F2] bg-[#F9F7FE] px-3 py-1.5 text-xs font-medium text-[#1B1633] hover:border-[#5B3CE6] hover:text-[#5B3CE6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#70688B]">
                Accounts on this preview are stored privately in your browser’s local storage.
              </p>
            </div>
          </div>

          {/* Editorial Media Column */}
          <div className="relative hidden lg:block lg:col-span-6 bg-[#1B1633]">
            <SafeImage
              src={
                roleDef
                  ? roleDef.image
                  : '/src/assets/images/hero_lifeconnect_community_1798349997910.jpg'
              }
              alt={
                roleDef
                  ? roleDef.imageAlt
                  : 'People studying, freelancing, and checking daily schedules in a sunlit hub'
              }
              className="h-full w-full object-cover opacity-90"
              fallbackLabel="LifeConnect"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1633]/88 via-[#1B1633]/30 to-[#1B1633]/10" />
            <div className="absolute inset-x-0 bottom-0 p-10 text-white">
              <p className="text-sm font-medium text-[#7DD3FC]">
                {roleDef ? `${roleDef.name} workspace` : 'One account, five paths'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-snug">
                {roleDef
                  ? roleDef.tagline
                  : 'Designed for students, job seekers, professionals, freelancers, and daily wage workers.'}
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm text-[#E5E0F5]">
                {(roleDef
                  ? roleDef.highlights
                  : [
                      'Clear hourly pay, salaries, and project budgets upfront',
                      'Actionable weekly planner tailored to your role',
                      'Complete profile you can update or switch anytime',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#FF7E6B] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
