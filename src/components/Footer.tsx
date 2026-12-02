import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-sky-400/15 bg-[#050B18]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              <span className="text-orange-400">JSR</span>{' '}
              <span className="text-sky-400">AI</span>{' '}
              <span>Guide</span>
            </a>
            <p className="mt-1 text-xs text-slate-400">
              By Buddeshar Majhi · Apna Jamshedpur Guide
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
          >
            <a href="#explore" className="hover:text-orange-400 transition-colors">
              Ghumne ki Jagah
            </a>
            <a href="#food" className="hover:text-sky-400 transition-colors">
              Khaane ki Jagah
            </a>
            <a href="#study" className="hover:text-orange-400 transition-colors">
              College &amp; Study
            </a>
            <a href="#fitness" className="hover:text-sky-400 transition-colors">
              Fitness
            </a>
            <a href="#picks" className="hover:text-orange-400 transition-colors">
              Buddeshar&apos;s Picks
            </a>
            <a href="#assistant" className="hover:text-white transition-colors">
              Hinglish AI
            </a>
          </nav>

          <a
            href="https://www.linkedin.com/in/buddeshar/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-lg border border-sky-400/25 bg-[#0B172E] px-3.5 py-2 text-xs font-semibold text-sky-300 hover:border-orange-400/60 hover:text-orange-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 text-sky-400"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span>Connect on LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 border-t border-sky-400/10 pt-6 text-center sm:text-left">
          <p className="text-xs font-medium text-slate-200 sm:text-sm">
            Made with <span aria-label="love">❤️</span> by{' '}
            <span className="text-orange-400 font-semibold">Buddeshar Majhi</span>{' '}
            <span aria-hidden="true" className="text-sky-400/50">|</span>{' '}
            <span>B.Tech CSE, RVSCET Jamshedpur</span>{' '}
            <span aria-hidden="true" className="text-sky-400/50">|</span>{' '}
            <span className="text-sky-300 font-semibold">Google Student Ambassador</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
