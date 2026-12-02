import { useState } from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { HERO_IMAGE, QUICK_SEARCH_PROMPTS } from '../data/jamshedpurData';

interface HeroSearchProps {
  onSearchSubmit: (query: string) => void;
}

export default function HeroSearch({ onSearchSubmit }: HeroSearchProps) {
  const [query, setQuery] = useState('');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearchSubmit(trimmed);
    setQuery('');
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-sky-400/15 bg-[#060E1E]"
    >
      {/* Background Photography + Dark Blue Scrim */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Evening skyline of Jamshedpur green avenues and Dalma hills at blue hour"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-40"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0A1936] via-[#060E1E] to-[#1A1410]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#060E1E]/75 via-[#09152E]/85 to-[#060E1E]"
        />
      </div>

      {/* Dark Blue + Orange Ambient Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-1/4 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
            <span>Jamshedpur, Jharkhand</span>
            <span aria-hidden="true" className="text-sky-400/60">·</span>
            <span className="text-sky-300">By Buddeshar Majhi</span>
          </p>

          <h1 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Apna Jamshedpur,{' '}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">
              smart Hinglish mein.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Jubilee Park Gate No. 2 ki morning jog se lekar Sakchi ₹10 kadak chai, RVSCET canteen samosa, aur Dimna Lake sunset point tak — kuch bhi pucho JSR Dost se.
          </p>

          {/* Top Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-2.5 rounded-2xl border border-sky-400/25 bg-[#0A1833]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-md focus-within:border-orange-400 sm:flex-row sm:items-center"
          >
            <label htmlFor="jsr-top-search" className="sr-only">
              Ask any question about Jamshedpur
            </label>
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
              <input
                id="jsr-top-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jamshedpur ke baare mein kuch bhi pucho... (e.g. Dimna Lake kaise jaye?)"
                className="min-h-[44px] w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:from-orange-400 hover:to-orange-500 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>Pucho AI se</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {/* Quick Interactive Question Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {QUICK_SEARCH_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSearchSubmit(prompt)}
                className="min-h-[40px] rounded-lg border border-sky-400/20 bg-[#0D1E3D]/90 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-orange-400/60 hover:bg-[#132952] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-sm"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
