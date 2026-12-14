export type StayCategory = 'all' | 'suites' | 'pool_villas' | 'family_stays';

export interface PanoramaHotspot {
  id: string;
  label: string;
  angleDeg: number;
  pitchPct: number;
  floorX: number;
  floorY: number;
  zoneSize: string;
  material: string;
  description: string;
}

export interface RoomType {
  id: string;
  name: string;
  filterTags: Exclude<StayCategory, 'all'>[];
  categoryLabel: string;
  wing: string;
  sizeSqft: number;
  maxAdults: number;
  maxChildren: number;
  bedSummary: string;
  nightlyRateInr: number;
  extraAdultRateInr: number;
  imageUrl: string;
  summary: string;
  highlights: string[];
  hotspots: PanoramaHotspot[];
}

export interface TourSpace {
  id: string;
  label: string;
  subtitle: string;
  imageUrl: string;
  linkedRoomId?: string;
  hotspots: PanoramaHotspot[];
}

export interface OptionalExperience {
  id: string;
  name: string;
  detail: string;
  priceInr: number;
}

export interface DiningVenue {
  id: string;
  name: string;
  cuisine: string;
  hours: string;
  locationLabel: string;
  imageUrl: string;
  description: string;
  highlights: string[];
}

export interface GuestReview {
  id: string;
  guestName: string;
  city: string;
  stayDate: string;
  roomStayed: string;
  quote: string;
}

export interface PressMention {
  id: string;
  publication: string;
  excerpt: string;
  year: string;
}

export interface TravelDistance {
  id: string;
  place: string;
  distance: string;
  driveTime: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReservationPass {
  bookingRef: string;
  roomId: string;
  roomName: string;
  roomWing: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  experienceIds: string[];
  roomSubtotalInr: number;
  experiencesTotalInr: number;
  extendedStayDiscountInr: number;
  gstInr: number;
  totalInr: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  mealArrivalNotes: string;
  createdAt: string;
}

export const HERO_ESTATE_IMAGE = '/src/assets/images/nilgiri_hero_palace_1797240750846.jpg';
export const VERANDA_DINING_IMAGE = '/src/assets/images/nilgiri_dakshin_dining_1797240752395.jpg';

export const ROOMS: RoomType[] = [
  {
    id: 'tea-planters-suite',
    name: "The Tea Planter's Suite",
    filterTags: ['suites'],
    categoryLabel: 'Estate Suite',
    wing: 'Upper Tea Slope',
    sizeSqft: 680,
    maxAdults: 3,
    maxChildren: 2,
    bedSummary: 'King Bed',
    nightlyRateInr: 14500,
    extraAdultRateInr: 2500,
    imageUrl: '/src/assets/images/nilgiri_mist_suite_1797240750666.jpg',
    summary:
      'Private sit-out facing misty tea estates, handcrafted walnut furnishings, a deep brass soaking tub, and complimentary Nilgiri breakfast.',
    highlights: [
      'Private sit-out overlooking misty tea estates',
      'King bed & deep brass soaking tub',
      'Complimentary Nilgiri breakfast included',
    ],
    hotspots: [
      {
        id: 'brass-tub',
        label: 'Brass Soaking Tub',
        angleDeg: 65,
        pitchPct: 56,
        floorX: 28,
        floorY: 68,
        zoneSize: '140 sq.ft Bath',
        material: 'Hand-Hammered Brass & Granite',
        description:
          'Deep soaking tub positioned beside tall glass windows looking directly out onto the morning mist over the tea slopes.',
      },
      {
        id: 'tea-sitout',
        label: 'Valley Balcony',
        angleDeg: 180,
        pitchPct: 50,
        floorX: 78,
        floorY: 48,
        zoneSize: '120 sq.ft Sit-Out',
        material: 'Wrought Iron & Stone',
        description:
          'Quiet private balcony with planter chairs for morning estate tea and fresh mountain air.',
      },
      {
        id: 'planter-lounge',
        label: 'Fireside Lounge',
        angleDeg: 295,
        pitchPct: 54,
        floorX: 48,
        floorY: 40,
        zoneSize: '210 sq.ft Lounge',
        material: 'Burma Teak & Wool',
        description:
          'Cozy evening sitting area with a warm hearth and curated books on Nilgiri botanical history.',
      },
    ],
  },
  {
    id: 'nilgiri-forest-pool-villa',
    name: 'Nilgiri Forest Pool Villa',
    filterTags: ['pool_villas', 'suites'],
    categoryLabel: 'Private Pool Villa',
    wing: 'Shola Forest Edge',
    sizeSqft: 1450,
    maxAdults: 3,
    maxChildren: 2,
    bedSummary: 'King Teakwood Bed',
    nightlyRateInr: 26000,
    extraAdultRateInr: 3500,
    imageUrl: '/src/assets/images/nilgiri_pool_villa_1797240751952.jpg',
    summary:
      'Heated private plunge pool poised above the shola forest, complete with a wood-burning fireplace, outdoor rain shower, and dedicated butler.',
    highlights: [
      'Heated private plunge pool (32°C year-round)',
      'Wood-burning fireplace & outdoor rain shower',
      'Dedicated personal butler on call',
    ],
    hotspots: [
      {
        id: 'king-teak-bed',
        label: 'King Teakwood Bed',
        angleDeg: 72,
        pitchPct: 52,
        floorX: 28,
        floorY: 46,
        zoneSize: '420 sq.ft Master',
        material: 'Hand-Carved Burma Teak',
        description:
          'Four-poster heirloom teakwood bed dressed in breathable long-staple cotton and warm wool throws.',
      },
      {
        id: 'heated-private-pool',
        label: 'Heated Private Pool',
        angleDeg: 185,
        pitchPct: 54,
        floorX: 74,
        floorY: 50,
        zoneSize: '360 sq.ft Heated Pool Deck',
        material: 'Heated Natural Stone',
        description:
          'Private heated plunge pool overlooking misty valleys, perfect for twilight swims even in cool Ooty weather.',
      },
      {
        id: 'villa-fireplace',
        label: 'Wood-Burning Fireplace',
        angleDeg: 285,
        pitchPct: 58,
        floorX: 50,
        floorY: 74,
        zoneSize: '260 sq.ft Salon',
        material: 'Local Granite Hearth',
        description:
          'Lit every evening at dusk by your personal butler with fragrant eucalyptus and cedarwood.',
      },
    ],
  },
  {
    id: 'heritage-courtyard-room',
    name: 'Heritage Courtyard Room',
    filterTags: ['suites'],
    categoryLabel: 'Heritage Room',
    wing: 'Old Bungalow Courtyard',
    sizeSqft: 480,
    maxAdults: 2,
    maxChildren: 2,
    bedSummary: 'Carved Teak King Bed',
    nightlyRateInr: 9800,
    extraAdultRateInr: 2000,
    imageUrl: '/src/assets/images/nilgiri_heritage_room_1797240750467.jpg',
    summary:
      'Warm South Indian heritage character with handcrafted Burma teak furniture, a private garden veranda, and complimentary evening filter coffee & snacks.',
    highlights: [
      'Handcrafted Burma teak furniture & Athangudi tiles',
      'Private veranda overlooking the quiet garden',
      'Complimentary evening filter coffee & hot snacks',
    ],
    hotspots: [
      {
        id: 'burma-teak-bed',
        label: 'King Teakwood Bed',
        angleDeg: 75,
        pitchPct: 52,
        floorX: 30,
        floorY: 46,
        zoneSize: '280 sq.ft Bedroom',
        material: 'Carved Burma Teak',
        description:
          'Restored heritage headboard carved by Tamil Nadu artisans, paired with soft cotton bedding.',
      },
      {
        id: 'garden-veranda',
        label: 'Private Garden Veranda',
        angleDeg: 185,
        pitchPct: 50,
        floorX: 76,
        floorY: 50,
        zoneSize: '110 sq.ft Veranda',
        material: 'Teak & Lime Plaster',
        description:
          'Shaded veranda opening to brass courtyard lamps, camellia shrubs, and evening filter coffee service.',
      },
      {
        id: 'rain-shower-bath',
        label: 'Courtyard Bath',
        angleDeg: 285,
        pitchPct: 56,
        floorX: 46,
        floorY: 74,
        zoneSize: '90 sq.ft Bath',
        material: 'Handmade Stone Tile',
        description:
          'Warm rain shower stocked with small-batch Nilgiri eucalyptus and vetiver bath oils.',
      },
    ],
  },
  {
    id: 'estate-family-residence',
    name: 'Estate Family Two-Bedroom Residence',
    filterTags: ['family_stays', 'suites'],
    categoryLabel: 'Family Residence',
    wing: 'Cedar Grove',
    sizeSqft: 1200,
    maxAdults: 4,
    maxChildren: 3,
    bedSummary: '2 Interconnecting Bedrooms',
    nightlyRateInr: 21000,
    extraAdultRateInr: 2500,
    imageUrl: '/src/assets/images/nilgiri_family_duplex_1797240750213.jpg',
    summary:
      'Designed for unhurried family time with two interconnecting bedrooms, a private mountain dining deck, and a warm evening bonfire setup included.',
    highlights: [
      'Two interconnecting bedrooms across two levels',
      'Private outdoor dining deck facing the hills',
      'Evening family bonfire setup included daily',
    ],
    hotspots: [
      {
        id: 'family-living',
        label: 'Downstairs Living Deck',
        angleDeg: 68,
        pitchPct: 56,
        floorX: 32,
        floorY: 58,
        zoneSize: '450 sq.ft Living Room',
        material: 'Warm Teak & Stone',
        description:
          'Spacious downstairs lounge where grandparents, parents, and children can gather comfortably.',
      },
      {
        id: 'upper-bedroom',
        label: 'Mezzanine Bedroom',
        angleDeg: 175,
        pitchPct: 36,
        floorX: 52,
        floorY: 34,
        zoneSize: '390 sq.ft Loft',
        material: 'Solid Teak Staircase',
        description:
          'Bright upper-floor bedroom with full acoustic privacy and peaceful sunrise hill views.',
      },
      {
        id: 'bonfire-deck',
        label: 'Valley Balcony',
        angleDeg: 280,
        pitchPct: 52,
        floorX: 78,
        floorY: 50,
        zoneSize: '240 sq.ft Dining Deck',
        material: 'Stone Terrace',
        description:
          'Private terrace set up each evening for family dinners and warm wood-fire snacks.',
      },
    ],
  },
];

export const TOUR_SPACES: TourSpace[] = [
  {
    id: 'tour-pool-villa',
    label: 'Pool Villa',
    subtitle: 'Nilgiri Forest Pool Villa · ₹26,000 / night',
    imageUrl: ROOMS[1].imageUrl,
    linkedRoomId: ROOMS[1].id,
    hotspots: ROOMS[1].hotspots,
  },
  {
    id: 'tour-planter-suite',
    label: "Tea Planter's Suite",
    subtitle: "The Tea Planter's Suite · ₹14,500 / night",
    imageUrl: ROOMS[0].imageUrl,
    linkedRoomId: ROOMS[0].id,
    hotspots: ROOMS[0].hotspots,
  },
  {
    id: 'tour-veranda-restaurant',
    label: 'The Veranda Restaurant',
    subtitle: 'All-Day South Indian & Continental Dining',
    imageUrl: VERANDA_DINING_IMAGE,
    hotspots: [
      {
        id: 'veranda-tables',
        label: 'Courtyard Dining Tables',
        angleDeg: 85,
        pitchPct: 58,
        floorX: 32,
        floorY: 58,
        zoneSize: '36 Covers',
        material: 'Teak & Brass Service',
        description:
          'Quiet candlelit tables under carved timber beams with views of the illuminated garden foliage.',
      },
      {
        id: 'timber-colonnade',
        label: 'Carved Timber Veranda',
        angleDeg: 185,
        pitchPct: 45,
        floorX: 54,
        floorY: 42,
        zoneSize: 'Open Garden Pavilion',
        material: 'Restored Rosewood',
        description:
          'Open-air covered veranda warmed by discreet overhead heaters during misty Ooty evenings.',
      },
      {
        id: 'chef-hearth',
        label: 'Live Appam & Hearth',
        angleDeg: 280,
        pitchPct: 52,
        floorX: 76,
        floorY: 54,
        zoneSize: 'Heritage Kitchen',
        material: 'Stone & Cast Iron',
        description:
          'Freshly ground South Indian chutneys, wood-fired appams, and slow-simmered Nilgiri stews.',
      },
    ],
  },
  {
    id: 'tour-infinity-pool',
    label: 'Heated Infinity Pool',
    subtitle: 'Heated to 30°C · Open 6:30 AM – 9:30 PM',
    imageUrl: HERO_ESTATE_IMAGE,
    hotspots: [
      {
        id: 'heated-pool-edge',
        label: 'Heated Private Pool',
        angleDeg: 140,
        pitchPct: 60,
        floorX: 48,
        floorY: 62,
        zoneSize: '25-Metre Heated Edge',
        material: 'Dark Granite',
        description:
          'Temperature-controlled warm mountain water framed by stone loungers and brass lanterns.',
      },
      {
        id: 'estate-arches',
        label: 'Twilight Estate Wing',
        angleDeg: 245,
        pitchPct: 44,
        floorX: 74,
        floorY: 42,
        zoneSize: 'Main Manor',
        material: 'Cut Stone & Teak',
        description:
          'Heritage arches lit warmly at dusk, reflecting cleanly across the still evening water.',
      },
      {
        id: 'tea-valley-view',
        label: 'Valley Balcony',
        angleDeg: 60,
        pitchPct: 48,
        floorX: 24,
        floorY: 44,
        zoneSize: '2,240m Elevation',
        material: 'Doddabetta Ridge',
        description:
          'Uninterrupted views across emerald Nilgiri tea gardens and drifting evening clouds.',
      },
    ],
  },
];

export const STAY_CATEGORIES: { id: StayCategory; label: string }[] = [
  { id: 'all', label: 'All Stays' },
  { id: 'suites', label: 'Suites' },
  { id: 'pool_villas', label: 'Pool Villas' },
  { id: 'family_stays', label: 'Family Stays' },
];

export const OPTIONAL_EXPERIENCES: OptionalExperience[] = [
  {
    id: 'airport-chauffeur',
    name: 'Coimbatore Airport Chauffeur Transfer',
    detail: 'Private chauffeur-driven Innova Hycross or sedan with warm towels & bottled water',
    priceInr: 3200,
  },
  {
    id: 'eucalyptus-spa',
    name: 'Nilgiri Eucalyptus Couple Spa',
    detail: '75-minute warm herbal oil therapy & eucalyptus steam ritual for two guests',
    priceInr: 4500,
  },
  {
    id: 'bonfire-dinner',
    name: 'Private Bonfire & Candlelight Dinner',
    detail: 'Three-course curated dinner served beside a private estate wood fire',
    priceInr: 3800,
  },
];

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'the-veranda',
    name: 'The Veranda',
    cuisine: 'All-Day South Indian & Continental Dining',
    hours: '7:30 AM – 10:30 PM Daily',
    locationLabel: 'Main Courtyard Pavilion',
    imageUrl: VERANDA_DINING_IMAGE,
    description:
      'From crisp ghee-roast dosas and Nilgiri pepper curries to wood-fired sourdough and classic roast chicken, every dish uses seasonal produce from nearby Ooty farms.',
    highlights: [
      'Kongunadu & Chettinad heritage thalis',
      'Pure vegetarian & Jain kitchen station available',
      'Freshly roasted Chikmagalur filter coffee',
    ],
  },
  {
    id: 'estate-tea-room',
    name: 'The Estate Tea Room',
    cuisine: 'Single-Estate Nilgiri Teas & Artisanal Bakery',
    hours: '9:00 AM – 8:30 PM Daily',
    locationLabel: 'East Tea Garden Terrace',
    imageUrl: ROOMS[0].imageUrl,
    description:
      'Taste rare winter-frost white and oolong teas harvested within five kilometres of the house, paired with warm cardamom scones and homemade dark chocolates.',
    highlights: [
      'Guided single-estate tea tasting at 4:30 PM',
      'Warm butter croissants & eggless cakes daily',
      'Fireside indoor seating and misty terrace tables',
    ],
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Priya & Karthik Venkataraman',
    city: 'Chennai',
    stayDate: 'Stayed November 2026',
    roomStayed: 'Nilgiri Forest Pool Villa',
    quote:
      'Waking up to mist drifting right past our heated plunge pool felt completely private. The butler remembered how we take our morning filter coffee from day one, and the Jain meals at The Veranda were thoughtful and delicious.',
  },
  {
    id: 'rev-2',
    guestName: 'Dr. Meera Subramanian',
    city: 'Bengaluru',
    stayDate: 'Stayed October 2026',
    roomStayed: "The Tea Planter's Suite",
    quote:
      'Quiet, dignified, and genuinely restful. Unlike crowded hotels in Ooty town, Doddabetta Road feels miles away from traffic while still being ten minutes from the Botanical Gardens.',
  },
  {
    id: 'rev-3',
    guestName: 'Oliver & Claire Bennett',
    city: 'London',
    stayDate: 'Stayed September 2026',
    roomStayed: 'Estate Family Two-Bedroom Residence',
    quote:
      'We travelled with our two children and my parents. Having two interconnecting rooms, warm wood fires in the evening, and a seamless chauffeur pickup from Coimbatore Airport made the entire week effortless.',
  },
];

export const PRESS_MENTIONS: PressMention[] = [
  {
    id: 'press-cnt',
    publication: 'Condé Nast Traveller India',
    excerpt: '“One of Tamil Nadu’s quietest architectural retreats—equal parts old-world planter bungalow and contemporary sanctuary.”',
    year: '2026',
  },
  {
    id: 'press-ad',
    publication: 'Architectural Digest',
    excerpt: '“Burma teak, local dark granite, and misty tea terraces come together without a single wasted gesture.”',
    year: '2026',
  },
];

export const TRAVEL_DISTANCES: TravelDistance[] = [
  {
    id: 'dist-cjb',
    place: 'Coimbatore International Airport (CJB)',
    distance: '88 km',
    driveTime: '2.5 hrs scenic drive',
  },
  {
    id: 'dist-gardens',
    place: 'Ooty Botanical Gardens',
    distance: '4 km',
    driveTime: '12 mins by car',
  },
  {
    id: 'dist-doddabetta',
    place: 'Doddabetta Peak Viewpoint',
    distance: '5.5 km',
    driveTime: '15 mins uphill',
  },
  {
    id: 'dist-coonoor',
    place: 'Coonoor Heritage Tea Estates',
    distance: '18 km',
    driveTime: '40 mins drive',
  },
];

export const HOUSE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What are your check-in and check-out times?',
    answer:
      'Check-in is from 2:00 PM and check-out is until 11:00 AM. If you arrive early from Coimbatore Airport, you are welcome to enjoy complimentary tea and snacks at The Estate Tea Room while your suite is prepared.',
  },
  {
    id: 'faq-2',
    question: 'Do children stay free at The Nilgiri House?',
    answer:
      'Yes. Children under 10 years stay complimentary when sharing existing bedding with parents, and their breakfast is included at no extra charge.',
  },
  {
    id: 'faq-3',
    question: 'How does the 10% Extended Stay Privilege work?',
    answer:
      'Any booking of 3 nights or more automatically receives a 10% discount on the stay and experience subtotal before 12% GST is calculated.',
  },
  {
    id: 'faq-4',
    question: 'Can you arrange Jain food, eggless cakes, or special celebration setups?',
    answer:
      'Yes, gladly. Simply mention Jain meals, pure vegetarian preferences, or eggless celebration cakes in the Meal & Arrival Notes box when confirming your stay.',
  },
  {
    id: 'faq-5',
    question: 'Is the private pool in the Forest Pool Villa heated?',
    answer:
      'Yes. Both the private plunge pool in the Nilgiri Forest Pool Villa and our main estate infinity pool are heated to a comfortable 30°C–32°C throughout the year.',
  },
];

export function calculateNilgiriInvoice(params: {
  room: RoomType;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  experienceIds: string[];
}) {
  const { room, checkIn, checkOut, adults, experienceIds } = params;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  const rawNights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  const nights = Number.isFinite(rawNights) && rawNights > 0 ? Math.min(rawNights, 30) : 1;

  const baseRoomInr = room.nightlyRateInr * nights;
  const extraAdults = Math.max(0, adults - 2);
  const extraAdultInr = extraAdults * room.extraAdultRateInr * nights;
  const roomSubtotalInr = baseRoomInr + extraAdultInr;

  const selectedExperiences = OPTIONAL_EXPERIENCES.filter((e) =>
    experienceIds.includes(e.id)
  );
  const experiencesTotalInr = selectedExperiences.reduce(
    (sum, e) => sum + e.priceInr,
    0
  );

  const subtotalBeforeDiscount = roomSubtotalInr + experiencesTotalInr;
  const extendedStayDiscountInr =
    nights >= 3 ? Math.round(subtotalBeforeDiscount * 0.1) : 0;
  const taxableSubtotal = subtotalBeforeDiscount - extendedStayDiscountInr;
  const gstInr = Math.round(taxableSubtotal * 0.12);
  const totalInr = taxableSubtotal + gstInr;

  return {
    nights,
    baseRoomInr,
    extraAdults,
    extraAdultInr,
    roomSubtotalInr,
    selectedExperiences,
    experiencesTotalInr,
    subtotalBeforeDiscount,
    extendedStayDiscountInr,
    gstInr,
    totalInr,
  };
}

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function getDefaultDates() {
  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 12);
  const outDate = new Date(inDate);
  outDate.setDate(inDate.getDate() + 3);

  const toISO = (d: Date) => d.toISOString().split('T')[0];
  return {
    todayISO: toISO(today),
    checkIn: toISO(inDate),
    checkOut: toISO(outDate),
  };
}
