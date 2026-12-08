import { useEffect, useState } from 'react';

export type PackageCategory = 'All' | 'Umrah' | 'Hajj' | 'Ramadan';
export type SharingType = 'quad' | 'triple' | 'double';
export type SceneTone = 'slate' | 'bronze' | 'sand' | 'twilight';

export interface BrandConfig {
  name: string;
  tagline: string;
  registrationNo: string;
  phone: string;
  whatsapp: string;
  email: string;
  mumbaiAddress: string;
  accentHex: string;
}

export interface PilgrimagePackage {
  id: string;
  category: Exclude<PackageCategory, 'All'>;
  title: string;
  subtitle: string;
  durationDays: number;
  makkahNights: number;
  madinahNights: number;
  departureDate: string;
  airline: string;
  routeLabel: string;
  rates: Record<SharingType, number>;
  highlights: string[];
  backdropImage: string;
  sceneTone: SceneTone;
  linkedHotelIds: string[];
}

export interface HotelProperty {
  id: string;
  city: 'Makkah' | 'Madinah';
  name: string;
  starRating: number;
  distanceLabel: string;
  walkTime: string;
  gateReference: string;
  boardBasis: string;
  googleMapsUrl: string;
  summary: string;
  image?: string;
}

export interface JourneyStage {
  step: string;
  phase: string;
  location: string;
  detail: string;
}

const baseUrl = import.meta.env.BASE_URL;

export const IMAGES = {
  heroMakkah: `${baseUrl}src/assets/images/hero_makkah_golden_1796308679048.jpg`,
  makkahTwilight: `${baseUrl}src/assets/images/pkg_makkah_twilight_1796308681007.jpg`,
  madinahMorning: `${baseUrl}src/assets/images/pkg_madinah_morning_1796308678886.jpg`,
  hotelSuite: `${baseUrl}src/assets/images/hotel_haram_suite_1796308679670.jpg`,
  journeyHejaz: `${baseUrl}src/assets/images/journey_mumbai_hejaz_1796308680331.jpg`,
} as const;

export const ACCENT_PRESETS = [
  { label: 'Burnished Bronze', hex: '#9A6B3F' },
  { label: 'Desert Ochre', hex: '#A8743B' },
  { label: 'Deep Slate Blue', hex: '#334E68' },
  { label: 'Hejaz Umber', hex: '#7C4D32' },
] as const;

export const DEFAULT_BRAND: BrandConfig = {
  name: 'Al-Safar Pilgrimage',
  tagline: 'Curated Mumbai-to-Mumbai Hajj & Umrah Departures',
  registrationNo: 'Ministry of Minority Affairs Reg. HGO-MH-2041 · IATA Accredited',
  phone: '+91 22 4908 7210',
  whatsapp: '919820451190',
  email: 'desk@alsafarpilgrimage.in',
  mumbaiAddress: '402, Heritage Chambers, Mohammad Ali Road, Mumbai 400003',
  accentHex: '#9A6B3F',
};

const STORAGE_KEY = 'whitelabel_pilgrimage_brand_v1';

export function useBrandConfig() {
  const [brand, setBrand] = useState<BrandConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_BRAND, ...JSON.parse(saved) } : DEFAULT_BRAND;
    } catch {
      return DEFAULT_BRAND;
    }
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--brand-accent', brand.accentHex);
    document.title = `${brand.name} — Mumbai-to-Mumbai Hajj & Umrah`;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brand));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [brand]);

  const updateBrand = (patch: Partial<BrandConfig>) =>
    setBrand((prev) => ({ ...prev, ...patch }));

  const resetBrand = () => setBrand(DEFAULT_BRAND);

  return { brand, updateBrand, resetBrand };
}

export const PACKAGES: PilgrimagePackage[] = [
  {
    id: 'ramadan-15-direct',
    category: 'Ramadan',
    title: '15-Day First Ashra Ramadan Umrah',
    subtitle: 'Direct Saudia departure from Mumbai T2 with Sehri & Iftar buffet steps from the Haram',
    durationDays: 15,
    makkahNights: 8,
    madinahNights: 6,
    departureDate: '12 Feb 2027 · Mumbai BOM',
    airline: 'Saudia Direct (BOM ↔ JED)',
    routeLabel: 'Mumbai → Jeddah → Makkah → Madinah → Mumbai',
    rates: { quad: 148500, triple: 162000, double: 184000 },
    highlights: [
      'Direct Mumbai–Jeddah–Mumbai flights with 46kg baggage + 5L Zamzam',
      'Zero-meter Haram plaza stay in Makkah with Indian Sehri & Iftar',
      'Haramain High-Speed Rail transfer between Makkah and Madinah',
      'Dedicated Urdu, Hindi & English Aalim guide throughout the group',
    ],
    backdropImage: IMAGES.makkahTwilight,
    sceneTone: 'slate',
    linkedHotelIds: ['swissotel-makkah', 'anwar-movenpick-madinah'],
  },
  {
    id: 'luxury-hajj-21',
    category: 'Hajj',
    title: '21-Day Non-Shifting 5-Star Hajj',
    subtitle: 'Category-A Mina tents with direct Mumbai return and luxury Haramain hospitality',
    durationDays: 21,
    makkahNights: 11,
    madinahNights: 9,
    departureDate: '29 May 2027 · Mumbai BOM',
    airline: 'Air India / Saudia Direct',
    routeLabel: 'Mumbai → Madinah → Makkah → Mina/Arafat → Mumbai',
    rates: { quad: 685000, triple: 745000, double: 835000 },
    highlights: [
      'Non-shifting 5-star hotels within 150m of Masjid al-Haram and Nabawi',
      'Maktab Category-A air-conditioned Mina tents with sofa-beds and buffet',
      'Complete Qurbani coordination, Hajj visa, and medical escort from Mumbai',
      'Pre-departure Mumbai Hajj orientation & Ihram kit delivered to residence',
    ],
    backdropImage: IMAGES.heroMakkah,
    sceneTone: 'bronze',
    linkedHotelIds: ['hilton-jabal-omar', 'pullman-zamzam-madinah'],
  },
  {
    id: 'classic-umrah-14',
    category: 'Umrah',
    title: '14-Day Classic Family Umrah',
    subtitle: 'Balanced spiritual itinerary crafted for Mumbai families and senior pilgrims',
    durationDays: 14,
    makkahNights: 7,
    madinahNights: 6,
    departureDate: '18 Jan 2027 · Mumbai BOM',
    airline: 'Saudia Direct (BOM ↔ MED/JED)',
    routeLabel: 'Mumbai → Madinah → Makkah → Jeddah → Mumbai',
    rates: { quad: 112000, triple: 121500, double: 136000 },
    highlights: [
      'Land directly in Madinah first for a gentle start for elders and children',
      'Freshly cooked Mumbai-style buffet breakfast, lunch, and dinner daily',
      'Guided Makkah & Madinah Ziyarat in private 2026 AC luxury coaches',
      'Full laundry service, Saudi SIM assistance, and 24/7 tour manager',
    ],
    backdropImage: IMAGES.madinahMorning,
    sceneTone: 'sand',
    linkedHotelIds: ['pullman-zamzam-makkah', 'emaar-royal-madinah'],
  },
  {
    id: 'executive-umrah-10',
    category: 'Umrah',
    title: '10-Day Executive Express Umrah',
    subtitle: 'Designed for working professionals needing minimal leave from Mumbai',
    durationDays: 10,
    makkahNights: 5,
    madinahNights: 4,
    departureDate: '05 Mar 2027 · Mumbai BOM',
    airline: 'Saudia Direct Overnight',
    routeLabel: 'Mumbai → Jeddah → Makkah → Madinah → Mumbai',
    rates: { quad: 128000, triple: 139000, double: 156000 },
    highlights: [
      'Overnight Friday departure from Mumbai CSMIA maximizing weekend leave',
      'Haramain High-Speed Business/Economy train cutting inter-city transit to 2h 20m',
      '5-star clock-tower access in Makkah and North Markazia stay in Madinah',
      'Fast-track Umrah visa issuance and private airport meet-and-assist',
    ],
    backdropImage: IMAGES.journeyHejaz,
    sceneTone: 'twilight',
    linkedHotelIds: ['swissotel-makkah', 'pullman-zamzam-madinah'],
  },
];

export const HOTELS: HotelProperty[] = [
  {
    id: 'swissotel-makkah',
    city: 'Makkah',
    name: 'Swissôtel Al Maqam Makkah',
    starRating: 5,
    distanceLabel: '0m to Haram Courtyard',
    walkTime: '1 min direct elevator',
    gateReference: 'King Abdulaziz Gate Access',
    boardBasis: 'Indian & International Full Board',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Swissotel+Al+Maqam+Makkah',
    summary: 'Towering directly above the Abraj Al Bait plaza with private escalators leading straight onto the Haram courtyard.',
    image: IMAGES.hotelSuite,
  },
  {
    id: 'hilton-jabal-omar',
    city: 'Makkah',
    name: 'Hilton Suites Jabal Omar Makkah',
    starRating: 5,
    distanceLabel: '110m to Haram Plaza',
    walkTime: '2 min level walk',
    gateReference: 'King Fahd Gate 79',
    boardBasis: 'Full Board Indian Chef Kitchen',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hilton+Suites+Jabal+Omar+Makkah',
    summary: 'Spacious family suites overlooking the western expansion of Masjid al-Haram with wheelchair-friendly level access.',
    image: IMAGES.makkahTwilight,
  },
  {
    id: 'pullman-zamzam-makkah',
    city: 'Makkah',
    name: 'Pullman Zamzam Makkah',
    starRating: 5,
    distanceLabel: '90m to Haram Courtyard',
    walkTime: '2 min walk',
    gateReference: 'Ajyad & King Abdulaziz Gate',
    boardBasis: '3 Daily Indian Buffet Meals',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pullman+Zamzam+Makkah',
    summary: 'Favored by Indian groups for generous room layouts, swift prayer-time elevator banks, and direct shopping arcade links.',
  },
  {
    id: 'anwar-movenpick-madinah',
    city: 'Madinah',
    name: 'Anwar Al Madinah Mövenpick',
    starRating: 5,
    distanceLabel: '50m to Masjid an-Nabawi',
    walkTime: '1 min walk',
    gateReference: 'Ladies Gate 25 & North Courtyard',
    boardBasis: 'Full Board Indian & Arabic Buffet',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Anwar+Al+Madinah+Movenpick+Hotel',
    summary: 'Steps from the ladies prayer entrance in the Northern Markazia with connected indoor dining and quiet rooms.',
    image: IMAGES.madinahMorning,
  },
  {
    id: 'pullman-zamzam-madinah',
    city: 'Madinah',
    name: 'Pullman Zamzam Madinah',
    starRating: 5,
    distanceLabel: '150m to Bab Al Salam',
    walkTime: '3 min level walk',
    gateReference: 'Bab Al Salam South Plaza',
    boardBasis: 'Indian Buffet Breakfast & Dinner',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pullman+Zamzam+Madinah',
    summary: 'Serene limestone interiors positioned on the southern side near the Green Dome with dedicated senior-friendly lobby seating.',
  },
  {
    id: 'emaar-royal-madinah',
    city: 'Madinah',
    name: 'Emaar Royal Hotel Al Madinah',
    starRating: 4,
    distanceLabel: '120m to Masjid an-Nabawi',
    walkTime: '2 min walk',
    gateReference: 'North Markazia Gate 21',
    boardBasis: '3 Daily Homestyle Indian Meals',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Emaar+Royal+Hotel+Al+Madinah',
    summary: 'Reliable Northern Markazia comfort offering clean quad and triple family rooms with immediate courtyard access.',
  },
];

export const MUMBAI_JOURNEY_STEPS: JourneyStage[] = [
  {
    step: '01',
    phase: 'Mumbai Orientation & Kit',
    location: 'Mumbai Office / Residence',
    detail: 'Passport pickup, Saudi e-visa processing, vaccination guidance, pre-departure seminar, and trolley + Ihram kit delivery across Mumbai.',
  },
  {
    step: '02',
    phase: 'CSMIA Terminal 2 Send-Off',
    location: 'Mumbai Airport (BOM)',
    detail: 'Dedicated group check-in desk 3.5 hours before flight, boarding pass coordination, and Ihram assistance prior to Miqat.',
  },
  {
    step: '03',
    phase: 'Jeddah / Madinah Arrival',
    location: 'King Abdulaziz / Prince Mohammed Airport',
    detail: 'Private Saudi ground representatives receive the group past immigration with chilled Zamzam and immediate luggage transfer.',
  },
  {
    step: '04',
    phase: 'Makkah & Guided Umrah',
    location: 'Masjid al-Haram',
    detail: 'Check-in within walking distance of the Haram, Aalim-led first Umrah, and full-day historical Ziyarat (Jabal al-Noor, Mina, Arafat).',
  },
  {
    step: '05',
    phase: 'Haramain Rail & Madinah Stay',
    location: 'Masjid an-Nabawi',
    detail: 'High-speed 300 km/h rail or luxury AC coach to Madinah, Riyadh-ul-Jannah Nusuk permit assistance, Masjid Quba & Uhud Ziyarat.',
  },
  {
    step: '06',
    phase: 'Mumbai Welcome Back',
    location: 'Mumbai Airport (BOM)',
    detail: 'Sealed 5-liter Zamzam canister checked in for every pilgrim, direct return flight to Mumbai, and optional doorstep Mumbai cab drop.',
  },
];

export const STANDARD_INCLUSIONS = [
  'Return Direct Economy Flights (Mumbai ↔ Jeddah / Madinah)',
  'Saudi Umrah / Hajj Visa & Comprehensive Medical Insurance',
  'Makkah & Madinah Hotels with Verified Haram Walking Proximity',
  'Three Daily Freshly Prepared Indian Buffet Meals',
  'Haramain High-Speed Rail / 2026 AC Coach Transfers',
  'Guided Historical Ziyarat in Makkah & Madinah',
  'Complimentary 5L Sealed Zamzam Canister & Laundry',
  'Mumbai Pre-Departure Briefing, Trolley Bag & Ihram Kit',
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppQuoteUrl(params: {
  whatsappNumber: string;
  brandName: string;
  pkgTitle: string;
  sharing: SharingType;
  adults: number;
  children: number;
  infants: number;
  airportCab: boolean;
  totalINR: number;
  pilgrimName: string;
  pilgrimPhone: string;
  mumbaiArea: string;
  preferredMonth: string;
  notes?: string;
}): string {
  const cleanPhone = params.whatsappNumber.replace(/[^\d]/g, '');
  const lines = [
    `Assalamu Alaikum ${params.brandName},`,
    `I would like to book / confirm availability for a Mumbai-to-Mumbai tour:`,
    ``,
    `Package: ${params.pkgTitle}`,
    `Sharing: ${params.sharing.toUpperCase()} Room`,
    `Travelers: ${params.adults} Adult(s), ${params.children} Child(ren), ${params.infants} Infant(s)`,
    `Mumbai Airport Cab: ${params.airportCab ? 'Yes (Pickup + Drop)' : 'No'}`,
    `Estimated Total: ${formatINR(params.totalINR)}`,
    ``,
    `Name: ${params.pilgrimName}`,
    `Mobile: ${params.pilgrimPhone}`,
    `Mumbai Area: ${params.mumbaiArea}`,
    `Preferred Month: ${params.preferredMonth}`,
    params.notes?.trim() ? `Notes: ${params.notes.trim()}` : '',
  ].filter(Boolean);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
