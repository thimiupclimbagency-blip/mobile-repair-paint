// =============================================================================
// REUSABLE CLIENT CONFIGURATION — SINGLE SOURCE OF TRUTH
// =============================================================================
// To launch this site for a new local business:
// 1. Update every field in this file (replace [PLACEHOLDER] values).
// 2. Replace images in /src/assets/images/ (keep WebP format).
// 3. Run the SEO script & build (npm run build).
// Never hardcode business names, phone numbers, cities, or services inside
// page or component files.
// =============================================================================

export type ServiceSlug =
  | 'brake-repair'
  | 'battery-replacement'
  | 'starter-alternator-repair'
  | 'oil-change'
  | 'check-engine-diagnostics'
  | 'ac-heating-repair'
  | 'suspension-steering'
  | 'tire-roadside-help';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceConfig {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  seoTitle: string; // Under 60 chars
  metaDescription: string; // 140-160 chars
  iconType: 'webp' | 'svg';
  iconSrc?: string;
  iconWidth?: number;
  iconHeight?: number;
  svgKey?: 'diagnostics' | 'ac-heating' | 'suspension' | 'tire-roadside';
  iconAlt: string;
  cardSummary: string;
  relatedSlugs: ServiceSlug[];
  // 300+ words of original, helpful plain-English content per service page
  heroIntro: string;
  problemTitle: string;
  problemParagraphs: string[];
  symptomsTitle: string;
  symptoms: string[];
  howWeFixTitle: string;
  howWeFixSteps: { title: string; detail: string }[];
  expectationsTitle: string;
  expectations: string[];
  serviceFaq: ServiceFaqItem[];
}

export interface AreaZone {
  id: string;
  name: string;
  zip: string;
  state: string;
  eta: string;
  lat: number;
  lng: number;
  featuredInHero?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  area: string;
  service: string;
  rating: number;
  headline: string;
  body: string;
  dateLabel: string;
  isPlaceholder?: boolean;
}

export const businessConfig = {
  // Core Identity
  name: 'Mini Boss Mobile Mechanic',
  shortWordmark: 'Mini Boss',
  businessType: 'Mobile Mechanic',
  city: 'Atlanta',
  state: 'GA',
  country: 'US',
  locationLabel: 'Atlanta, GA',
  serviceAreaHeadline: 'Around Metro Atlanta',

  // Domain & Canonical URL (replace with live HTTPS domain before launch)
  siteUrl: 'https://[PLACEHOLDER_DOMAIN]',

  // Contact (email, Google Business Profile & booking links intentionally omitted)
  phoneDisplay: '+1 (678) 608-0681',
  phoneRaw: '+16786080681',
  telHref: 'tel:+16786080681',
  smsBaseHref: 'sms:+16786080681',
  email: null as string | null,
  googleBusinessProfileUrl: null as string | null,
  bookingUrl: null as string | null,

  // Hours & Credentials
  hoursLabel: 'Open 24/7',
  hoursDetail: 'Days, nights, weekends, and holidays across Atlanta.',
  openingHoursSchema: 'Mo-Su 00:00-23:59',
  warrantyLabel: '[PLACEHOLDER: Warranty Term]',
  certificationLabel: '[PLACEHOLDER: ASE / License Badge]',
  yearsInBusinessLabel: '[PLACEHOLDER: Years in Business]',
  dispatchBaseLabel: 'Mobile Dispatch — Atlanta, GA',

  // Theme Colors (mirrored in src/index.css @theme)
  colors: {
    brandPrimary: '#d33a18',
    brandDark: '#a62a10',
    accentYellow: '#ffd400',
    accentYellowHover: '#f2c600',
    canvasCream: '#faf5ea',
    canvasCreamSoft: '#f3ecdc',
    ink: '#141414',
    charcoal: '#1c1c1c',
  },

  // WebP Image Assets
  images: {
    mascot: '/src/assets/images/mascot_transparent.webp',
    mascotWidth: 513,
    mascotHeight: 640,
    mascotAlt: 'Mini Boss Mobile Mechanic cartoon mascot holding a wrench and giving a thumbs up',
    heroScene: '/src/assets/images/hero_scene_transparent.webp',
    heroSceneWidth: 960,
    heroSceneHeight: 497,
    heroSceneAlt: 'Mini Boss Mobile Mechanic cartoon mascot standing beside a mobile repair van',
    ogImage: '/src/assets/images/og_share.webp',
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },

  // Page Feature Toggles (switch pages ON or OFF cleanly from one place)
  pages: {
    home: true,
    services: true,
    serviceDetail: true,
    about: true,
    gallery: false, // Disabled per brief
    contact: true,
    privacy: false, // Disabled per brief
    thankYou: true,
    notFound: true,
  },

  // Top Navigation Links (clean 4-link contract)
  navLinks: [
    { label: 'Services', href: '/services' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  // Hero Content
  hero: {
    headline: "ATLANTA'S MOBILE MECHANIC",
    subcopy:
      'Car stuck at home, work, or on the road? We drive our tools right to you. Call 24/7 or text for a free quote.',
    emergencyPrompt: 'Car broke down right now? Talk to a mechanic fast.',
    zipTitle: 'Check if we cover your Atlanta spot',
    zipPlaceholder: 'Enter Atlanta ZIP (e.g. 30309)',
    zipButtonLabel: 'Check Area',
    trustItems: ['24/7 Dispatch', 'No Tow Needed', 'Free SMS Quotes'],
    marqueeItems: [
      '24/7 Mobile Repair',
      'Brakes At Your Spot',
      'Dead Battery Swaps',
      'Check Engine Scans',
      'Starter & Alternator',
      'Free Text Quotes',
    ],
  },

  // Coverage Area Polygon (Metro Atlanta & I-285 Loop — NO markers/pins on map)
  map: {
    centerLat: 33.7676,
    centerLng: -84.388,
    defaultZoom: 10,
    legendLabel: 'Covered Metro Atlanta Area',
    polygonCoords: [
      [33.998, -84.622],
      [34.042, -84.425],
      [34.028, -84.225],
      [33.94, -84.128],
      [33.79, -84.125],
      [33.635, -84.185],
      [33.568, -84.385],
      [33.588, -84.565],
      [33.715, -84.668],
      [33.868, -84.675],
    ] as [number, number][],
  },

  // Primary Atlanta Areas (used by hero Serving chips + ZIP coverage checker)
  // Response times are typical estimates; adjust to match real dispatch times.
  areaZones: [
    {
      id: 'midtown',
      name: 'Midtown',
      zip: '30309',
      state: 'GA',
      eta: '[PLACEHOLDER: 30–45 min]',
      lat: 33.7838,
      lng: -84.3831,
      featuredInHero: true,
    },
    {
      id: 'buckhead',
      name: 'Buckhead',
      zip: '30305',
      state: 'GA',
      eta: '[PLACEHOLDER: 30–50 min]',
      lat: 33.839,
      lng: -84.3799,
      featuredInHero: true,
    },
    {
      id: 'decatur',
      name: 'Decatur',
      zip: '30030',
      state: 'GA',
      eta: '[PLACEHOLDER: 35–55 min]',
      lat: 33.7748,
      lng: -84.2963,
      featuredInHero: true,
    },
    {
      id: 'sandy-springs',
      name: 'Sandy Springs',
      zip: '30328',
      state: 'GA',
      eta: '[PLACEHOLDER: 35–55 min]',
      lat: 33.9304,
      lng: -84.3733,
      featuredInHero: true,
    },
    {
      id: 'marietta',
      name: 'Marietta',
      zip: '30060',
      state: 'GA',
      eta: '[PLACEHOLDER: 40–60 min]',
      lat: 33.9526,
      lng: -84.5499,
      featuredInHero: true,
    },
    {
      id: 'east-point',
      name: 'East Point',
      zip: '30344',
      state: 'GA',
      eta: '[PLACEHOLDER: 30–50 min]',
      lat: 33.6796,
      lng: -84.4394,
      featuredInHero: true,
    },
    {
      id: 'smyrna',
      name: 'Smyrna',
      zip: '30080',
      state: 'GA',
      eta: '[PLACEHOLDER: 35–55 min]',
      lat: 33.8839,
      lng: -84.5144,
    },
    {
      id: 'brookhaven',
      name: 'Brookhaven',
      zip: '30319',
      state: 'GA',
      eta: '[PLACEHOLDER: 30–50 min]',
      lat: 33.8593,
      lng: -84.3396,
    },
    {
      id: 'dunwoody',
      name: 'Dunwoody',
      zip: '30338',
      state: 'GA',
      eta: '[PLACEHOLDER: 35–55 min]',
      lat: 33.9462,
      lng: -84.3346,
    },
    {
      id: 'college-park',
      name: 'College Park',
      zip: '30337',
      state: 'GA',
      eta: '[PLACEHOLDER: 30–50 min]',
      lat: 33.6534,
      lng: -84.4494,
    },
    {
      id: 'downtown',
      name: 'Downtown',
      zip: '30303',
      state: 'GA',
      eta: '[PLACEHOLDER: 25–45 min]',
      lat: 33.7537,
      lng: -84.3899,
    },
    {
      id: 'tucker',
      name: 'Tucker',
      zip: '30084',
      state: 'GA',
      eta: '[PLACEHOLDER: 40–60 min]',
      lat: 33.8545,
      lng: -84.2171,
    },
  ] as AreaZone[],

  // Additional Atlanta ZIP prefixes accepted by the quick coverage checker
  coveredZipPrefixes: ['300', '301', '302', '303', '311'],

  // Static display pills shown directly under the map (non-clickable spans; NOT repeated in footer)
  staticAreasServed: [
    'Midtown',
    'Buckhead',
    'Downtown',
    'Decatur',
    'Sandy Springs',
    'Marietta',
    'Smyrna',
    'Brookhaven',
    'Dunwoody',
    'East Point',
    'College Park',
    'Tucker',
    'Chamblee',
    'Doraville',
    'Old Fourth Ward',
    'Virginia-Highland',
  ],

  // 8 Core Mobile Mechanic Services (NO prices anywhere per brief)
  services: [
    {
      slug: 'brake-repair',
      name: 'Brake Repair',
      shortName: 'Brakes',
      seoTitle: 'Brake Repair in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Squeaking or grinding brakes in Atlanta? We replace pads and rotors right in your driveway 24/7. Call Mini Boss or text for a free quote today.',
      iconType: 'webp',
      iconSrc: '/src/assets/images/icon_brakes.webp',
      iconWidth: 337,
      iconHeight: 320,
      iconAlt: 'Cartoon disc brake rotor and red caliper icon',
      cardSummary: 'Brake pads, rotors, calipers, and fluid checks done at your spot.',
      relatedSlugs: ['suspension-steering', 'tire-roadside-help', 'oil-change'],
      heroIntro:
        'Bad brakes make every Atlanta stop risky. Skip the tow truck and long repair shop wait. We come to your home, office, or parking lot with tools and fresh parts to fix your brakes safely.',
      problemTitle: 'Why driving on worn brakes costs you more',
      problemParagraphs: [
        'Stop-and-go traffic on I-75, I-85, and Peachtree wears brake pads down fast. A light squeak today turns into metal-on-metal grinding fast. Waiting too long damages your rotors and calipers.',
        'You should not have to drive a shaky car across town just to leave it at a garage for two days. Our mobile setup handles front and rear brake jobs right where you park. We clean, grease, and bolt everything back to factory torque specs.',
        'Once we finish, we check your brake fluid level and test pedal feel before handing back your keys. You stay safe on busy Atlanta roads without burning a whole day in a waiting room.',
      ],
      symptomsTitle: 'Signs your car needs brake repair',
      symptoms: [
        'High-pitched squealing or screeching when you slow down',
        'Deep grinding sound coming from a front or rear wheel',
        'Steering wheel or brake pedal shakes during highway stops',
        'Brake pedal feels soft, spongy, or sinks toward the floor',
        'Car pulls to the left or right when you press the brake',
        'Dashboard brake warning light stays lit while driving',
      ],
      howWeFixTitle: 'How our mobile brake service works',
      howWeFixSteps: [
        {
          title: 'Inspect wheels and pads',
          detail: 'We lift your vehicle safely, remove the wheels, and check pad thickness, rotors, and calipers.',
        },
        {
          title: 'Clear quote before work',
          detail: 'We walk you through what needs swapping now and what can wait. No surprise add-ons.',
        },
        {
          title: 'Install and torque parts',
          detail: 'We fit new pads and rotors, lube slide pins, bed the hardware, and torque every lug nut.',
        },
        {
          title: 'Pedal and safety check',
          detail: 'We pump the brakes, inspect fluid levels, and make sure your stop feels firm and straight.',
        },
      ],
      expectationsTitle: 'What to expect on site in Atlanta',
      expectations: [
        'Flat, paved spot with room to open the car doors on one side',
        'Most front or rear pad-and-rotor swaps finish in one visit',
        'Old parts hauled away cleanly so your driveway stays spotless',
        'Honest advice on remaining pad life at the other axle',
      ],
      serviceFaq: [
        {
          question: 'Can you change brake pads and rotors in my apartment lot?',
          answer:
            'Yes. As long as the spot is flat and your complex allows light car work, we can handle it. Call us if you are unsure.',
        },
        {
          question: 'How do I get a brake quote without paying for a shop visit?',
          answer:
            'Text or call with your year, make, model, and which axle is noisy. We send a free SMS quote before we roll out.',
        },
      ],
    },
    {
      slug: 'battery-replacement',
      name: 'Battery Replacement',
      shortName: 'Battery',
      seoTitle: 'Battery Swap in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Dead car battery in Atlanta? We test, jump, and swap batteries on the spot 24/7. Call Mini Boss Mobile Mechanic or text for a free quote now.',
      iconType: 'webp',
      iconSrc: '/src/assets/images/icon_battery.webp',
      iconWidth: 383,
      iconHeight: 320,
      iconAlt: 'Cartoon car battery icon with yellow lightning bolt',
      cardSummary: 'Dead battery testing, terminal cleaning, and fast on-site replacement.',
      relatedSlugs: ['starter-alternator-repair', 'check-engine-diagnostics', 'tire-roadside-help'],
      heroIntro:
        'Nothing ruins your morning faster than a quiet click when you turn the key. Georgia summer heat kills car batteries quietly. We test your charging system and swap your dead battery right where your car sits.',
      problemTitle: 'Heat, short trips, and sudden dead batteries',
      problemParagraphs: [
        'Hot Atlanta summers dry out battery fluid and corrode cable ends. Short trips to the store never give your battery enough time to recharge fully. Then one cool morning or late shift, the engine refuses to crank.',
        'Buying a battery yourself means getting a ride to the parts store, wrestling a heavy box, and returning the core for a deposit. We skip all that hassle. We bring the testing meter, cleaning tools, and the right battery group size directly to your parking spot.',
        'We do not guess and swap good batteries. First we check resting voltage, cranking amps, and alternator output. That way you know the real cause before spending a dime.',
      ],
      symptomsTitle: 'Signs your battery is failing',
      symptoms: [
        'Engine cranks slowly or sounds weak when turning the key',
        'Rapid clicking sound with dim dashboard and dome lights',
        'Car needs repeated jump starts to get going each day',
        'White, green, or powdery corrosion crust on battery posts',
        'Swollen battery case or strong rotten-egg sulfur smell',
        'Battery is older than three to four Atlanta summers',
      ],
      howWeFixTitle: 'How we test and replace your battery',
      howWeFixSteps: [
        {
          title: 'Test battery and alternator',
          detail: 'We check health, load capacity, and charging voltage to confirm it is not an alternator problem.',
        },
        {
          title: 'Clean corroded terminals',
          detail: 'We scrub both cable clamps clean so fresh power flows smoothly without voltage drops.',
        },
        {
          title: 'Install proper battery size',
          detail: 'We bolt in a matched replacement battery securely in its tray with tight hold-downs.',
        },
        {
          title: 'Verify strong start-up',
          detail: 'We start the car, check charging volts with lights and A/C on, and recycle the old battery.',
        },
      ],
      expectationsTitle: 'Why drivers call instead of buying from a chain',
      expectations: [
        'No waiting on a ride to and from a parts store counter',
        'Full check of cables and alternator so you are not stranded twice',
        'Works in driveways, office garages, and roadside shoulders',
        'Available 24/7 for early-morning and late-night no-starts',
      ],
      serviceFaq: [
        {
          question: 'Can you come swap my battery at night?',
          answer:
            'Yes. We run 24/7 across Atlanta. Call +1 (678) 608-0681 and tell us your car details and cross street.',
        },
        {
          question: 'What if a new battery does not fix my no-start?',
          answer:
            'We test before we swap. If your starter or alternator is the real culprit, we tell you upfront so you only pay for the right repair.',
        },
      ],
    },
    {
      slug: 'starter-alternator-repair',
      name: 'Starter & Alternator Repair',
      shortName: 'Starter',
      seoTitle: 'Starter Repair in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Car will not start or battery keeps dying in Atlanta? We test and swap starters and alternators on site 24/7. Call or text Mini Boss for a quote.',
      iconType: 'webp',
      iconSrc: '/src/assets/images/icon_starter.webp',
      iconWidth: 412,
      iconHeight: 320,
      iconAlt: 'Cartoon alternator and starter motor with yellow gears',
      cardSummary: 'No-start testing, starter motor swaps, and alternator replacements.',
      relatedSlugs: ['battery-replacement', 'check-engine-diagnostics', 'tire-roadside-help'],
      heroIntro:
        'A jump start only buys minutes when an alternator stops charging. And a bad starter leaves your engine dead quiet even with a fresh battery. We diagnose which part failed and swap it on site without a tow bill.',
      problemTitle: 'Stop guessing between battery, starter, and alternator',
      problemParagraphs: [
        'Many Atlanta drivers pay for a new battery only to end up stuck again two days later. That happens when a worn alternator drains the new battery on every drive. Or when starter contacts fail right after you park at work.',
        'Our mobile mechanic brings load testers, multimeters, and heavy sockets to pinpoint the true problem. We inspect starter wiring, ground straps, serpentine belts, and charging output right in your spot.',
        'Replacing a failed starter or alternator where your car sits saves you a flatbed tow fee and keeps your vehicle out of a crowded shop lot.',
      ],
      symptomsTitle: 'Signs of a bad starter or alternator',
      symptoms: [
        'Single loud click or total silence when pressing Start',
        'Headlights flicker or dim while idling at red lights',
        'Red battery icon lights up on your dashboard while driving',
        'Car starts with a jump, then stalls minutes later',
        'Whining or burning rubber smell near the front engine belt',
        'Engine turns over only after several key attempts',
      ],
      howWeFixTitle: 'Our mobile no-start repair process',
      howWeFixSteps: [
        {
          title: 'Pinpoint the fault',
          detail: 'We check battery charge, starter signal power, relays, fuses, and alternator output volts.',
        },
        {
          title: 'Check belts and wires',
          detail: 'We look for loose terminals, worn drive belts, or damaged cables before ordering parts.',
        },
        {
          title: 'Replace failed unit',
          detail: 'We unbolt the faulty starter or alternator and install the replacement with proper torque.',
        },
        {
          title: 'Load-test charging system',
          detail: 'We confirm steady voltage with headlights, wipers, and blower running at full speed.',
        },
      ],
      expectationsTitle: 'Helpful things to share when you text us',
      expectations: [
        'Year, make, model, and engine size if you know it',
        'What happens when you turn the key (click, crank, or silence)',
        'Whether your dashboard lights turn on bright or dim',
        'Your current Atlanta ZIP code or nearest landmark',
      ],
      serviceFaq: [
        {
          question: 'Can you replace an alternator right in a parking garage?',
          answer:
            'In most cases yes. Low-clearance decks are often tough for tow trucks anyway, so mobile repair is the easier choice.',
        },
        {
          question: 'Do you check relays before swapping a starter?',
          answer:
            'Always. A cheap relay or loose battery cable can mimic a dead starter, so we verify power flow first.',
        },
      ],
    },
    {
      slug: 'oil-change',
      name: 'Oil Change & Fluids',
      shortName: 'Oil Change',
      seoTitle: 'Oil Change in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Skip quick-lube lines in Atlanta. We bring full synthetic or blend oil changes and fluid checks straight to your driveway. Call or text Mini Boss.',
      iconType: 'webp',
      iconSrc: '/src/assets/images/icon_oil.webp',
      iconWidth: 333,
      iconHeight: 320,
      iconAlt: 'Cartoon red motor oil can pouring a bright yellow drop',
      cardSummary: 'Mobile oil changes, filter swaps, and key fluid top-offs at home or work.',
      relatedSlugs: ['check-engine-diagnostics', 'brake-repair', 'ac-heating-repair'],
      heroIntro:
        'Driving across Atlanta for a quick oil change still eats up your afternoon. We handle clean, drip-free oil and filter changes right in your driveway or office lot while you go about your day.',
      problemTitle: 'Clean engine oil matters in hot Atlanta traffic',
      problemParagraphs: [
        'Sitting in I-285 traffic with the A/C blasting pushes engine heat high. Old oil breaks down, thickens, and leaves sludge inside tight engine parts. Skipping oil changes turns simple upkeep into expensive engine wear.',
        'Quick-lube shops rush jobs, push unneeded add-ons, and over-tighten drain plugs. We take our time, match your owner manual oil weight, fit a fresh filter, and check every key fluid under the hood.',
        'We lay protective catch mats underneath your car and take every drop of used oil away with us. Your driveway stays clean and your maintenance stays on track.',
      ],
      symptomsTitle: 'When it is time for fresh oil and fluids',
      symptoms: [
        'Dashboard oil life reminder or change-oil light turns on',
        'Oil on the dipstick looks dark black, gritty, or low',
        'Engine sounds louder or ticks softly on cold starts',
        'You hit your mileage window or six months since last change',
        'Coolant, washer, or brake fluid looks low under the hood',
        'Planning a long Georgia highway trip and want peace of mind',
      ],
      howWeFixTitle: 'What our mobile oil change includes',
      howWeFixSteps: [
        {
          title: 'Set up drip protection',
          detail: 'We place catch pans and mats cleanly underneath your oil pan before lifting.',
        },
        {
          title: 'Drain old oil and swap filter',
          detail: 'We drain warm oil fully, install a fresh filter, and torque the drain plug safely.',
        },
        {
          title: 'Refill matched oil weight',
          detail: 'We fill with the exact oil grade your engine calls for and check dipstick level twice.',
        },
        {
          title: 'Reset light and inspect fluids',
          detail: 'We reset your oil reminder, check coolant and washer fluid, and haul old oil away.',
        },
      ],
      expectationsTitle: 'Clean, quick, and zero pushy upsells',
      expectations: [
        'Matched full synthetic, synthetic blend, or conventional oil options',
        'No sales pitch for overpriced wiper blades or cabin filters',
        'Quick visual look for obvious oil leaks, cracked belts, or low coolant',
        'Text reminder ready when you want your next visit booked',
      ],
      serviceFaq: [
        {
          question: 'Will you leave oil stains on my driveway?',
          answer:
            'No. We use heavy catch pans and spill mats on every job, then wipe the oil pan and drain plug clean before finishing.',
        },
        {
          question: 'Do you do oil changes while I am at work?',
          answer:
            'Yes. Park in a flat surface lot, text us your car spot, and we finish the job before your lunch break ends.',
        },
      ],
    },
    {
      slug: 'check-engine-diagnostics',
      name: 'Check Engine Diagnostics',
      shortName: 'Diagnostics',
      seoTitle: 'Diagnostics in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Check engine light on in Atlanta? We bring pro scan tools to read codes, inspect sensors, and explain the real fix. Call or text Mini Boss 24/7.',
      iconType: 'svg',
      svgKey: 'diagnostics',
      iconAlt: 'Cartoon diagnostic scanner and yellow check engine icon',
      cardSummary: 'Full OBD2 code scanning, live data checks, and honest fault finding.',
      relatedSlugs: ['starter-alternator-repair', 'battery-replacement', 'oil-change'],
      heroIntro:
        'A glowing check engine light can mean a loose gas cap or a failing sensor. Free parts-store code reads rarely tell the whole story. We bring pro scan tools to your spot to find the real root cause.',
      problemTitle: 'A code is a clue, not a guaranteed repair',
      problemParagraphs: [
        'Replacing parts just because a generic scanner printed a code wastes money fast. A lean fuel code might be a cracked rubber hose instead of an oxygen sensor. A misfire code could be a coil, plug, or weak injector.',
        'We read live sensor data, check fuel trims, inspect vacuum lines, and test wiring right in your Atlanta driveway. Then we translate the tech talk into plain words you can actually use.',
        'If your check engine light is flashing, stop driving and call us right away. Flashing lights often mean raw fuel is damaging your catalytic converter or causing a rough misfire.',
      ],
      symptomsTitle: 'When to book a mobile diagnostic scan',
      symptoms: [
        'Solid or flashing check engine light on your dashboard',
        'Rough shaking, stumbling, or weak pull when pressing gas',
        'Engine stalls at stoplights or struggles to stay idling',
        'Noticeable drop in gas mileage over the past few weeks',
        'Failed Georgia emissions test needing fault diagnosis',
        'Strange dashboard ABS, traction, or battery warning lights',
      ],
      howWeFixTitle: 'How we diagnose warning lights on site',
      howWeFixSteps: [
        {
          title: 'Scan all vehicle modules',
          detail: 'We pull stored and pending codes across engine, transmission, and brake computers.',
        },
        {
          title: 'Read live sensor data',
          detail: 'We watch misfire counts, temperatures, fuel trims, and voltages while the car runs.',
        },
        {
          title: 'Visual under-hood check',
          detail: 'We look for vacuum leaks, frayed wires, oil around plugs, and loose intake hoses.',
        },
        {
          title: 'Plain-English repair plan',
          detail: 'You get a straight answer on urgency, options, and a clear quote to fix it.',
        },
      ],
      expectationsTitle: 'What you get after the scan',
      expectations: [
        'Clear list of fault codes and what each one actually means',
        'Honest call on whether your car is safe to drive today',
        'No clearing codes just to hide the light without solving it',
        'Many common sensor, plug, and coil repairs done the same visit',
      ],
      serviceFaq: [
        {
          question: 'Can you help if my car failed Atlanta emissions?',
          answer:
            'Yes. We diagnose why the light or readiness monitor failed and fix the fault so you can retest cleanly.',
        },
        {
          question: 'Should I drive if my check engine light is flashing?',
          answer:
            'No. Pull over safely and shut the engine off. Call +1 (678) 608-0681 so we can check it before deeper engine damage happens.',
        },
      ],
    },
    {
      slug: 'ac-heating-repair',
      name: 'A/C & Heating Repair',
      shortName: 'A/C & Heat',
      seoTitle: 'A/C Repair in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Car blowing warm air in Atlanta heat? We check A/C leaks, blower motors, relays, and cooling parts on site. Call Mini Boss or text for a quote.',
      iconType: 'svg',
      svgKey: 'ac-heating',
      iconAlt: 'Cartoon car climate fan icon with cool snowflake and warm flame',
      cardSummary: 'Warm A/C checks, blower motor fixes, relay swaps, and heating help.',
      relatedSlugs: ['check-engine-diagnostics', 'oil-change', 'battery-replacement'],
      heroIntro:
        'Atlanta summers are miserable without cold A/C. And foggy winter mornings turn unsafe when your defroster quits. We troubleshoot weak airflow, warm vents, and heater issues right at your driveway or job site.',
      problemTitle: 'Find out why your vents blew warm',
      problemParagraphs: [
        'A quick can of store-bought refrigerant rarely solves an A/C problem for long. If your system has a leak, bad relay, stuck blend door, or weak cooling fan, topping it up wastes money and can over-pressurize the lines.',
        'We inspect cabin air airflow, compressor clutch engagement, radiator cooling fans, fuses, relays, and heater hose heat. That gives you an honest diagnosis without tearing apart your dash needlessly.',
        'Whether it is a bad blower resistor keeping your fan dead on low speeds or a failing relay stopping the compressor, we track down the fault and explain your repair options clearly.',
      ],
      symptomsTitle: 'Common car A/C and heating trouble signs',
      symptoms: [
        'Vents blow warm or lukewarm air when A/C is set to cold',
        'Airflow stays weak even with the fan cranked to high',
        'Fan works only on the highest speed setting',
        'Clicking or ticking sound behind the dashboard vents',
        'Musty or damp smell when turning on air conditioning',
        'Windshield will not defrost or heater blows cold air',
      ],
      howWeFixTitle: 'How we check your climate system',
      howWeFixSteps: [
        {
          title: 'Test vent temperatures',
          detail: 'We measure output temperature across cold and hot settings on every fan speed.',
        },
        {
          title: 'Inspect electrical controls',
          detail: 'We test A/C relays, fuses, pressure switches, blower motor power, and fan resistors.',
        },
        {
          title: 'Check fans and engine temp',
          detail: 'We verify radiator fans spin properly and heater hoses reach normal warmth.',
        },
        {
          title: 'Repair or plan next steps',
          detail: 'We swap failed motors, resistors, relays, or hoses on site and confirm strong airflow.',
        },
      ],
      expectationsTitle: 'Honest help built for Georgia weather',
      expectations: [
        'Clear explanation of electrical vs. refrigerant vs. mechanical faults',
        'No blind "recharge and hope" cans that hide real leaks',
        'Safe diagnosis of overheating risks tied to cooling fans',
        'Fast mobile swaps for blowers, resistors, relays, and thermostats',
      ],
      serviceFaq: [
        {
          question: 'Why does my A/C blow cold only while moving on the highway?',
          answer:
            'That often points to a weak radiator cooling fan, dirty condenser, or low refrigerant charge. We check fan operation first.',
        },
        {
          question: 'Can you fix a heater that only blows cold air?',
          answer:
            'Yes. We check coolant level, thermostat operation, and blend door response to find why heat is not reaching the cabin.',
        },
      ],
    },
    {
      slug: 'suspension-steering',
      name: 'Suspension & Steering',
      shortName: 'Suspension',
      seoTitle: 'Suspension in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Clunking over Atlanta potholes? We inspect and replace shocks, struts, sway bar links, and tie rods at your spot. Call or text Mini Boss today.',
      iconType: 'svg',
      svgKey: 'suspension',
      iconAlt: 'Cartoon coil spring strut shock absorber icon',
      cardSummary: 'Shocks, struts, sway bar links, ball joints, and steering inspections.',
      relatedSlugs: ['brake-repair', 'tire-roadside-help', 'check-engine-diagnostics'],
      heroIntro:
        'Atlanta potholes and rough steel road plates punish car suspension parts fast. Clunks, nose-dives, and shaky steering wear out your tires and cut control. We inspect and replace key wear parts right in your driveway.',
      problemTitle: 'Fix shaky rides before they eat your tires',
      problemParagraphs: [
        'Loose suspension joints do more than make annoying knocking sounds. They let wheels wobble slightly over every bump, chewing down tread unevenly and lengthening your stopping distance.',
        'Many drivers wait until steering feels scary before getting a look under the car. We lift your vehicle safely, shake down front and rear joints, check leaking struts, and show you any torn boots or loose links.',
        'We handle common bolt-on swaps like sway bar end links, outer tie rods, struts, and shock absorbers right on site, keeping your car planted and quiet.',
      ],
      symptomsTitle: 'Signs of worn suspension or steering parts',
      symptoms: [
        'Clunking or rattling sound over bumps and driveways',
        'Car bounces repeatedly after crossing speed bumps',
        'Front end dives sharply when braking to a stop',
        'Steering wheel feels loose, wanders, or vibrates at speed',
        'Uneven bald spots or feathered edges along tire tread',
        'Vehicle leans noticeably to one side while parked',
      ],
      howWeFixTitle: 'How we inspect and repair suspension on site',
      howWeFixSteps: [
        {
          title: 'Safe lift and shake check',
          detail: 'We support the car securely and inspect play in tie rods, ball joints, and bearings.',
        },
        {
          title: 'Visual shock and boot check',
          detail: 'We look for leaking shock fluid, cracked bushings, broken springs, and torn grease boots.',
        },
        {
          title: 'Replace worn bolt-on parts',
          detail: 'We swap loose links, shocks, struts, or tie rods and torque hardware at ride height.',
        },
        {
          title: 'Alignment guidance',
          detail: 'After steering work, we tell you honestly if an alignment shop visit is smart next.',
        },
      ],
      expectationsTitle: 'No mystery noises left unexplained',
      expectations: [
        'Clear walk-through of which side and exact part is worn out',
        'Safe jack stands and wheel chocks used on every single job',
        'Matched bolt-on replacements with zero shortcut rigging',
        'Upfront note whenever an alignment check is recommended afterward',
      ],
      serviceFaq: [
        {
          question: 'Can you swap leaking struts or sway bar links in my driveway?',
          answer:
            'Yes. Most quick-strut assemblies, rear shocks, and sway bar links can be replaced right in a flat driveway or lot.',
        },
        {
          question: 'Do I need an alignment after suspension work?',
          answer:
            'Sway bar links and rear shocks usually do not need one. After tie rods or front struts, getting an alignment protects your tires.',
        },
      ],
    },
    {
      slug: 'tire-roadside-help',
      name: 'Flat Tire & Roadside Help',
      shortName: 'Tire & Road',
      seoTitle: 'Roadside Help in Atlanta | Mini Boss Mobile Mechanic',
      metaDescription:
        'Flat tire or stuck roadside in Atlanta? Call Mini Boss 24/7 for spare swaps, tire plugs when safe, jump starts, and fast roadside car help.',
      iconType: 'svg',
      svgKey: 'tire-roadside',
      iconAlt: 'Cartoon car wheel and tire icon with yellow hazard flash',
      cardSummary: '24/7 flat tire help, spare installs, jump starts, and roadside checks.',
      relatedSlugs: ['battery-replacement', 'brake-repair', 'starter-alternator-repair'],
      heroIntro:
        'A flat tire on the shoulder or a dead car after midnight is stressful and dangerous. Call us 24/7 for fast mobile roadside help around Atlanta. We swap spares, jump dead batteries, and get you rolling safely.',
      problemTitle: 'Fast roadside help without waiting on a tow truck',
      problemParagraphs: [
        'Motor clubs often leave Atlanta drivers waiting two or three hours just to change one tire. Changing a wheel yourself near fast highway traffic is risky when lug nuts are stuck or the jack sinks into soft dirt.',
        'We show up lit, prepared, and quick with heavy floor jacks, impact wrenches, tire pressure gauges, and jump packs. We swap your spare safely, torque every lug nut properly, and check pressure on your spare so it holds.',
        'If a simple tread nail looks safe to plug, we inspect the tire carefully first. Sidewall damage or bent rims are never safe to patch, and we will tell you straight.',
      ],
      symptomsTitle: 'When to call us for 24/7 roadside help',
      symptoms: [
        'Flat or blown-out tire at home, work, or roadside',
        'Rusted or stuck lug nuts your trunk wrench cannot budge',
        'Low tire pressure warning with a visible nail or screw',
        'Dead battery needing a quick safe jump start',
        'Overheating steam or coolant leak leaving you pulled over',
        'Loose splash shield or hanging undercarriage panel scraping',
      ],
      howWeFixTitle: 'How our roadside dispatch responds',
      howWeFixSteps: [
        {
          title: 'Call or text your spot',
          detail: 'Share your cross street, mile marker, parking lot, and what happened to the car.',
        },
        {
          title: 'Confirm ETA upfront',
          detail: 'We tell you clearly when we can reach you and give a free quote before rolling out.',
        },
        {
          title: 'Quick safe roadside fix',
          detail: 'We fit your spare, jump-start, inspect safe tread plugs, or secure loose panels fast.',
        },
        {
          title: 'Check safety before departure',
          detail: 'We verify lug tightness, spare air pressure, and make sure you are set for the drive.',
        },
      ],
      expectationsTitle: 'Safety first on busy Atlanta streets',
      expectations: [
        'Turn on hazard lights and pull as far off the lane as safely possible',
        'Stay buckled inside or behind the guardrail while waiting on highway shoulders',
        'Do not drive on a shredded flat tire — it bends the rim fast',
        'Available day, night, weekends, and holidays by phone or SMS',
      ],
      serviceFaq: [
        {
          question: 'Do you help with flat tires late at night in Atlanta?',
          answer:
            'Yes. We operate 24/7. Call +1 (678) 608-0681 right away and stay in a safe well-lit spot if you can.',
        },
        {
          question: 'Can you patch a nail near the edge of the tire?',
          answer:
            'No reputable mechanic plugs a sidewall or shoulder puncture. We will fit your spare safely and advise getting a new tire.',
        },
      ],
    },
  ] as ServiceConfig[],

  // How It Works (3 steps)
  howItWorks: {
    title: 'HOW IT WORKS',
    subtitle: 'Skip the tow truck and crowded waiting room in three simple steps.',
    steps: [
      {
        number: '1',
        title: 'CHECK AREA',
        body: 'Enter your Atlanta ZIP or pick your neighborhood to see if we roll to your spot.',
      },
      {
        number: '2',
        title: 'CALL OR TEXT',
        body: 'Call 24/7 or send a free SMS quote with your car year, make, model, and issue.',
      },
      {
        number: '3',
        title: 'GET FIXED',
        body: 'We pull up with tools, confirm the plan, and fix your car right where it sits.',
      },
    ],
  },

  // Comparison Table (Shop vs Mini Boss)
  comparison: {
    title: 'SKIP THE TOW. SKIP THE WAIT.',
    subtitle: 'See how mobile repair stacks up against a typical auto shop in Atlanta.',
    leftColumn: 'Typical Repair Shop',
    rightColumn: 'Mini Boss Mobile',
    rows: [
      { label: 'Getting your car there', other: 'Pay for a tow truck', ours: 'We drive to you' },
      { label: 'Hours available', other: 'Mon–Fri 8am–5pm', ours: 'Open 24/7' },
      { label: 'Where you wait', other: 'Plastic lobby chairs', ours: 'Your home or job' },
      { label: 'Quote method', other: 'Drop off first, call later', ours: 'Free SMS quote upfront' },
      { label: 'Emergency help', other: 'Next week openings', ours: 'Same-day dispatch' },
    ],
  },

  // Guarantee / Warranty Banner (placeholder term so nothing is invented)
  warrantyBanner: {
    title: 'STRAIGHT TALK. SOLID WORK.',
    body: 'Clear quote before we pick up a wrench. Workmanship terms: [PLACEHOLDER: Warranty Term].',
    buttonLabel: 'Text for Free Quote',
  },

  // Customer Reviews ([PLACEHOLDER] sample entries — replace with verified reviews!)
  reviews: {
    ratingDisplay: '5.0',
    totalReviewsNote: 'Sample reviews — replace with verified Atlanta customer reviews in src/config/business.ts',
    initialVisible: 4,
    maxVisible: 10,
    filters: ['All', 'Brakes', 'Battery', 'Starter', 'Diagnostics', 'Tire & Road'],
    items: [
      {
        id: 'rev-1',
        author: 'Marcus D. [PLACEHOLDER]',
        area: 'Midtown',
        service: 'Battery',
        rating: 5,
        headline: 'Saved me before my morning shift',
        body: 'Car clicked dead in my apartment deck off Peachtree. He tested it first, swapped the battery right there, and I made it to work.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
      {
        id: 'rev-2',
        author: 'Tanya R. [PLACEHOLDER]',
        area: 'Decatur',
        service: 'Brakes',
        rating: 5,
        headline: 'Brake pads changed in my driveway',
        body: 'No tow truck and no waiting room. Texted my car details, got a clear reply fast, and front pads and rotors were done clean.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
      {
        id: 'rev-3',
        author: 'Devon K. [PLACEHOLDER]',
        area: 'Buckhead',
        service: 'Starter',
        rating: 5,
        headline: 'Found a bad starter right away',
        body: 'Two jump starts did not help. He checked voltage, confirmed the starter failed, and replaced it right in my office parking lot.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
      {
        id: 'rev-4',
        author: 'Ashley M. [PLACEHOLDER]',
        area: 'East Point',
        service: 'Tire & Road',
        rating: 5,
        headline: 'Late-night flat tire rescue',
        body: 'Caught a flat leaving work after midnight. Lug nuts were frozen tight. He pulled up fast, got the spare on safely, and checked air.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
      {
        id: 'rev-5',
        author: 'Carlos V. [PLACEHOLDER]',
        area: 'Sandy Springs',
        service: 'Diagnostics',
        rating: 5,
        headline: 'Explained the check engine light clearly',
        body: 'Parts store just handed me a slip. Mini Boss checked live data, spotted a cracked intake hose, and saved me from buying wrong parts.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
      {
        id: 'rev-6',
        author: 'Nadia B. [PLACEHOLDER]',
        area: 'Marietta',
        service: 'Oil Change',
        rating: 5,
        headline: 'Zero oil drips on our concrete',
        body: 'Used mats under everything, checked coolant and brake fluid too, and took the old oil away. So much easier than driving to a shop.',
        dateLabel: 'Sample',
        isPlaceholder: true,
      },
    ] as ReviewItem[],
  },

  // Homepage FAQ Accordion (real info on services, areas, hours & quoting)
  faq: [
    {
      question: 'What hours does Mini Boss Mobile Mechanic work?',
      answer:
        'We run 24/7 across Atlanta. Call +1 (678) 608-0681 day, night, weekends, or holidays. Text quotes are answered as soon as a mechanic is free between jobs.',
    },
    {
      question: 'Which areas around Atlanta do you cover?',
      answer:
        'We cover metro Atlanta including Midtown, Buckhead, Downtown, Decatur, Sandy Springs, Marietta, Smyrna, Brookhaven, Dunwoody, East Point, College Park, and Tucker. Enter your ZIP above to check.',
    },
    {
      question: 'How much do repairs cost and how do quotes work?',
      answer:
        'Every car and part varies, so we do not post flat price guesses online. Call or send a free SMS quote with your year, make, model, and issue. We give you a clear quote before starting work.',
    },
    {
      question: 'What happens when I submit the quote form?',
      answer:
        'Submitting builds a pre-filled text message straight to +1 (678) 608-0681 with your details so nothing gets missed. It also saves a copy in your browser history and opens the confirmation page.',
    },
    {
      question: 'Can you fix my car in an apartment garage or office lot?',
      answer:
        'Usually yes. We just need a flat spot with room to open your doors safely. Many low-clearance decks cannot fit tow trucks anyway, so mobile repair works well there.',
    },
  ],

  // About Page Original Copy (300+ words)
  aboutPage: {
    seoTitle: 'About Us | Mini Boss Mobile Mechanic',
    metaDescription:
      'Meet Mini Boss Mobile Mechanic in Atlanta. Learn how our 24/7 mobile repair van brings tools straight to your driveway, job, or roadside spot.',
    headline: 'ABOUT MINI BOSS MOBILE MECHANIC',
    intro:
      'We started Mini Boss Mobile Mechanic to make Atlanta car repair simple, honest, and tow-free. Car trouble never waits for a free Tuesday morning.',
    sections: [
      {
        title: 'Why we bring the garage to you',
        paragraphs: [
          'Traditional repair shops force you through three painful steps. First, you arrange a tow truck or risk driving a damaged car across Atlanta traffic. Second, you lose half a day arranging rides and waiting on callbacks. Third, you hope the final invoice matches what you expected.',
          'Our mobile service cuts out all the extra hassle. We load our van with jacks, diagnostic scanners, torque wrenches, charging testers, and common shop supplies. Then we drive straight to your driveway, office parking lot, apartment deck, or safe roadside spot.',
        ],
      },
      {
        title: 'Straight answers before any work starts',
        paragraphs: [
          'Nobody likes hearing a long list of confusing car words just to feel pressured into paying more. We inspect the real problem first, explain it in plain everyday English, and text or tell you a clear quote before pulling bolts.',
          'We cover eight core repair areas every day: brakes, dead batteries, starters and alternators, oil changes, check engine diagnostics, A/C and heating, suspension, and flat tire roadside help. If a heavy job truly needs a full shop lift, we tell you honestly instead of guessing.',
        ],
      },
      {
        title: 'Ready 24/7 across Metro Atlanta',
        paragraphs: [
          'Breakdowns happen before early shifts, during rush hour on I-285, and late at night leaving work. Keeping dispatch open 24/7 means you can always talk to a real mechanic when your car quits.',
          'We show up prepared with floor jacks, jack stands, safety lights, and protective mats so your driveway or apartment parking lot stays clean and safe while we work.',
          'Credentials & business details to confirm before live launch: [PLACEHOLDER: Years in Business], [PLACEHOLDER: ASE / License Badge], and [PLACEHOLDER: Warranty Term].',
        ],
      },
    ],
  },

  // Services Overview Page Copy (300+ words)
  servicesPage: {
    seoTitle: 'Our Services | Mini Boss Mobile Mechanic',
    metaDescription:
      'Explore all 8 mobile mechanic services in Atlanta from Mini Boss. Brakes, batteries, starters, oil changes, scans, A/C, suspension, and roadside help.',
    headline: 'MOBILE MECHANIC SERVICES IN ATLANTA',
    intro:
      'Eight core repairs handled right at your driveway, office lot, or roadside spot around Atlanta. No tow truck, no waiting room, and open 24/7.',
    overviewParagraphs: [
      'Every service below starts the same way. Call +1 (678) 608-0681 or tap any service to send a free SMS quote with your year, make, model, and what the car is doing. We confirm coverage for your Atlanta area and reply with clear next steps before driving out.',
      'We handle routine maintenance like oil changes right alongside urgent no-start fixes like dead batteries, failed starters, and roadside flat tires. Most jobs finish in one visit on flat ground so you get back to your normal day faster.',
      'Not sure which service fits your car problem? Do not guess and buy wrong parts. Pick the Not Sure option in our quote form or describe the noise, smell, or warning light by phone. We will help point you to the right check.',
      'We serve drivers at home, office parking lots, apartment garages, and safe roadside shoulders throughout metro Atlanta. Calling +1 (678) 608-0681 is always the fastest choice for urgent no-starts or flat tires. You can also send a free SMS quote anytime day or night.',
    ],
  },

  // Contact Page Copy (300+ words)
  contactPage: {
    seoTitle: 'Contact Us | Mini Boss Mobile Mechanic',
    metaDescription:
      'Need a mechanic in Atlanta right now? Call Mini Boss 24/7 at +1 (678) 608-0681 or send a free SMS quote for fast mobile car repair near you.',
    headline: 'CALL OR TEXT FOR 24/7 HELP',
    intro:
      'Car stuck right now? Calling +1 (678) 608-0681 is the fastest way to reach us. For non-urgent jobs, use the form below to send a free SMS quote.',
    guidanceTitle: 'What to have ready when you call or text',
    guidanceParagraphs: [
      'Sharing a few quick details helps us load the right tools and give you an accurate plan right away. Let us know your car year, make, and model. Tell us what happened — like a clicking sound, squealing brake, dashboard light, or flat tire.',
      'Send your current Atlanta ZIP code, street corner, or building name so we can confirm we cover that spot and share our arrival window. If your car sits inside an apartment deck or gated lot, mention any gate code or clearance note when you talk with us.',
      'We do not use email forms that sit unread for days. Every quote request on this website builds a direct text message to our dispatch phone (+1 678-608-0681) so you get a real reply straight from the mechanic. Note: we are open 24/7 including nights, weekends, and holidays.',
      'If you are pulled over along a busy highway like I-75, I-85, I-20, or I-285, safety comes first. Turn on your hazard lights, steer as far onto the shoulder as safely possible, and stay buckled inside or well behind the guardrail while you call us.',
      'Need to double-check whether your neighborhood falls inside our usual service loop? Scroll down to load our interactive Atlanta coverage map, or simply text your five-digit ZIP code. We reply straight away with whether we can roll to your spot and what to expect next.',
      'Prefer to browse repairs before reaching out? Visit our services page to read symptoms, steps, and helpful tips for brakes, batteries, starters, oil changes, engine scans, A/C, suspension, and flat tires.',
    ],
  },

  // Home SEO
  homeSeo: {
    title: 'Mobile Mechanic in Atlanta | Mini Boss Mobile Mechanic',
    description:
      'Car trouble in Atlanta? Call Mini Boss Mobile Mechanic 24/7 for brakes, batteries, starters, oil changes, and roadside repairs at your spot.',
  },

  // Thank-You & 404 SEO (noindex, excluded from sitemap)
  thankYouPage: {
    seoTitle: 'Quote Sent | Mini Boss Mobile Mechanic',
    metaDescription:
      'Your SMS quote request for Mini Boss Mobile Mechanic is ready to send. Open your text app now to message +1 (678) 608-0681 or call us 24/7.',
    headline: 'YOUR SMS QUOTE IS READY',
  },

  notFoundPage: {
    seoTitle: 'Page Not Found | Mini Boss Mobile Mechanic',
    metaDescription:
      'That page could not be found on Mini Boss Mobile Mechanic. Head back home, browse all Atlanta mobile repair services, or call us 24/7 now.',
    headline: 'WRONG TURN — PAGE NOT FOUND',
  },
} as const;

export type QuotePayload = {
  refId: string;
  name: string;
  phone: string;
  zipOrArea: string;
  serviceName: string;
  when: string;
  notes: string;
};

/** Build a pre-filled SMS URI directly to businessConfig.phoneRaw */
export function buildSmsHref(message: string): string {
  return `${businessConfig.smsBaseHref}?body=${encodeURIComponent(message)}`;
}

/** Build a structured quote SMS message from form inputs */
export function buildQuoteSmsMessage(payload: Omit<QuotePayload, 'refId'> & { refId?: string }): string {
  const lines = [
    `Hi ${businessConfig.shortWordmark}, I'd like a free quote:`,
    `Service: ${payload.serviceName}`,
    `When: ${payload.when}`,
  ];
  if (payload.zipOrArea.trim()) {
    lines.push(`Area/ZIP: ${payload.zipOrArea.trim()}`);
  }
  lines.push(`Name: ${payload.name}`, `Callback: ${payload.phone}`);
  if (payload.notes.trim()) {
    lines.push(`Details: ${payload.notes.trim()}`);
  }
  if (payload.refId) {
    lines.push(`Ref: ${payload.refId}`);
  }
  return lines.join('\n');
}

/** Build a simple one-tap SMS quote link for service cards / CTAs */
export function buildQuickServiceSmsHref(serviceName?: string): string {
  const msg = serviceName
    ? `Hi ${businessConfig.shortWordmark}, I need a free quote for ${serviceName} in ${businessConfig.city}. My car (year/make/model): `
    : `Hi ${businessConfig.shortWordmark}, I need a free mobile mechanic quote in ${businessConfig.city}. My car (year/make/model) and issue: `;
  return buildSmsHref(msg);
}

/** Look up an Atlanta ZIP code or neighborhood name against configured coverage */
export function checkAtlantaCoverage(input: string): {
  status: 'matched' | 'regional' | 'outside' | 'empty';
  zone?: AreaZone;
  cleaned: string;
  message: string;
} {
  const cleaned = input.trim();
  if (!cleaned) {
    return { status: 'empty', cleaned, message: 'Enter an Atlanta ZIP code or neighborhood.' };
  }

  const lower = cleaned.toLowerCase();
  const exact = businessConfig.areaZones.find(
    (z) => z.zip === cleaned || z.name.toLowerCase() === lower || z.name.toLowerCase().includes(lower)
  );
  if (exact) {
    return {
      status: 'matched',
      zone: exact,
      cleaned,
      message: `Yes! We cover ${exact.name} (${exact.zip}). Typical ETA: ${exact.eta}.`,
    };
  }

  const isFiveDigit = /^\d{5}$/.test(cleaned);
  if (isFiveDigit && businessConfig.coveredZipPrefixes.some((p) => cleaned.startsWith(p))) {
    return {
      status: 'regional',
      zone: businessConfig.areaZones[0],
      cleaned,
      message: `Looks like metro Atlanta (${cleaned}). Call ${businessConfig.phoneDisplay} to confirm exact ETA.`,
    };
  }

  if (isFiveDigit) {
    return {
      status: 'outside',
      cleaned,
      message: `${cleaned} may be outside our usual Atlanta loop. Call ${businessConfig.phoneDisplay} to check availability.`,
    };
  }

  return {
    status: 'outside',
    cleaned,
    message: `Enter a 5-digit Atlanta ZIP (like 30309) or pick a neighborhood chip below.`,
  };
}

/** Helper to get a service config by slug */
export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  return businessConfig.services.find((s) => s.slug === slug);
}

/** Helper to build canonical HTTPS URL */
export function getCanonicalUrl(path: string): string {
  const base = businessConfig.siteUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanPath === '/' ? `${base}/` : `${base}${cleanPath.replace(/\/+$/, '')}`;
}

/** Get all indexable paths for sitemap.xml generation */
export function getIndexablePaths(): string[] {
  const paths: string[] = [];
  if (businessConfig.pages.home) paths.push('/');
  if (businessConfig.pages.services) paths.push('/services');
  if (businessConfig.pages.serviceDetail) {
    for (const s of businessConfig.services) {
      paths.push(`/services/${s.slug}`);
    }
  }
  if (businessConfig.pages.about) paths.push('/about');
  if (businessConfig.pages.contact) paths.push('/contact');
  return paths;
}
