import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';

interface NavbarProps {
  isSignedIn: boolean;
  onGoHome: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenDashboard: () => void;
}

export function Navbar({
  isSignedIn,
  onGoHome,
  onOpenAuth,
  onOpenDashboard,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Who it helps', href: '#roles' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Stories', href: '#stories' },
    { label: 'Updates', href: '#updates' },
  ];

  const handlePrimary = () => {
    setMobileOpen(false);
    if (isSignedIn) {
      onOpenDashboard();
    } else {
      onOpenAuth('register');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFD8F2] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single brand wordmark */}
        <BrandMark onClick={onGoHome} />

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#514A6B] hover:text-[#1B1633] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrimary}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#5B3CE6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSignedIn ? 'Open Dashboard' : 'Get Started'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-[#1B1633] hover:bg-[#F4F1FC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFD8F2] bg-white px-5 pb-5 pt-3 animate-fade-in">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F1ECFA] py-3 text-[15px] font-medium text-[#1B1633]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handlePrimary}
              className="w-full rounded-lg bg-[#5B3CE6] px-4 py-3 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors cursor-pointer"
            >
              {isSignedIn ? 'Open Dashboard' : 'Create Free Account'}
            </button>
            {!isSignedIn && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full rounded-lg border border-[#DFD8F2] bg-white px-4 py-3 text-sm font-semibold text-[#1B1633] hover:bg-[#F4F1FC] transition-colors cursor-pointer"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
