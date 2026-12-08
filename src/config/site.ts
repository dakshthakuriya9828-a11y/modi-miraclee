/**
 * Central site configuration and verified business data for Modi Miracle Resort.
 * All photographs point to original assets in /public/images/resort-01..26.jpeg.
 */

export const site = {
  name: 'Modi Miracle Resort',
  shortName: 'Modi Miracle',
  location: 'Jaipur, Rajasthan, India',
  tagline: 'Where Grand Celebrations Become Timeless Memories',
  phone: '+91 7062099110',
  phoneHref: 'tel:+917062099110',
  whatsapp: '917062099110',
  whatsappUrl: 'https://wa.me/917062099110',
  email: 'modimiracle@gmail.com',
  emailHref: 'mailto:modimiracle@gmail.com',
  address: 'Modi Miracle Resort, Jaipur, Rajasthan, India',
  mapEmbedUrl: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
} as const;

export const hasPhone = site.phone.length > 0;
export const hasWhatsApp = site.whatsapp.length > 0;
export const hasEmail = site.email.length > 0;

export const businessFacts = {
  capacityTotal: 'Approximately 5,000 guests',
  capacityDetail: 'Approximately 5,000 guests across combined sitting and standing arrangements.',
  pricingDisclaimer:
    'All published figures are indicative starting estimates. Final tariffs, date availability, decor, catering, and event arrangements must be confirmed directly with Modi Miracle Resort at the time of booking.',
  facilities: {
    washrooms: 'Three outdoor washrooms available on property grounds.',
    makeupRoom:
      'No separate makeup room is provided on site — families and bridal artists are advised to plan suite or pre-arrival preparation accordingly.',
    transparencyNote:
      'We publish verified property information transparently so families and wedding planners can plan logistics accurately with zero surprises.',
  },
  packages: [
    {
      id: 'banquet-hall',
      name: 'Banquet Hall Only',
      price: '₹99,000',
      priceLabel: '₹99,000 (Indicative)',
      duration: 'Single Celebration Day / Session',
      venueIncluded: 'Indoor Banquet Hall',
      summary:
        'Exclusive access to the grand indoor Banquet Hall with crystal chandeliers, coffered ceiling, lounge & banquet seating capability, and central stage zone.',
      highlights: [
        'Grand indoor Banquet Hall access',
        'Ideal for receptions, sangeet nights, engagements & corporate galas',
        'Supports round-table dining, sofa lounges, or theatre seating',
        'Confirm exact hours, decor & power arrangements with the resort',
      ],
    },
    {
      id: 'wedding-garden',
      name: 'Wedding Garden Only',
      price: 'Approx. ₹1,50,000',
      priceLabel: 'Approximately ₹1,50,000',
      duration: 'Single Celebration Day / Session',
      venueIncluded: 'Expansive Open-Air Wedding Garden',
      summary:
        'Open-air landscaped wedding lawn framed by palm lines, architectural colonnades, and evening lighting — built for grand baraats, mandaps, and starlit receptions.',
      highlights: [
        'Expansive open-air landscaped Wedding Garden',
        'Suitable for large-scale gatherings, baraat entries & outdoor mandaps',
        'Access to three outdoor washrooms on the grounds',
        'Confirm exact timings, decor & arrangements with the resort',
      ],
    },
    {
      id: 'one-day-complete',
      name: 'One-Day Complete Wedding Package',
      price: 'Approx. ₹1,50,000',
      priceLabel: 'Approximately ₹1,50,000',
      duration: 'One Full Wedding Day',
      venueIncluded: 'Banquet Hall + Wedding Garden',
      featured: true,
      summary:
        'Seamless single-day celebration combining both the indoor Banquet Hall and the open-air Wedding Garden — ideal for morning rituals through grand midnight receptions.',
      highlights: [
        'Includes both the Banquet Hall and the Wedding Garden',
        'Stage daytime rituals outdoors and evening festivities indoors or under the stars',
        'Combined property capacity up to approximately 5,000 guests (sitting & standing)',
        'Final inclusions and schedule confirmed directly with the resort',
      ],
    },
    {
      id: 'three-day-destination',
      name: 'Three-Day Destination Wedding Package',
      price: 'Approx. ₹6,00,000',
      priceLabel: 'Approximately ₹6,00,000',
      duration: 'Three Celebration Days',
      venueIncluded: 'Full Multi-Day Resort Celebration Access',
      summary:
        'A three-day celebration buyout across the Banquet Hall and Wedding Garden for Haldi, Mehendi, Sangeet, Baraat, Pheras, and Reception at one regal Jaipur address.',
      highlights: [
        'Three full days of celebration access across Banquet Hall & Wedding Garden',
        'Designed for multi-function destination weddings & visiting families',
        'Flexible zoning for rituals, dining, and grand evening productions',
        'Confirm exact dates, custom requirements & arrangements with the resort',
      ],
    },
  ],
} as const;

export type ImageCategory =
  | 'Resort & Lawns'
  | 'Banquet Hall'
  | 'Stages & Mandaps'
  | 'Celebrations & Entries'
  | 'Ambience & Details';

export type ImageSlot = {
  id: string;
  label: string;
  image: string;
  category: ImageCategory;
  orientation: 'landscape' | 'portrait';
  caption: string;
};

/**
 * All 26 original unique photographs verified from public/images.
 */
export const allPhotos: ImageSlot[] = [
  {
    id: 'photo-24',
    label: 'Modi Miracle Resort Main Facade & Courtyard',
    image: '/images/resort-24.jpeg',
    category: 'Resort & Lawns',
    orientation: 'landscape',
    caption: 'Checkered stone forecourt, architectural jali arches, landscaped lawn, and Miracle skyline.',
  },
  {
    id: 'photo-26',
    label: 'Manicured Wedding Lawn & Topiary Gardens',
    image: '/images/resort-26.jpeg',
    category: 'Resort & Lawns',
    orientation: 'landscape',
    caption: 'Sculpted garden topiaries and sunlit green wedding lawn in front of the main colonnade.',
  },
  {
    id: 'photo-19',
    label: 'Night-Illuminated Resort Colonnade',
    image: '/images/resort-19.jpeg',
    category: 'Resort & Lawns',
    orientation: 'landscape',
    caption: 'Evening celebration along the illuminated architectural arches and palm-lined courtyard.',
  },
  {
    id: 'photo-21',
    label: 'Grand Illuminated Reception Foyer',
    image: '/images/resort-21.jpeg',
    category: 'Resort & Lawns',
    orientation: 'landscape',
    caption: 'Coffered ceiling portico with warm ambient lighting, saffron drapery, and jali portals.',
  },
  {
    id: 'photo-25',
    label: 'Grand Banquet Hall Interior & Chandeliers',
    image: '/images/resort-25.jpeg',
    category: 'Banquet Hall',
    orientation: 'landscape',
    caption: 'Plush lounge seating, patterned carpet, round banquet tables, and tiered crystal chandeliers.',
  },
  {
    id: 'photo-22',
    label: 'Banquet Hall Stage & Gala Seating',
    image: '/images/resort-22.jpeg',
    category: 'Banquet Hall',
    orientation: 'landscape',
    caption: 'Expansive indoor banquet hall arranged for sangeet performances, conferences, and formal ceremonies.',
  },
  {
    id: 'photo-04',
    label: 'Lotus-Petal Illuminated Banquet Stage',
    image: '/images/resort-04.jpeg',
    category: 'Banquet Hall',
    orientation: 'landscape',
    caption: 'Indoor stage featuring sculptural glowing lotus petals, teal drapes, and purple-ivory floral borders.',
  },
  {
    id: 'photo-02',
    label: 'Ivory Floral & Crystal Chandelier Stage',
    image: '/images/resort-02.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'landscape',
    caption: 'Grand reception stage framed with white floral waves and seven cascading crystal chandeliers.',
  },
  {
    id: 'photo-23',
    label: 'Wedding Garden Under Starry Fairy Lights',
    image: '/images/resort-23.jpeg',
    category: 'Resort & Lawns',
    orientation: 'portrait',
    caption: 'Expansive evening wedding garden carpeted in warm golden string lights and uplighted palms.',
  },
  {
    id: 'photo-01',
    label: 'Groom Rath Entry with Cold Sparklers',
    image: '/images/resort-01.jpeg',
    category: 'Celebrations & Entries',
    orientation: 'portrait',
    caption: 'High-energy baraat arrival on a floral chariot illuminated by twin sparkler fountains.',
  },
  {
    id: 'photo-03',
    label: 'Joyful Daytime Baraat & Confetti Shower',
    image: '/images/resort-03.jpeg',
    category: 'Celebrations & Entries',
    orientation: 'portrait',
    caption: 'Families dancing beneath a sky-high burst of festive confetti during a sunlit wedding procession.',
  },
  {
    id: 'photo-05',
    label: 'Sunset Rose-Cascade Wedding Stage',
    image: '/images/resort-05.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'portrait',
    caption: 'Blush-pink and ivory floral stage with golden chandeliers along a crimson velvet runway.',
  },
  {
    id: 'photo-06',
    label: 'Evening Couple Loveseat & Floral Arch',
    image: '/images/resort-06.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'portrait',
    caption: 'Intimate night-sky engagement or reception backdrop draped in fairy lights and warm blooms.',
  },
  {
    id: 'photo-09',
    label: 'Crimson Velvet & Floral Entrance Gateway',
    image: '/images/resort-09.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Welcoming wedding archway styled with crimson drapes, hanging wicker baskets, and chandeliers.',
  },
  {
    id: 'photo-10',
    label: 'Banquet Hall Round-Table Dining Arrangement',
    image: '/images/resort-10.jpeg',
    category: 'Banquet Hall',
    orientation: 'portrait',
    caption: 'Gold brocade banquet tables, terracotta chair sashes, and rectangular crystal chandeliers.',
  },
  {
    id: 'photo-12',
    label: 'Chandelier & Fairy-Light Tunnel Walkway',
    image: '/images/resort-12.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Arched canopy of twinkling lights and crystal chandeliers guiding guests toward the main stage.',
  },
  {
    id: 'photo-13',
    label: 'White Floral Pavilion & Cascading Fountain',
    image: '/images/resort-13.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Nighttime stone courtyard framed with ivory blossoms, warm uplights, and suspended chandeliers.',
  },
  {
    id: 'photo-15',
    label: 'Mirrored Candlelit Garden Aisle at Twilight',
    image: '/images/resort-15.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'portrait',
    caption: 'Reflective glass walkway lined with glowing pillar candles and overhead lanterns under trees.',
  },
  {
    id: 'photo-16',
    label: 'Marigold & Fuchsia Haldi Mehendi Corner',
    image: '/images/resort-16.jpeg',
    category: 'Celebrations & Entries',
    orientation: 'portrait',
    caption: 'Festive lawn seating with vibrant drapes, floor bolsters, and fairy lights for pre-wedding rituals.',
  },
  {
    id: 'photo-17',
    label: 'Gold-Trimmed Pillar Ballroom Dining',
    image: '/images/resort-17.jpeg',
    category: 'Banquet Hall',
    orientation: 'portrait',
    caption: 'Formal indoor dining layout accented with golden chair bows and classical architectural columns.',
  },
  {
    id: 'photo-18',
    label: 'Lantern-Lit Garden Mandap Under the Stars',
    image: '/images/resort-18.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'portrait',
    caption: 'Evening open-air wedding mandap anchored by lantern-flanked floral aisles on lush green turf.',
  },
  {
    id: 'photo-20',
    label: 'Sunlit Garden Ceremony Aisle',
    image: '/images/resort-20.jpeg',
    category: 'Stages & Mandaps',
    orientation: 'portrait',
    caption: 'Daytime lawn vows with petal-strewn turf, wooden cross-back chairs, and an ivory floral arch.',
  },
  {
    id: 'photo-07',
    label: 'Sunlit Poolside Lounge Deck (Ambience Inspiration)',
    image: '/images/resort-07.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Architectural stone poolside patio and resort leisure atmosphere inspiration.',
  },
  {
    id: 'photo-08',
    label: 'Illuminated Waterfall Courtyard (Ambience Inspiration)',
    image: '/images/resort-08.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Dusk water cascade and stone wall lighting inspiration for luxury celebrations.',
  },
  {
    id: 'photo-11',
    label: 'Contemporary Twin Suite Styling (Visual Archive)',
    image: '/images/resort-11.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Warm cove-lit hospitality interior styling from our resort aesthetic archive.',
  },
  {
    id: 'photo-14',
    label: 'Timber-Panel Lounge Styling (Visual Archive)',
    image: '/images/resort-14.jpeg',
    category: 'Ambience & Details',
    orientation: 'portrait',
    caption: 'Warm neutral lighting and minimalist drapery aesthetic from our visual archive.',
  },
];

const byId = (id: string): ImageSlot => {
  const found = allPhotos.find((p) => p.id === id);
  if (!found) throw new Error(`Missing photo slot: ${id}`);
  return found;
};

export const images = {
  // Core Resort & Venues
  heroHome: byId('photo-24'),
  aboutHero: byId('photo-26'),
  aboutStory: byId('photo-20'),
  storyHero: byId('photo-21'),
  venuesHero: byId('photo-02'),
  ballroomHero: byId('photo-25'),
  ballroomStage: byId('photo-22'),
  ballroomDecor: byId('photo-04'),
  ballroomDining: byId('photo-10'),
  ballroomPillars: byId('photo-17'),
  gardenHero: byId('photo-26'),
  gardenNight: byId('photo-23'),
  gardenEvening: byId('photo-18'),
  gardenDay: byId('photo-20'),
  gardenSunset: byId('photo-05'),

  // Experiences, Celebrations & Decor
  destinationHero: byId('photo-19'),
  destinationAisle: byId('photo-15'),
  experiencesHero: byId('photo-12'),
  decorHero: byId('photo-04'),
  decorEntrance: byId('photo-09'),
  decorPavilion: byId('photo-13'),
  decorHaldi: byId('photo-16'),
  celebrationsHero: byId('photo-01'),
  celebrationsConfetti: byId('photo-03'),
  corporateHero: byId('photo-22'),
  privateHero: byId('photo-06'),

  // Capacity, Amenities, Packages, Pricing, FAQ, Enquiry, Contact
  capacityHero: byId('photo-23'),
  amenitiesHero: byId('photo-13'),
  packagesHero: byId('photo-02'),
  pricingHero: byId('photo-05'),
  faqHero: byId('photo-06'),
  enquiryHero: byId('photo-09'),
  contactHero: byId('photo-18'),
  waterAmbience: byId('photo-08'),
  poolAmbience: byId('photo-07'),
  suiteArchive1: byId('photo-11'),
  suiteArchive2: byId('photo-14'),

  // Preserved compatibility keys for archived legacy page files
  architectureHero: byId('photo-24'),
  architectureDetail: byId('photo-21'),
  awardsHero: byId('photo-02'),
  cateringHero: byId('photo-10'),
  cateringDetail: byId('photo-17'),
  diningHero: byId('photo-10'),
  diningPlating: byId('photo-17'),
  roomsHero: byId('photo-11'),
  roomsSuite: byId('photo-11'),
  roomsDetail: byId('photo-14'),
  fallsHero: byId('photo-08'),
  fallsDetail: byId('photo-13'),
  mirageHero: byId('photo-26'),
  mirageDetail: byId('photo-20'),
  moonlightHero: byId('photo-23'),
  moonlightDetail: byId('photo-18'),
  homeBallroom: byId('photo-25'),
  homeLawns: byId('photo-26'),
  homeFalls: byId('photo-08'),
  homeRooms: byId('photo-11'),
  homeDining: byId('photo-10'),
  homeWeddings: byId('photo-05'),
  homeDestination: byId('photo-19'),
  homeGallery1: byId('photo-01'),
  homeGallery2: byId('photo-09'),
  homeGallery3: byId('photo-15'),
  homeGallery4: byId('photo-18'),
  destinationDetail: byId('photo-15'),
  socialHero: byId('photo-06'),
};

export const filmSlots: ImageSlot[] = [
  byId('photo-01'),
  byId('photo-24'),
  byId('photo-08'),
];
