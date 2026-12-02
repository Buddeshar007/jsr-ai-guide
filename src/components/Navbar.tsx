import { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';

interface NavbarProps {
  onAskAiClick: () => void;
}

const NAV_LINKS = [
  { label: 'Explore', href: '#explore' },
  { label: 'Food', href: '#food' },
  { label: 'Study', href: '#study' },
  { label: 'Fitness', href: '#fitness' },
  { label: 'My Picks', href: '#picks' },
];

export default function Navbar({ onAskAiClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-400/15 bg-[#060E1E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Lockup (Large Title + Small Byline) */}
        <a
          href="#top"
          className="flex flex-col leading-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md py-1"
        >
          <span className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
            <span className="text-orange-400">JSR</span>{' '}
            <span className="text-sky-400">AI</span>{' '}
            <span>Guide</span>
          </span>
          <span className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-300">
            By Buddeshar Majhi
          </span>
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-orange-400 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onAskAiClick();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-orange-400 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060E1E]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sky-400/20 text-slate-200 hover:bg-sky-500/10 md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-sky-400/15 bg-[#09152B] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNav(link.href)}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-slate-200 hover:bg-sky-500/10 hover:text-orange-400 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
