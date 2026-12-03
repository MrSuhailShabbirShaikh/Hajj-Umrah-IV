import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { HOTELS, PACKAGES } from '../data/tours';

type CityFilter = 'All' | 'Makkah' | 'Madinah';

interface HotelDirectoryProps {
  highlightedHotelId: string | null;
  onSelectLinkedPackage: (packageId: string) => void;
  isCanvasDark?: boolean;
}

export function HotelDirectory({
  highlightedHotelId,
  onSelectLinkedPackage,
  isCanvasDark = false,
}: HotelDirectoryProps) {
  const [city, setCity] = useState<CityFilter>('All');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const visibleHotels =
    city === 'All' ? HOTELS : HOTELS.filter((h) => h.city === city);

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
      {/* Section Header + City Filter */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
        <div className="max-w-2xl">
          <p
            className="text-xs font-medium tracking-wide mb-3 transition-colors duration-500"
            style={{ color: isCanvasDark ? '#C8BEB2' : '#57534E' }}
          >
            02. Verified Makkah &amp; Madinah Properties
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] transition-colors duration-500"
            style={{ color: isCanvasDark ? '#FAF7F2' : '#1C1917' }}
          >
            Walking distance to the Haramain, verified on Google Maps
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed transition-colors duration-500"
            style={{ color: isCanvasDark ? '#C8BEB2' : '#57534E' }}
          >
            Every hotel is inspected for level senior-friendly access, reliable elevator capacity during prayer times, and authentic Indian buffet dining.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E4D9C8] border border-[#1C1917]/10 self-start md:self-auto"
          role="tablist"
          aria-label="Filter hotels by city"
        >
          {(['All', 'Makkah', 'Madinah'] as CityFilter[]).map((option) => {
            const active = city === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCity(option)}
                className="px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: active ? '#1E272E' : 'transparent',
                  color: active ? '#FAF7F2' : '#44403C',
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Hotel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleHotels.map((hotel) => {
          const isHighlighted = highlightedHotelId === hotel.id;
          const pairedPkg = PACKAGES.find((p) => p.linkedHotelIds.includes(hotel.id));

          return (
            <article
              key={hotel.id}
              id={`hotel-${hotel.id}`}
              className="rounded-xl bg-[#FAF6EF] flex flex-col justify-between overflow-hidden transition-all duration-300"
              style={{
                border: isHighlighted
                  ? '1px solid var(--brand-accent)'
                  : '1px solid rgba(28, 25, 23, 0.1)',
              }}
            >
              <div>
                {/* Visual Top Slot (Generated Photography or Editorial Typographic Header) */}
                {hotel.image && !failedImgs[hotel.id] ? (
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-[#27323B]">
                    <img
                      src={hotel.image}
                      alt={`${hotel.name} in ${hotel.city}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImgs((prev) => ({ ...prev, [hotel.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#FAF7F2]">
                      <span>{hotel.city} · {hotel.starRating}-Star</span>
                      <span className="font-mono tabular-nums">{hotel.distanceLabel}</span>
                    </div>
                  </div>
                ) : (
                  <div className="px-6 pt-6 pb-4 border-b border-[#1C1917]/8 bg-[#F2EADE]">
                    <div className="flex items-center justify-between text-xs text-[#57534E]">
                      <span>{hotel.city} · {hotel.starRating}-Star</span>
                      <span className="font-mono tabular-nums font-medium text-[#1C1917]">
                        {hotel.distanceLabel}
                      </span>
                    </div>
                    <p className="mt-2 font-mono tabular-nums text-xs text-[#57534E]">
                      {hotel.walkTime} · {hotel.gateReference}
                    </p>
                  </div>
                )}

                <div className="p-6">
                  <p className="text-xs text-[#57534E]">
                    {hotel.walkTime} · {hotel.gateReference}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-1 leading-snug">
                    {hotel.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                    {hotel.summary}
                  </p>
                  <p className="mt-4 pt-4 border-t border-[#1C1917]/8 text-xs text-[#44403C]">
                    Dining: {hotel.boardBasis}
                  </p>
                </div>
              </div>

              {/* Actions: Direct Google Maps Link + Paired Departure Jump */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <a
                  href={hotel.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>

                {pairedPkg && (
                  <button
                    type="button"
                    onClick={() => onSelectLinkedPackage(pairedPkg.id)}
                    className="text-xs font-medium text-[#1E272E] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Package
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
