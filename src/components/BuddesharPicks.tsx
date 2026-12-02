import { ArrowUpRight, Coffee, Flame, Footprints, MapPin, Sunset } from 'lucide-react';
import { BUDDESHAR_PICKS, type PersonalPick } from '../data/jamshedpurData';

interface BuddesharPicksProps {
  onAskPick: (prompt: string) => void;
}

function getPickIcon(id: string) {
  switch (id) {
    case 'rvscet-canteen':
      return Coffee;
    case 'my-jogging-spot':
      return Footprints;
    case 'mera-chai-wala':
      return Flame;
    case 'dimna-sunset':
      return Sunset;
    case 'bistupur-food-street':
    default:
      return MapPin;
  }
}

function PickCard({
  pick,
  featured,
  onAskPick,
}: {
  pick: PersonalPick;
  featured: boolean;
  onAskPick: (prompt: string) => void;
}) {
  const Icon = getPickIcon(pick.id);

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-sky-400/15 bg-[#0B172E] p-5 sm:p-6 transition-colors duration-200 hover:border-orange-400/45 ${
        featured ? 'lg:col-span-3' : 'lg:col-span-2'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-orange-400">
              {pick.number} · {pick.location}
            </p>
            <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
              {pick.title}
            </h3>
          </div>
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400"
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
          {pick.description}
        </p>
      </div>

      <div className="mt-5 border-t border-sky-400/15 pt-4">
        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
          <span className="font-semibold text-orange-400">
            Buddeshar&apos;s Tip:
          </span>{' '}
          {pick.buddesharTip}
        </p>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => onAskPick(pick.aiPrompt)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-400/15 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-orange-500 hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <span>Ask JSR Dost</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function BuddesharPicks({ onAskPick }: BuddesharPicksProps) {
  return (
    <section
      id="picks"
      aria-labelledby="picks-heading"
      className="scroll-mt-20 border-t border-sky-400/15 bg-[#071124]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
              By Buddeshar Majhi
            </p>
            <h2
              id="picks-heading"
              className="font-display mt-1 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Buddeshar&apos;s Picks - Meri Pasand
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Meri daily adda, morning jogging spot, ₹10 chai, aur doston ke saath sham bitane ki 5 personal favourite jagah.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {BUDDESHAR_PICKS.map((pick, index) => (
            <PickCard
              key={pick.id}
              pick={pick}
              featured={index < 2}
              onAskPick={onAskPick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
