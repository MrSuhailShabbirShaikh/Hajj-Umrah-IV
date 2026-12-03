import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone, SlidersHorizontal } from 'lucide-react';
import { BrandCustomizerDrawer } from './components/BrandCustomizerDrawer';
import { EstimatorAndInquiry } from './components/EstimatorAndInquiry';
import { HotelDirectory } from './components/HotelDirectory';
import { PackageShowcase, SCENE_PALETTES } from './components/PackageShowcase';
import {
  IMAGES,
  MUMBAI_JOURNEY_STEPS,
  PACKAGES,
  PilgrimagePackage,
  STANDARD_INCLUSIONS,
  useBrandConfig,
} from './data/tours';

type ChapterKey = 'hero' | 'packages' | 'hotels' | 'journey' | 'estimator';

export default function App() {
  const { brand, updateBrand, resetBrand } = useBrandConfig();
  const [activeChapter, setActiveChapter] = useState<ChapterKey>('hero');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(PACKAGES[0].id);
  const [highlightedHotelId, setHighlightedHotelId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [journeyImgFailed, setJourneyImgFailed] = useState(false);

  const sectionRefs = useRef<Record<ChapterKey, HTMLElement | null>>({
    hero: null,
    packages: null,
    hotels: null,
    journey: null,
    estimator: null,
  });

  // Native IntersectionObserver drives smooth scroll background transitions
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target) {
          const key = visible.target.getAttribute('data-chapter') as ChapterKey | null;
          if (key) setActiveChapter(key);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const selectedPkg =
    PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[0];
  const pkgScene = SCENE_PALETTES[selectedPkg.sceneTone];

  // Resolve current ambient canvas background & surface polarity based on scroll + clicked package
  const canvasStyle = (() => {
    switch (activeChapter) {
      case 'packages':
        return { bg: pkgScene.bg, isDark: pkgScene.isDark };
      case 'hotels':
        return { bg: '#ECE3D5', isDark: false };
      case 'journey':
        return { bg: '#F5EFE6', isDark: false };
      case 'estimator':
        return { bg: '#221E1C', isDark: true };
      case 'hero':
      default:
        return { bg: '#F5EFE6', isDark: false };
    }
  })();

  const handleSelectPackage = (pkg: PilgrimagePackage) => {
    setSelectedPkgId(pkg.id);
    setActiveChapter('packages');
  };

  const handleEstimatePackage = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    sectionRefs.current.estimator?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToHotel = (hotelId: string) => {
    setHighlightedHotelId(hotelId);
    sectionRefs.current.hotels?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectLinkedPackage = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    sectionRefs.current.packages?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="chapter-canvas min-h-screen"
      style={{
        backgroundColor: canvasStyle.bg,
        color: canvasStyle.isDark ? '#F6F1E9' : '#1C1917',
      }}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className="sticky top-0 z-40 h-16 backdrop-blur-md transition-colors duration-500"
        style={{
          backgroundColor: canvasStyle.isDark
            ? 'rgba(30, 39, 46, 0.84)'
            : 'rgba(245, 239, 230, 0.88)',
          borderBottom: canvasStyle.isDark
            ? '1px solid rgba(246, 241, 233, 0.12)'
            : '1px solid rgba(28, 25, 23, 0.08)',
        }}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: canvasStyle.isDark ? '#FAF7F2' : '#1C1917' }}
          >
            {brand.name}
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {[
              { href: '#packages', label: 'Packages' },
              { href: '#hotels', label: 'Hotels' },
              { href: '#journey', label: 'Journey' },
              { href: '#estimator', label: 'Estimator' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70"
                style={{ color: canvasStyle.isDark ? '#E5DDD2' : '#44403C' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <a
            href="#inquire"
            className="px-4 py-2 rounded-lg text-xs font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0"
            style={{ backgroundColor: 'var(--brand-accent)' }}
          >
            Inquire Now
          </a>
        </div>
      </header>

      <main>
        {/* Chapter 0: Hero (Warm Desert Sand) */}
        <section
          id="hero"
          data-chapter="hero"
          ref={(el) => {
            sectionRefs.current.hero = el;
          }}
          className="mx-auto max-w-6xl px-6 pt-12 pb-20 lg:pt-16 lg:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p
                  className="text-xs font-medium tracking-wide mb-4 transition-colors duration-500"
                  style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
                >
                  {brand.registrationNo}
                </p>
                <h1
                  className="font-display font-semibold tracking-tight leading-[1.06] transition-colors duration-500"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.5vw, 4rem)',
                    color: canvasStyle.isDark ? '#FAF7F2' : '#1C1917',
                  }}
                >
                  Sacred journeys from Mumbai to the Haramain, guided end to end.
                </h1>
                <p
                  className="mt-5 text-base leading-relaxed max-w-xl transition-colors duration-500"
                  style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
                >
                  {brand.tagline}. Direct Mumbai CSMIA departures, hotels within level walking distance of Masjid al-Haram and Masjid an-Nabawi, and dedicated Indian hospitality until you land safely back home.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#packages"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  <span>Explore Departures</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#hotels"
                  className="text-sm font-medium underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
                  style={{ color: canvasStyle.isDark ? '#FAF7F2' : '#1E272E' }}
                >
                  Inspect Haramain Hotels
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden bg-[#27323B] border border-[#1C1917]/10">
                {!heroImgFailed ? (
                  <img
                    src={IMAGES.heroMakkah}
                    alt="Golden hour desert limestone arches evoking Masjid al-Haram in Makkah"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#3A2E25] to-[#1E272E] flex items-center justify-center p-8 text-[#FAF7F2] font-display text-2xl">
                    Mumbai to Makkah &amp; Madinah
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#FAF7F2]">
                  <span>Mumbai CSMIA (BOM) ↔ Jeddah &amp; Madinah</span>
                  <span className="font-mono tabular-nums">Direct Return</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip Below Hero Split */}
          <div
            className="mt-14 pt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 transition-colors duration-500"
            style={{
              borderTop: canvasStyle.isDark
                ? '1px solid rgba(246, 241, 233, 0.14)'
                : '1px solid rgba(28, 25, 23, 0.12)',
            }}
          >
            {[
              { stat: 'BOM ↔ JED / MED', desc: 'Direct Mumbai-to-Mumbai return flights' },
              { stat: '0m – 150m', desc: 'Verified walking distance to Haramain' },
              { stat: '3 Daily Buffets', desc: 'Fresh Indian chef cuisine in Makkah & Madinah' },
              { stat: '5L Zamzam', desc: 'Sealed canister & Mumbai send-off kit included' },
            ].map((item) => (
              <div key={item.stat}>
                <p
                  className="font-mono tabular-nums text-xl sm:text-2xl font-medium"
                  style={{ color: canvasStyle.isDark ? '#FAF7F2' : '#1C1917' }}
                >
                  {item.stat}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapter 1: Click-and-Scroll Background-Shifting Package Showcase */}
        <section
          id="packages"
          data-chapter="packages"
          ref={(el) => {
            sectionRefs.current.packages = el;
          }}
        >
          <PackageShowcase
            selectedId={selectedPkgId}
            onSelectPackage={handleSelectPackage}
            onEstimatePackage={handleEstimatePackage}
            onJumpToHotel={handleJumpToHotel}
          />
        </section>

        {/* Chapter 2: Makkah & Madinah Hotels with Google Maps Links */}
        <section
          id="hotels"
          data-chapter="hotels"
          ref={(el) => {
            sectionRefs.current.hotels = el;
          }}
        >
          <HotelDirectory
            highlightedHotelId={highlightedHotelId}
            onSelectLinkedPackage={handleSelectLinkedPackage}
            isCanvasDark={canvasStyle.isDark}
          />
        </section>

        {/* Chapter 3: Mumbai-to-Mumbai Back Service Journey Timeline */}
        <section
          id="journey"
          data-chapter="journey"
          ref={(el) => {
            sectionRefs.current.journey = el;
          }}
          className="mx-auto max-w-6xl px-6 py-24 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-6">
              <p
                className="text-xs font-medium tracking-wide mb-3 transition-colors duration-500"
                style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
              >
                03. Mumbai-to-Mumbai Back Service
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] transition-colors duration-500"
                style={{ color: canvasStyle.isDark ? '#FAF7F2' : '#1C1917' }}
              >
                Every transfer managed from Mumbai T2 back to your doorstep
              </h2>
              <p
                className="mt-4 text-sm sm:text-base leading-relaxed transition-colors duration-500"
                style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
              >
                Our ground teams in Mumbai, Jeddah, Makkah, and Madinah handle visas, luggage tagging, Haramain high-speed rail boarding, and senior care so your family stays focused solely on Ibadah.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-16/9 rounded-xl overflow-hidden bg-[#27323B] border border-[#1C1917]/10">
                {!journeyImgFailed ? (
                  <img
                    src={IMAGES.journeyHejaz}
                    alt="High-speed rail gliding across golden Hejaz sands between Makkah and Madinah"
                    referrerPolicy="no-referrer"
                    onError={() => setJourneyImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#3A2E25] to-[#1E272E]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute bottom-3.5 left-4 right-4 text-xs text-[#FAF7F2]">
                  Haramain High-Speed Rail · Makkah ↔ Madinah in 2h 20m
                </p>
              </div>
            </div>
          </div>

          {/* 6-Stage Numbered Editorial Timeline */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-8 transition-colors duration-500"
            style={{
              borderTop: canvasStyle.isDark
                ? '1px solid rgba(246, 241, 233, 0.14)'
                : '1px solid rgba(28, 25, 23, 0.12)',
            }}
          >
            {MUMBAI_JOURNEY_STEPS.map((stage) => (
              <div key={stage.step} className="space-y-2">
                <p
                  className="font-mono tabular-nums text-xs"
                  style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
                >
                  {stage.step}. · {stage.location}
                </p>
                <h3
                  className="font-display text-2xl font-semibold"
                  style={{ color: canvasStyle.isDark ? '#FAF7F2' : '#1C1917' }}
                >
                  {stage.phase}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: canvasStyle.isDark ? '#C8BEB2' : '#57534E' }}
                >
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Standard Inclusions Strip */}
          <div className="mt-16 rounded-xl bg-[#ECE3D5] border border-[#1C1917]/10 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] mb-5">
              Included across all Mumbai-to-Mumbai departures
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {STANDARD_INCLUSIONS.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#292524]">
                  <Check
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: 'var(--brand-accent)' }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter 4: Estimator & Inquiry / WhatsApp Quote */}
        <section
          id="estimator"
          data-chapter="estimator"
          ref={(el) => {
            sectionRefs.current.estimator = el;
          }}
        >
          <EstimatorAndInquiry
            brand={brand}
            selectedPackageId={selectedPkgId}
            onChangePackageId={setSelectedPkgId}
          />
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#191615] text-[#D4CBC0] border-t border-[#F6F1E9]/10">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F6F1E9]/10">
            <div className="md:col-span-5 space-y-2.5">
              <p className="font-display text-2xl font-semibold text-[#FAF7F2]">
                {brand.name}
              </p>
              <p className="text-xs text-[#A89E92]">{brand.registrationNo}</p>
              <p className="text-sm text-[#C8BEB2] leading-relaxed max-w-sm">
                {brand.tagline}
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-medium text-[#FAF7F2]">Mumbai Desk</p>
              <p className="flex items-start gap-2 text-[#C8BEB2]">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{brand.mumbaiAddress}</span>
              </p>
              <p className="flex items-center gap-2 text-[#C8BEB2]">
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">{brand.phone}</span>
              </p>
              <p className="flex items-center gap-2 text-[#C8BEB2]">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{brand.email}</span>
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C8BEB2]">
                <a href="#packages" className="hover:text-[#FAF7F2] transition-colors">Packages</a>
                <a href="#hotels" className="hover:text-[#FAF7F2] transition-colors">Hotels</a>
                <a href="#journey" className="hover:text-[#FAF7F2] transition-colors">Journey</a>
                <a href="#estimator" className="hover:text-[#FAF7F2] transition-colors">Estimator</a>
              </nav>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-[#FAF7F2] border border-[#F6F1E9]/18 hover:border-[#F6F1E9]/40 transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>White-Label Settings</span>
              </button>
            </div>
          </div>

          <p className="pt-6 text-xs text-[#8A8075]">
            © {new Date().getFullYear()} {brand.name}. All rights reserved. Mumbai-to-Mumbai Hajj &amp; Umrah Tours.
          </p>
        </div>
      </footer>

      {/* Compact Floating White-Label Customizer Trigger (outside top bar) */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-[#FAF7F2] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
        style={{
          backgroundColor: '#1E272E',
          border: '1px solid rgba(246, 241, 233, 0.18)',
        }}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Customize Brand</span>
      </button>

      {/* Slide-Over White-Label Brand Customizer */}
      <BrandCustomizerDrawer
        open={drawerOpen}
        brand={brand}
        onClose={() => setDrawerOpen(false)}
        onUpdate={updateBrand}
        onReset={resetBrand}
      />
    </div>
  );
}
