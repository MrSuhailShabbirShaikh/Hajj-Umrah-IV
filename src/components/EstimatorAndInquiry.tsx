import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Plus } from 'lucide-react';
import {
  BrandConfig,
  buildWhatsAppQuoteUrl,
  formatINR,
  PACKAGES,
  SharingType,
} from '../data/tours';

const CHILD_RATE_FACTOR = 0.78;
const INFANT_FLAT_INR = 18500;
const MUMBAI_CAB_ROUNDTRIP_INR = 3200;

const SHARING_OPTIONS: { key: SharingType; label: string; detail: string }[] = [
  { key: 'quad', label: 'Quad', detail: '4 beds' },
  { key: 'triple', label: 'Triple', detail: '3 beds' },
  { key: 'double', label: 'Double', detail: '2 beds' },
];

const DEPARTURE_MONTHS = [
  'January 2027',
  'February 2027 (Ramadan)',
  'March 2027',
  'May 2027 (Hajj)',
  'August 2027',
  'November 2027',
];

interface EstimatorAndInquiryProps {
  brand: BrandConfig;
  selectedPackageId: string;
  onChangePackageId: (id: string) => void;
}

export function EstimatorAndInquiry({
  brand,
  selectedPackageId,
  onChangePackageId,
}: EstimatorAndInquiryProps) {
  // Estimator state
  const [sharing, setSharing] = useState<SharingType>('quad');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [airportCab, setAirportCab] = useState(true);

  // Inquiry form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [mumbaiArea, setMumbaiArea] = useState('');
  const [preferredMonth, setPreferredMonth] = useState(DEPARTURE_MONTHS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const activePkg =
    PACKAGES.find((p) => p.id === selectedPackageId) ?? PACKAGES[0];

  const adultUnitRate = activePkg.rates[sharing];
  const childUnitRate = Math.round(adultUnitRate * CHILD_RATE_FACTOR);
  const adultSubtotal = adults * adultUnitRate;
  const childSubtotal = children * childUnitRate;
  const infantSubtotal = infants * INFANT_FLAT_INR;
  const cabSubtotal = airportCab ? MUMBAI_CAB_ROUNDTRIP_INR : 0;
  const grandTotal = adultSubtotal + childSubtotal + infantSubtotal + cabSubtotal;

  const whatsappUrl = buildWhatsAppQuoteUrl({
    whatsappNumber: brand.whatsapp,
    brandName: brand.name,
    pkgTitle: activePkg.title,
    sharing,
    adults,
    children,
    infants,
    airportCab,
    totalINR: grandTotal,
    pilgrimName: fullName.trim() || 'Pilgrim Guest',
    pilgrimPhone: phone.trim() || 'Not provided',
    mumbaiArea: mumbaiArea.trim() || 'Mumbai',
    preferredMonth,
    notes,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/[^\d]/g, '');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError('Please enter a valid 10-digit Indian mobile or WhatsApp number.');
      return;
    }
    if (mumbaiArea.trim().length < 2) {
      setError('Please enter your Mumbai suburb or Indian city.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleCopyQuote = async () => {
    const summary = [
      `${brand.name} — Mumbai-to-Mumbai Estimate`,
      `Package: ${activePkg.title} (${sharing.toUpperCase()} sharing)`,
      `Travelers: ${adults} Adult(s), ${children} Child(ren), ${infants} Infant(s)`,
      `Mumbai Airport Cab: ${airportCab ? 'Included' : 'Not included'}`,
      `Estimated Total: ${formatINR(grandTotal)}`,
      fullName ? `Pilgrim: ${fullName} (${phone}) · ${mumbaiArea}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32 text-[#F6F1E9]">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium text-[#C8BEB2] tracking-wide mb-3">
          04. Transparent Pricing &amp; Direct Desk
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
          Estimate your family tariff and send via WhatsApp
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#C8BEB2] leading-relaxed">
          Configure room sharing and traveler counts for an instant rupee breakdown, then lock your seats directly with {brand.name} in Mumbai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Room Sharing & Pilgrim Price Estimator */}
        <div className="lg:col-span-6 rounded-xl bg-[#2B2522] border border-[#F6F1E9]/12 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="estimator-package"
                className="block text-xs font-medium text-[#C8BEB2] mb-2"
              >
                Selected Mumbai-to-Mumbai Package
              </label>
              <select
                id="estimator-package"
                value={activePkg.id}
                onChange={(e) => {
                  onChangePackageId(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#F6F1E9] focus:outline-none focus:border-[var(--brand-accent)]"
              >
                {PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title} ({pkg.durationDays} Days)
                  </option>
                ))}
              </select>
            </div>

            {/* Sharing Selector */}
            <div>
              <p className="text-xs font-medium text-[#C8BEB2] mb-2">
                Hotel Room Sharing Tier
              </p>
              <div className="grid grid-cols-3 gap-2">
                {SHARING_OPTIONS.map((opt) => {
                  const active = sharing === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        setSharing(opt.key);
                        setSubmitted(false);
                      }}
                      className="px-3 py-2.5 rounded-lg text-left transition-colors duration-200 cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--brand-accent)' : '#1F1B19',
                        border: `1px solid ${active ? 'var(--brand-accent)' : 'rgba(246,241,233,0.12)'}`,
                        color: '#FAF7F2',
                      }}
                    >
                      <span className="block text-xs font-semibold whitespace-nowrap">
                        {opt.label}
                      </span>
                      <span className="block font-mono tabular-nums text-[11px] opacity-85 mt-0.5">
                        {formatINR(activePkg.rates[opt.key])}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pilgrim Steppers */}
            <div className="space-y-3 pt-2 border-t border-[#F6F1E9]/10">
              <CounterRow
                label="Adults (12+ yrs)"
                sublabel={`${formatINR(adultUnitRate)} / pilgrim`}
                value={adults}
                min={1}
                max={12}
                onChange={(v) => {
                  setAdults(v);
                  setSubmitted(false);
                }}
              />
              <CounterRow
                label="Children (2–11 yrs, with bed)"
                sublabel={`${formatINR(childUnitRate)} / child`}
                value={children}
                min={0}
                max={8}
                onChange={(v) => {
                  setChildren(v);
                  setSubmitted(false);
                }}
              />
              <CounterRow
                label="Infants (Under 2 yrs)"
                sublabel={`${formatINR(INFANT_FLAT_INR)} flight & visa`}
                value={infants}
                min={0}
                max={4}
                onChange={(v) => {
                  setInfants(v);
                  setSubmitted(false);
                }}
              />
            </div>

            {/* Mumbai Airport Cab Toggle */}
            <label className="flex items-start justify-between gap-4 pt-4 border-t border-[#F6F1E9]/10 cursor-pointer">
              <div>
                <span className="block text-sm font-medium text-[#F6F1E9]">
                  Mumbai Doorstep Airport Pickup &amp; Drop
                </span>
                <span className="block text-xs text-[#C8BEB2] mt-0.5">
                  Private Innova Crysta transfer to &amp; from CSMIA Terminal 2 ({formatINR(MUMBAI_CAB_ROUNDTRIP_INR)})
                </span>
              </div>
              <input
                type="checkbox"
                checked={airportCab}
                onChange={(e) => {
                  setAirportCab(e.target.checked);
                  setSubmitted(false);
                }}
                className="mt-1 h-4 w-4 accent-[var(--brand-accent)] shrink-0"
              />
            </label>
          </div>

          {/* Itemized INR Total */}
          <div className="pt-5 border-t border-[#F6F1E9]/15 space-y-2">
            <div className="flex justify-between text-xs text-[#C8BEB2]">
              <span>
                {adults} Adult(s) · {sharing.toUpperCase()}
              </span>
              <span className="font-mono tabular-nums">{formatINR(adultSubtotal)}</span>
            </div>
            {children > 0 && (
              <div className="flex justify-between text-xs text-[#C8BEB2]">
                <span>{children} Child(ren)</span>
                <span className="font-mono tabular-nums">{formatINR(childSubtotal)}</span>
              </div>
            )}
            {infants > 0 && (
              <div className="flex justify-between text-xs text-[#C8BEB2]">
                <span>{infants} Infant(s)</span>
                <span className="font-mono tabular-nums">{formatINR(infantSubtotal)}</span>
              </div>
            )}
            {airportCab && (
              <div className="flex justify-between text-xs text-[#C8BEB2]">
                <span>Mumbai CSMIA Round-Trip Cab</span>
                <span className="font-mono tabular-nums">{formatINR(cabSubtotal)}</span>
              </div>
            )}

            <div className="flex items-baseline justify-between pt-3 mt-2 border-t border-[#F6F1E9]/12">
              <div>
                <p className="text-xs text-[#C8BEB2]">Estimated Package Total</p>
                <p className="text-[11px] text-[#A89E92]">Inclusive of flights, visa &amp; meals · Excl. 5% TCS</p>
              </div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#FAF7F2]">
                {formatINR(grandTotal)}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Validated Inquiry Form + WhatsApp Quote Export */}
        <div
          id="inquire"
          className="lg:col-span-6 rounded-xl bg-[#2B2522] border border-[#F6F1E9]/12 p-6 sm:p-8 flex flex-col justify-between"
        >
          {submitted ? (
            <div className="flex-1 flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E5D9C8] mb-3">
                  <Check className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>Quote Ready for {brand.name}</span>
                </div>
                <h3 className="font-display text-3xl font-semibold text-[#FAF7F2]">
                  Your Mumbai-to-Mumbai request is prepared
                </h3>
                <p className="mt-2 text-sm text-[#C8BEB2] leading-relaxed">
                  Send this pre-formatted quote directly to our Mumbai WhatsApp desk for immediate seat availability and passport checklist.
                </p>

                <dl className="mt-6 space-y-2.5 py-5 border-y border-[#F6F1E9]/12 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C8BEB2]">Pilgrim</dt>
                    <dd className="text-right font-medium text-[#FAF7F2]">
                      {fullName} · {phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C8BEB2]">Location &amp; Month</dt>
                    <dd className="text-right text-[#FAF7F2]">
                      {mumbaiArea} · {preferredMonth}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C8BEB2]">Package</dt>
                    <dd className="text-right text-[#FAF7F2]">{activePkg.title}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C8BEB2]">Estimate</dt>
                    <dd className="text-right font-mono tabular-nums font-medium text-[#FAF7F2]">
                      {formatINR(grandTotal)} ({sharing.toUpperCase()})
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  <span>Send Quote on WhatsApp</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[#FAF7F2] bg-[#1F1B19] border border-[#F6F1E9]/15 hover:border-[#F6F1E9]/35 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy Quote</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs text-[#C8BEB2] underline underline-offset-4 self-start hover:text-[#FAF7F2] cursor-pointer"
              >
                Edit traveler details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
                  Request Mumbai Departure Quote
                </h3>
                <p className="text-xs text-[#C8BEB2] mt-1">
                  Attached: {activePkg.title} · {sharing.toUpperCase()} ·{' '}
                  <span className="font-mono tabular-nums text-[#FAF7F2]">
                    {formatINR(grandTotal)}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label htmlFor="inq-name" className="block text-xs text-[#C8BEB2] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Siddiqui"
                    className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#8A8075] focus:outline-none focus:border-[var(--brand-accent)]"
                  />
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs text-[#C8BEB2] mb-1.5">
                    Mobile / WhatsApp (India)
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#8A8075] focus:outline-none focus:border-[var(--brand-accent)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-area" className="block text-xs text-[#C8BEB2] mb-1.5">
                    Mumbai Suburb / City
                  </label>
                  <input
                    id="inq-area"
                    type="text"
                    required
                    value={mumbaiArea}
                    onChange={(e) => setMumbaiArea(e.target.value)}
                    placeholder="e.g. Bandra West, Navi Mumbai"
                    className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#8A8075] focus:outline-none focus:border-[var(--brand-accent)]"
                  />
                </div>

                <div>
                  <label htmlFor="inq-month" className="block text-xs text-[#C8BEB2] mb-1.5">
                    Preferred Departure
                  </label>
                  <select
                    id="inq-month"
                    value={preferredMonth}
                    onChange={(e) => setPreferredMonth(e.target.value)}
                    className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:outline-none focus:border-[var(--brand-accent)]"
                  >
                    {DEPARTURE_MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-xs text-[#C8BEB2] mb-1.5">
                  Wheelchair, Senior Care, or Custom Notes (Optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any wheelchair assistance, connecting flight from Pune/Surat, or adjoining rooms..."
                  className="w-full rounded-lg bg-[#1F1B19] border border-[#F6F1E9]/15 px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#8A8075] focus:outline-none focus:border-[var(--brand-accent)] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#F5B09B] font-medium">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 px-5 py-3 rounded-lg text-sm font-medium text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap cursor-pointer"
                  style={{ backgroundColor: 'var(--brand-accent)' }}
                >
                  Prepare WhatsApp Quote
                </button>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[#FAF7F2] bg-[#1F1B19] border border-[#F6F1E9]/15 hover:border-[#F6F1E9]/35 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Estimate'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function CounterRow({
  label,
  sublabel,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  sublabel: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-[#FAF7F2]">{label}</p>
        <p className="text-xs font-mono tabular-nums text-[#C8BEB2]">{sublabel}</p>
      </div>
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="h-9 w-9 rounded-lg border border-[#F6F1E9]/15 bg-[#1F1B19] flex items-center justify-center text-[#FAF7F2] disabled:opacity-35 hover:border-[#F6F1E9]/40 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <span className="w-7 text-center font-mono tabular-nums text-sm font-medium text-[#FAF7F2]">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="h-9 w-9 rounded-lg border border-[#F6F1E9]/15 bg-[#1F1B19] flex items-center justify-center text-[#FAF7F2] disabled:opacity-35 hover:border-[#F6F1E9]/40 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
