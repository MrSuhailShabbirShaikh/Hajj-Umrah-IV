import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, MapPin, Plane } from 'lucide-react';
import {
  formatINR,
  HOTELS,
  PackageCategory,
  PACKAGES,
  PilgrimagePackage,
  SceneTone,
} from '../data/tours';

const CATEGORIES: PackageCategory[] = ['All', 'Umrah', 'Hajj', 'Ramadan'];

export const SCENE_PALETTES: Record<
  SceneTone,
  { bg: string; surface: string; border: string; text: string; muted: string; isDark: boolean }
> = {
  slate: {
    bg: '#1E272E',
    surface: '#27323B',
    border: 'rgba(245, 239, 230, 0.14)',
    text: '#F6F1E9',
    muted: '#B8C1C8',
    isDark: true,
  },
  bronze: {
    bg: '#2A211B',
    surface: '#362A22',
    border: 'rgba(245, 239, 230, 0.14)',
    text: '#F6F1E9',
    muted: '#D1C2B4',
    isDark: true,
  },
  sand: {
    bg: '#EBE1D2',
    surface: '#F6F0E6',
    border: 'rgba(28, 25, 23, 0.12)',
    text: '#1C1917',
    muted: '#57534E',
    isDark: false,
  },
  twilight: {
    bg: '#1A232C',
    surface: '#232F3B',
    border: 'rgba(245, 239, 230, 0.14)',
    text: '#F6F1E9',
    muted: '#B6C2CE',
    isDark: true,
  },
};

interface PackageShowcaseProps {
  selectedId: string;
  onSelectPackage: (pkg: PilgrimagePackage) => void;
  onEstimatePackage: (pkgId: string) => void;
  onJumpToHotel: (hotelId: string) => void;
}

export function PackageShowcase({
  selectedId,
  onSelectPackage,
  onEstimatePackage,
  onJumpToHotel,
}: PackageShowcaseProps) {
  const [category, setCategory] = useState<PackageCategory>('All');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const visiblePackages =
    category === 'All'
      ? PACKAGES
      : PACKAGES.filter((p) => p.category === category);

  const activePkg =
    visiblePackages.find((p) => p.id === selectedId) ??
    PACKAGES.find((p) => p.id === selectedId) ??
    PACKAGES[0];

  const palette = SCENE_PALETTES[activePkg.sceneTone];
  const linkedHotels = HOTELS.filter((h) => activePkg.linkedHotelIds.includes(h.id));

  const handleCategoryChange = (next: PackageCategory) => {
    setCategory(next);
    const matches = next === 'All' ? PACKAGES : PACKAGES.filter((p) => p.category === next);
    if (matches.length > 0 && !matches.some((m) => m.id === activePkg.id)) {
      onSelectPackage(matches[0]);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
      {/* Header Row & Segmented Filter */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
        <div className="max-w-2xl">
          <p
            className="text-xs font-medium tracking-wide mb-3"
            style={{ color: palette.muted }}
          >
            01. Mumbai-to-Mumbai Group Departures
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]"
            style={{ color: palette.text }}
          >
            Select a pilgrimage to shift the journey
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: palette.muted }}>
            Click any departure below to preview its Haramain atmosphere, hotel pairing, and per-person Mumbai-to-Mumbai tariff.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg self-start md:self-auto"
          style={{
            backgroundColor: palette.surface,
            border: `1px solid ${palette.border}`,
          }}
          role="tablist"
          aria-label="Filter pilgrimage packages"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className="px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: active ? 'var(--brand-accent)' : 'transparent',
                  color: active ? '#FAF7F2' : palette.muted,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Click-to-Shift Split Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Selectable Package Index */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {visiblePackages.map((pkg) => {
            const isSelected = pkg.id === activePkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => onSelectPackage(pkg)}
                aria-pressed={isSelected}
                className="text-left p-5 rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: isSelected ? palette.surface : 'transparent',
                  border: `1px solid ${isSelected ? 'var(--brand-accent)' : palette.border}`,
                }}
              >
                <div
                  className="flex items-center justify-between gap-3 text-xs mb-1.5"
                  style={{ color: palette.muted }}
                >
                  <span className="truncate">
                    {pkg.category} · {pkg.durationDays} Days · {pkg.departureDate}
                  </span>
                  <span className="font-mono tabular-nums font-medium shrink-0" style={{ color: palette.text }}>
                    {formatINR(pkg.rates.quad)}
                  </span>
                </div>
                <h3
                  className="font-display text-2xl font-semibold leading-snug"
                  style={{ color: palette.text }}
                >
                  {pkg.title}
                </h3>
                <p
                  className="mt-1.5 text-xs leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {pkg.makkahNights}N Makkah · {pkg.madinahNights}N Madinah · {pkg.airline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Atmospheric Crossfading Scene & Detail Panel */}
        <div
          className="lg:col-span-7 rounded-xl overflow-hidden flex flex-col"
          style={{
            backgroundColor: palette.surface,
            border: `1px solid ${palette.border}`,
          }}
        >
          {/* Crossfading Backdrop Visual */}
          <div className="relative aspect-16/9 w-full overflow-hidden bg-[#1B2228]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePkg.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {!imgFailed[activePkg.id] ? (
                  <img
                    src={activePkg.backdropImage}
                    alt={`${activePkg.title} Haramain architectural scene`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [activePkg.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#27323B] via-[#3A2E25] to-[#1E272E] flex items-center justify-center p-6">
                    <span className="font-display text-2xl text-[#F6F1E9]/80">
                      {activePkg.title}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Measured Scrim for guaranteed >= 4.5:1 text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2]">
              <p className="text-xs text-[#E5D9C8] flex items-center gap-2">
                <Plane className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{activePkg.routeLabel}</span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1 leading-tight">
                {activePkg.title}
              </h3>
            </div>
          </div>

          {/* Active Package Details */}
          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm leading-relaxed" style={{ color: palette.muted }}>
                {activePkg.subtitle}
              </p>

              {/* Sharing Tariff Row (Tabular Numerals) */}
              <div
                className="grid grid-cols-3 gap-4 py-5 my-5"
                style={{
                  borderTop: `1px solid ${palette.border}`,
                  borderBottom: `1px solid ${palette.border}`,
                }}
              >
                <div>
                  <p className="text-xs" style={{ color: palette.muted }}>
                    Quad Sharing
                  </p>
                  <p
                    className="font-mono tabular-nums text-base sm:text-lg font-medium mt-1"
                    style={{ color: palette.text }}
                  >
                    {formatINR(activePkg.rates.quad)}
                  </p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: palette.muted }}>
                    Triple Sharing
                  </p>
                  <p
                    className="font-mono tabular-nums text-base sm:text-lg font-medium mt-1"
                    style={{ color: palette.text }}
                  >
                    {formatINR(activePkg.rates.triple)}
                  </p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: palette.muted }}>
                    Double Sharing
                  </p>
                  <p
                    className="font-mono tabular-nums text-base sm:text-lg font-medium mt-1"
                    style={{ color: palette.text }}
                  >
                    {formatINR(activePkg.rates.double)}
                  </p>
                </div>
              </div>

              {/* Inclusions Highlights */}
              <ul className="space-y-2.5">
                {activePkg.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug"
                    style={{ color: palette.text }}
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--brand-accent)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Paired Hotels & Primary Action */}
            <div
              className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              style={{ borderTop: `1px solid ${palette.border}` }}
            >
              <div className="space-y-1">
                <p className="text-xs" style={{ color: palette.muted }}>
                  Paired Haramain Hotels
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
                  {linkedHotels.map((hotel) => (
                    <button
                      key={hotel.id}
                      type="button"
                      onClick={() => onJumpToHotel(hotel.id)}
                      className="inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer transition-opacity hover:opacity-80"
                      style={{ color: palette.text }}
                    >
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{hotel.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onEstimatePackage(activePkg.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--brand-accent)' }}
              >
                <span>Estimate Package</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
