import { useState } from 'react';
import { ArrowUpRight, Clock, Compass, Dumbbell, GraduationCap, MapPin, Utensils } from 'lucide-react';
import { CATEGORY_CARDS, type CategoryCardData } from '../data/jamshedpurData';

interface CategoryShowcaseProps {
  onAskSpot: (prompt: string) => void;
}

function getCategoryIcon(id: string) {
  switch (id) {
    case 'explore':
      return Compass;
    case 'food':
      return Utensils;
    case 'study':
      return GraduationCap;
    case 'fitness':
      return Dumbbell;
    default:
      return MapPin;
  }
}

function BigCategoryCard({
  card,
  onAskSpot,
}: {
  card: CategoryCardData;
  onAskSpot: (prompt: string) => void;
}) {
  const [selectedSpotId, setSelectedSpotId] = useState(card.spots[0].id);
  const [imgError, setImgError] = useState(false);

  const activeSpot =
    card.spots.find((spot) => spot.id === selectedSpotId) ?? card.spots[0];

  const isOrange = card.accent === 'orange';
  const Icon = getCategoryIcon(card.id);

  return (
    <article
      id={card.id}
      className="scroll-mt-20 flex flex-col overflow-hidden rounded-2xl border border-sky-400/15 bg-[#0B172E] transition-colors duration-200 hover:border-orange-400/40"
    >
      {/* Visual Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102242]">
        {!imgError ? (
          <img
            src={card.image}
            alt={card.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F2347] via-[#0B172E] to-[#1D1612] p-6 text-center">
            <Icon
              className={`h-10 w-10 ${isOrange ? 'text-orange-400' : 'text-sky-400'}`}
              aria-hidden="true"
            />
            <span className="font-display text-lg font-semibold text-slate-200">
              {card.title}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B172E] via-[#0B172E]/50 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p
            className={`font-mono-tabular text-xs font-medium tracking-wider ${
              isOrange ? 'text-orange-400' : 'text-sky-300'
            }`}
          >
            {card.indexLabel} · Jamshedpur Highlight
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {card.title}
          </h3>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            {card.subtitle}
          </p>
        </div>
      </div>

      {/* Card Body: Interactive Spot Tabs + Detailed Spotlight */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div
            role="tablist"
            aria-label={`${card.title} locations`}
            className="flex flex-wrap gap-2"
          >
            {card.spots.map((spot) => {
              const isSelected = spot.id === activeSpot.id;
              return (
                <button
                  key={spot.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSpotId(spot.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                    isSelected
                      ? isOrange
                        ? 'bg-orange-500 text-slate-950 focus-visible:ring-orange-400'
                        : 'bg-sky-400 text-slate-950 focus-visible:ring-sky-300'
                      : 'bg-[#122447] text-slate-200 hover:bg-[#18315E] hover:text-white focus-visible:ring-sky-400'
                  }`}
                >
                  {spot.name}
                </button>
              );
            })}
          </div>

          <div className="mt-5 border-t border-sky-400/15 pt-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-white font-medium">
                <MapPin
                  className={`h-3.5 w-3.5 ${isOrange ? 'text-orange-400' : 'text-sky-400'}`}
                  aria-hidden="true"
                />
                {activeSpot.area}
              </span>
              <span aria-hidden="true" className="text-sky-400/50">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono-tabular text-slate-300">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {activeSpot.bestTime}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              {activeSpot.summary}
            </p>

            {/* Buddeshar's Tip on every card */}
            <p className="mt-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              <span className="font-semibold text-orange-400">
                Buddeshar&apos;s Tip:
              </span>{' '}
              {activeSpot.buddesharTip}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-sky-400/15 pt-4">
          <span className="text-xs text-slate-400">
            Route ya timing puchna hai?
          </span>
          <button
            type="button"
            onClick={() => onAskSpot(activeSpot.aiPrompt)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              isOrange
                ? 'bg-orange-500/15 text-orange-300 hover:bg-orange-500/25 focus-visible:ring-orange-400'
                : 'bg-sky-400/15 text-sky-300 hover:bg-sky-400/25 focus-visible:ring-sky-400'
            }`}
          >
            <span>Ask JSR Dost</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CategoryShowcase({ onAskSpot }: CategoryShowcaseProps) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
            City Directory
          </p>
          <h2
            id="categories-heading"
            className="font-display mt-1 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            Explore Apna Jamshedpur
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-300">
          Tap any place inside the four city cards to check timings, Buddeshar&apos;s personal tip, or ask the Hinglish AI assistant directly.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {CATEGORY_CARDS.map((card) => (
          <BigCategoryCard key={card.id} card={card} onAskSpot={onAskSpot} />
        ))}
      </div>
    </section>
  );
}
