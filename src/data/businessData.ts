import {
  ACServiceItem,
  AMCPlan,
  SignageService,
  BusinessBundle,
  KolkataLocality,
  DiagnosticIssue,
  Testimonial,
  FAQItem,
  BookingFormData
} from '../types';

export const COMPANY_DETAILS = {
  name: 'CoolGlows',
  tagline: 'AC Comfort & Lighting Solutions',
  subheading: 'Professional AC Services, AMC, Installation, Repair, Signage & Lighting Solutions in Kolkata',
  phone: '+91 7863936813',
  phoneRaw: '+917863936813',
  phoneDisplay: '+91 7863936813',
  whatsapp: '+91 7863936813',
  whatsappRaw: '917863936813',
  email: 'support@coolglows.co.in',
  website: 'coolglows.co.in',
  location: 'Kolkata, West Bengal, India',
  serviceHours: 'Mon - Sun: 8:00 AM – 9:30 PM (Emergency breakdown support available)',
  city: 'Kolkata',
  establishedYear: '2020',
};

// WhatsApp Link Generator matching user specified template
export function buildWhatsAppUrl(data?: Partial<BookingFormData>): string {
  const service = data?.serviceRequired || 'AC / Lighting Service';
  const loc = data?.location || 'Kolkata';
  const units = data?.unitCount ? `${data.unitCount} Unit(s)` : 'Not specified';
  const date = data?.preferredDate || 'Earliest available';
  const extraMsg = data?.message ? `\nNote: ${data.message}` : '';

  const messageText = `Hello CoolGlows, I would like to enquire about your AC/Lighting services.

Service Required: ${service}
Location: ${loc}
Number of AC Units: ${units}
Preferred Date: ${date}${extraMsg}

Please share the details and estimated charges.`;

  return `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(messageText)}`;
}

export function buildQuickWhatsApp(customText?: string): string {
  const defaultText = `Hello CoolGlows, I need urgent AC / Lighting support in Kolkata. Please share service availability.`;
  return `https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(customText || defaultText)}`;
}

export const AC_SERVICES: ACServiceItem[] = [
  {
    id: 'ac-servicing',
    title: 'AC Servicing',
    shortDesc: 'Regular AC maintenance helps maintain cooling performance, improve efficiency and reduce unexpected breakdowns.',
    iconName: 'Fan',
    badge: 'Most Booked',
    typesSupported: ['Split AC', 'Window AC', 'Inverter AC', 'Cassette AC'],
    checklist: [
      'Split AC servicing & deep jet wash',
      'Window AC servicing & coil cleaning',
      'Inverter AC electronics & sensor check',
      'Indoor unit thorough deep cleaning',
      'Outdoor unit condenser coil cleaning',
      'Air filter disinfection & cleaning',
      'Drain pipe & tray cleaning to stop overflow',
      'Cooling performance & temperature delta check',
      'Basic electrical inspection & voltage check',
      'General system safety inspection'
    ],
    bestFor: 'Pre-summer tune-up, seasonal maintenance, low airflow',
    turnaroundTime: '45 - 60 mins per unit'
  },
  {
    id: 'ac-repair',
    title: 'AC Repair & Troubleshooting',
    shortDesc: 'Is your AC not cooling properly or making unusual sounds? Our expert technicians inspect the system and fix root causes fast.',
    iconName: 'Wrench',
    badge: 'Quick Diagnostic',
    typesSupported: ['All Major Brands', 'Split ACs', 'Window ACs', 'Multi-Split Systems'],
    checklist: [
      'AC not cooling or low cooling diagnosis',
      'AC not starting or power tripping resolution',
      'Water leakage from indoor/outdoor unit',
      'Unusual noise, rattling, or vibration fixing',
      'Bad smell and fungal odor elimination',
      'Drainage blockages & tray overflow repair',
      'Fan-related issues (blower motor, condenser fan)',
      'PCB circuit repair & electrical troubleshooting',
      'Capacitor, sensor, & thermostat replacement',
      'General multi-point AC troubleshooting'
    ],
    bestFor: 'Sudden breakdowns, water dripping, loud compressor, non-starting AC',
    turnaroundTime: 'Same-day technician visit'
  },
  {
    id: 'ac-installation',
    title: 'AC Installation & Uninstallation',
    shortDesc: 'Planning to install a new AC or shift existing units? Professional precision mounting, piping, and testing for homes & businesses.',
    iconName: 'Settings',
    badge: 'Precision Setup',
    typesSupported: ['New AC Setup', 'Relocation / Shifting', 'Commercial Multi-Unit'],
    checklist: [
      'Indoor unit alignment & sturdy bracket installation',
      'Outdoor unit heavy-duty mounting & anti-vibration setup',
      'High-grade insulated copper pipe installation',
      'Drain pipe slope & outflow route installation',
      'Interconnecting electrical cable installation',
      'Core drilling & neat wall hole sealing',
      'Basic electrical connection assistance & MCB check',
      'Vacuuming, testing, and full commissioning'
    ],
    bestFor: 'New AC purchase, home shifting, office renovation',
    turnaroundTime: '2 - 3 hours per unit'
  },
  {
    id: 'ac-gas-charging',
    title: 'AC Gas Charging & Leak Inspection',
    shortDesc: 'If your AC is not cooling properly, refrigerant-related issues may be one cause. Safe pressure testing and eco-friendly gas replenishment.',
    iconName: 'Gauge',
    badge: 'Certified Handling',
    typesSupported: ['R32 Gas', 'R410A Gas', 'R22 Refrigerant', 'Inverter ACs'],
    checklist: [
      'Comprehensive cooling temperature inspection',
      'Refrigerant operating pressure check (Suction/Discharge)',
      'Nitrogen pressure leak inspection & soap bubble test',
      'Copper joint brazing & pin-hole repair',
      'Deep system vacuuming before charging',
      'Refrigerant charging as per manufacturer gram weight',
      'System performance & current draw load testing',
      'Safe, compliant refrigerant handling'
    ],
    bestFor: 'Warm air blowing, ice forming on copper tubes, sudden cooling drop',
    turnaroundTime: '60 - 90 mins'
  }
];

export const AMC_PLANS: AMCPlan[] = [
  {
    id: 'home',
    name: 'Home AMC',
    subtitle: 'Worry-free cooling for residences, apartments, and private houses in Kolkata.',
    idealFor: ['Apartments & Flats', 'Independent Houses & Villas', 'Individual AC Users (1-4 Units)'],
    features: [
      'Scheduled preventive servicing (2 or 3 wet deep jet cleans per year)',
      'Thorough indoor & outdoor unit basic cleaning',
      'Cooling performance & temperature delta inspection',
      'Drain line inspection & leak prevention',
      'Basic electrical connections & capacitor health checks',
      'Priority emergency service support in Kolkata',
      'Discount on spare parts & gas replenishment'
    ],
    startingPriceEstimate: '₹2,000 / unit / yr',
    frequency: '2 to 3 Periodic Servicing Visits',
    recommendedForUnits: '1 to 4 Units'
  },
  {
    id: 'office',
    name: 'Office AMC',
    subtitle: 'Continuous productivity and climate control for corporate workspaces, clinics, and shops.',
    idealFor: ['Offices & Workspaces', 'Retail Shops & Showrooms', 'Clinics & Diagnostic Centres', 'Small & Medium Businesses'],
    features: [
      'Scheduled AC maintenance during non-business or convenient hours',
      'Multi-unit systematic servicing (indoor + outdoor)',
      'Detailed performance check & airflow optimization',
      'Filter deep sanitization to maintain indoor air quality',
      'Dedicated maintenance log & tracking report',
      'Priority express breakdown support within 4 hours',
      'Dedicated technician manager assigned'
    ],
    startingPriceEstimate: '₹2,000 / unit / yr (Volume Tiers)',
    frequency: '3 to 4 Quarterly Visits',
    recommendedForUnits: '5 to 25 Units',
    popular: true
  },
  {
    id: 'commercial',
    name: 'Commercial AMC',
    subtitle: 'Heavy-duty maintenance for high-traffic facilities, hospitality, and large retail chains.',
    idealFor: ['Restaurants & Cafes', 'Hotels & Guest Houses', 'Large Showrooms & Malls', 'Commercial Buildings & Facilities'],
    features: [
      'Comprehensive preventive maintenance schedule',
      'Multi-unit high-capacity condenser cleaning',
      'Scheduled monthly/bi-monthly physical inspections',
      '24/7 priority emergency breakdown escalation',
      'Quarterly maintenance compliance & energy efficiency reporting',
      'Standby technician support during peak seasons',
      'Dedicated account supervisor'
    ],
    startingPriceEstimate: '₹2,000 / unit / yr (Commercial SLA)',
    frequency: 'Monthly / Bi-Monthly Checks',
    recommendedForUnits: '25+ Units'
  }
];

export const SIGNAGE_SERVICES: SignageService[] = [
  {
    id: 'led-signboards',
    title: 'LED Signboards',
    category: 'signage',
    shortDesc: 'Custom illuminated 3D acrylic LED signboards that elevate your brand visibility day and night across Kolkata streets.',
    applications: ['Retail shops', 'Restaurants & Cafes', 'Corporate Offices', 'Showrooms', 'Clinics & Hospitals', 'Commercial properties'],
    workflow: ['Design & 3D Mockup', 'High-Grade Acrylic Fabrication', 'Professional Electrical & LED Installation', 'Maintenance & Warranty Support'],
    highlight: 'Ultra-bright IP67 waterproof LEDs with high-grade acrylic lettering'
  },
  {
    id: 'flex-banner',
    title: 'Flex & Banner Solutions',
    category: 'banner',
    shortDesc: 'High-definition vibrant flex printing, frame banners, and hoardings for openings, promotions, and branding campaigns.',
    applications: ['Business promotions', 'Shop openings & launches', 'Events & exhibitions', 'Durga Puja / Festive campaigns', 'Advertising hoardings', 'Temporary promotional displays'],
    workflow: ['Artwork proofing', 'High-DPI UV / Star flex printing', 'MS Iron frame fabrication', 'On-site sturdy installation'],
    highlight: 'Weatherproof heavy-duty vinyl with crisp color reproduction'
  },
  {
    id: 'glow-signboards',
    title: 'Glow Signboards',
    category: 'glow',
    shortDesc: 'Make your business instantly recognizable during the evening and night with high-visibility illuminated box glow signs.',
    applications: ['High-street shops', 'Restaurants & eateries', 'Jewellery & fashion showrooms', 'Beauty salons & spas', 'Pharmacies & clinics', 'Commercial facades'],
    workflow: ['Size measurement & site survey', 'Backlit flex / polycarbonate sheet assembly', 'Internal high-output LED tube fitting', 'Safe mounting with weather protection'],
    highlight: 'Even illumination without dark spots and energy-efficient lighting'
  },
  {
    id: 'commercial-lighting',
    title: 'Commercial & Decorative Lighting',
    category: 'lighting',
    shortDesc: 'Architectural, track, strip, and festive decorative lighting installations to transform interior ambiance and exterior facades.',
    applications: ['Shops & retail interiors', 'Restaurant mood lighting', 'Office accent lighting', 'Jewelry & showroom focus lights', 'Festivals & corporate events', 'Building facade illumination'],
    workflow: ['Lighting layout consultation', 'Fixture selection & load calculation', 'Neat concealed wiring & driver setup', 'Commissioning & ongoing maintenance'],
    highlight: 'Custom color temperature (Warm White, Cool Day, RGB) & smart controls'
  }
];

export const BUSINESS_BUNDLES: BusinessBundle[] = [
  {
    id: 'shops',
    targetBusiness: 'For Shops & Boutiques',
    iconName: 'Store',
    headline: 'Attract Customers & Keep Them Comfortable',
    includes: [
      'AC Servicing & Seasonal Tune-up',
      'Annual Maintenance Contract (AMC)',
      'Frontage LED / Glow Signboard',
      'Showcase & Counter Spotlight Fitting'
    ],
    benefits: [
      'Single point of contact for store cooling & visual appeal',
      'Lower combined maintenance overheads',
      'Rapid emergency breakdown visits'
    ],
    idealSize: 'Single or Multi-outlet retail'
  },
  {
    id: 'restaurants',
    targetBusiness: 'For Restaurants & Cafes',
    iconName: 'Utensils',
    headline: 'Optimal Dine-in Ambience & Kitchen Ventilation',
    includes: [
      'Dining area AC Maintenance & Deep Coil Jet Wash',
      'Kitchen ventilation & exhaust electrical check',
      'Warm/Neon Glow Signage & Facade Lighting',
      'Emergency Same-Day Breakdown Support'
    ],
    benefits: [
      'Zero customer complaints about heat or bad odor',
      'Eye-catching night signage that drives footfall',
      'Weekend priority technician dispatch'
    ],
    idealSize: 'Cafes, fine dining, cloud kitchens, bakeries'
  },
  {
    id: 'offices',
    targetBusiness: 'For Offices & Co-working',
    iconName: 'Building2',
    headline: 'Uninterrupted Workplace Productivity',
    includes: [
      'Multiple Split/Cassette AC AMC Plans',
      'Quarterly preventive coil & air filter sanitization',
      'Reception Acrylic 3D LED Brand Signboard',
      'Conference & Workstation Energy-Efficient LED Lighting'
    ],
    benefits: [
      'Clean indoor air quality for employee health',
      'Zero downtime during peak Kolkata summer heat',
      'Detailed corporate GST billing & service logs'
    ],
    idealSize: '10 to 200+ workstation offices'
  },
  {
    id: 'showrooms',
    targetBusiness: 'For Showrooms & Showspaces',
    iconName: 'Sparkles',
    headline: 'High-Impact Brand Display & Chill Environment',
    includes: [
      'High-tonnage AC system maintenance',
      'Large-format Frontage 3D LED Glow Signboards',
      'High-CRI Commercial Spot & Track Lighting',
      'Scheduled preventive inspections'
    ],
    benefits: [
      'True-color product presentation under high-grade lighting',
      'Comfortable browsing duration for premium shoppers',
      'Regular exterior signboard wash & LED audit'
    ],
    idealSize: 'Automobile, apparel, electronics, furniture showrooms'
  }
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'reliable',
    title: 'Reliable Service',
    description: 'We focus on dependable service, punctual technician visits, and transparent communication from booking to completion.',
    icon: 'ShieldCheck'
  },
  {
    id: 'experienced',
    title: 'Experienced Technicians',
    description: 'Our skilled service team handles complex AC troubleshooting, multi-brand servicing, electrical work, and precision signage installation.',
    icon: 'Users'
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Pricing',
    description: 'No hidden surprise costs. We inspect first and provide clear, upfront estimates before any major service or repair begins.',
    icon: 'BadgePercent'
  },
  {
    id: 'residential-commercial',
    title: 'Residential & Commercial',
    description: 'From 1-bedroom home apartments to multi-floor corporate offices and retail outlets, we serve projects of every scale.',
    icon: 'Building'
  },
  {
    id: 'complete-solutions',
    title: 'Complete Integrated Solutions',
    description: 'AC servicing, annual AMC, LED signboards, flex banners, and commercial lighting — all seamlessly handled under one trusted brand.',
    icon: 'Layers'
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Support',
    description: 'Convenient scheduling, flexible weekend visits, direct WhatsApp updates, and rapid response for cooling emergencies.',
    icon: 'Headphones'
  },
  {
    id: 'kolkata-local',
    title: 'Local Kolkata Service',
    description: 'Deep local roots across Kolkata, Salt Lake, New Town, and surrounding districts with fast local technician dispatch.',
    icon: 'MapPin'
  }
];

export const WHO_WE_SERVE_LIST = [
  {
    category: 'Residential',
    icon: 'Home',
    headline: 'Homes & Apartments',
    examples: ['Independent Houses & Villas', 'Apartments & High-rise Flats', 'Housing Societies', 'Individual AC Owners'],
    desc: 'Keep your bedrooms and living rooms cool with timely jet-wash servicing, leak repairs, and convenient home AMC contracts.'
  },
  {
    category: 'Retail',
    icon: 'ShoppingBag',
    headline: 'Shops & Supermarkets',
    examples: ['Supermarkets & Groceries', 'Fashion Boutiques', 'Electronics Outlets', 'Beauty Salons & Spas'],
    desc: 'Enhance your storefront with vibrant LED signboards while ensuring chilled comfort for shoppers browsing inside.'
  },
  {
    category: 'Hospitality',
    icon: 'UtensilsCrossed',
    headline: 'Restaurants & Hotels',
    examples: ['Casual Dining & Cafes', 'Fine-dining Restaurants', 'Hotels & Guest Houses', 'Banquet Halls'],
    desc: 'Maintain impeccable guest comfort with high-reliability AC maintenance, decorative mood lighting, and glowing outdoor signage.'
  },
  {
    category: 'Corporate',
    icon: 'Briefcase',
    headline: 'Offices & Tech Parks',
    examples: ['Corporate Workspaces', 'Co-working Centers', 'Diagnostic Clinics', 'Commercial Office Buildings'],
    desc: 'Structured AMC plans, indoor air quality maintenance, and professional reception 3D LED logo branding.'
  },
  {
    category: 'Institutions',
    icon: 'GraduationCap',
    headline: 'Educational & Public Centers',
    examples: ['Schools & Colleges', 'Coaching & Training Centers', 'Small Institutions', 'Libraries'],
    desc: 'Cost-effective annual maintenance contracts with periodic multi-classroom AC health checkups and safety inspections.'
  },
  {
    category: 'Commercial',
    icon: 'Warehouse',
    headline: 'Showrooms & Facilities',
    examples: ['Car & Bike Showrooms', 'Warehouses & Logistics Hubs', 'Wholesale Markets', 'Business Establishments'],
    desc: 'Industrial-grade lighting, large-scale outdoor signage, and commercial AC servicing with dedicated technician teams.'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Contact Us',
    desc: 'Call or WhatsApp +91 7863936813 or submit our quick online booking form.',
    icon: 'PhoneCall'
  },
  {
    step: 2,
    title: 'Tell Us Your Requirement',
    desc: 'Let us know if you need AC service, repair, installation, AMC, signage, or lighting.',
    icon: 'MessageSquare'
  },
  {
    step: 3,
    title: 'Schedule a Visit',
    desc: 'We arrange a convenient technician visit slot based on your preferred time and Kolkata location.',
    icon: 'Calendar'
  },
  {
    step: 4,
    title: 'Inspection',
    desc: 'Our technician inspects the AC or lighting setup on-site to pinpoint exact needs.',
    icon: 'Search'
  },
  {
    step: 5,
    title: 'Clear Quote',
    desc: 'For additional or major work, we provide a transparent, itemized estimate before proceeding.',
    icon: 'FileText'
  },
  {
    step: 6,
    title: 'Professional Service',
    desc: 'Our technician completes the agreed service with genuine parts, deep cleaning, and testing.',
    icon: 'CheckCircle2'
  },
  {
    step: 7,
    title: 'Ongoing Support & AMC',
    desc: 'Enjoy cool comfort and prompt future assistance. Scheduled visits arranged for AMC members.',
    icon: 'Sparkle'
  }
];

export const KOLKATA_LOCALITIES: KolkataLocality[] = [
  { name: 'Salt Lake (Sector I, II, III, V)', zone: 'East', responseTime: 'Within 60 mins', popular: true },
  { name: 'New Town / Rajarhat', zone: 'East', responseTime: 'Within 60 mins', popular: true },
  { name: 'Park Street / Camac Street', zone: 'Central', responseTime: 'Within 45 mins', popular: true },
  { name: 'Ballygunge / Gariahat', zone: 'South', responseTime: 'Within 45 mins', popular: true },
  { name: 'Behala / Taratala', zone: 'South', responseTime: 'Within 60 mins', popular: true },
  { name: 'Dum Dum / Nagerbazar', zone: 'North', responseTime: 'Within 60 mins', popular: true },
  { name: 'Garia / Jadavpur / Tollygunge', zone: 'South', responseTime: 'Within 45 mins', popular: true },
  { name: 'Shyambazar / Hatibagan', zone: 'North', responseTime: 'Within 60 mins', popular: true },
  { name: 'Howrah / Shibpur / Salkia', zone: 'Suburbs', responseTime: 'Within 90 mins', popular: true },
  { name: 'Alipore / New Alipore', zone: 'South', responseTime: 'Within 45 mins', popular: false },
  { name: 'Bhowanipore / Kalighat', zone: 'South', responseTime: 'Within 45 mins', popular: false },
  { name: 'Kasba / Ruby / Anandapur', zone: 'East', responseTime: 'Within 45 mins', popular: false },
  { name: 'Kankurgachi / Phoolbagan', zone: 'East', responseTime: 'Within 45 mins', popular: false },
  { name: 'Lake Town / VIP Road / Baguiati', zone: 'North', responseTime: 'Within 60 mins', popular: false },
  { name: 'Barasat / Madhyamgram', zone: 'Suburbs', responseTime: 'Within 90 mins', popular: false },
  { name: 'Kestopur / Chinar Park', zone: 'East', responseTime: 'Within 60 mins', popular: false }
];

export const DIAGNOSTIC_ISSUES: DiagnosticIssue[] = [
  {
    id: 'diag-1',
    symptom: 'AC is blowing warm or room is not cooling',
    category: 'ac',
    possibleCause: 'Clogged filters, dirty outdoor condenser coils, low refrigerant gas, or faulty compressor capacitor.',
    urgency: 'High',
    actionRecommended: 'Requires deep coil jet-wash and refrigerant pressure check.'
  },
  {
    id: 'diag-2',
    symptom: 'Water leaking or dripping from indoor unit',
    category: 'ac',
    possibleCause: 'Choked condensate drain pipe, tilted indoor bracket, cracked drain tray, or coil icing.',
    urgency: 'Immediate',
    actionRecommended: 'Clean drain line immediately to avoid wall damage and electrical shorts.'
  },
  {
    id: 'diag-3',
    symptom: 'Unusual loud rattling or vibrating noise',
    category: 'ac',
    possibleCause: 'Worn blower motor bearings, loose outdoor fan blade, loose casing screws, or compressor mounting issues.',
    urgency: 'Moderate',
    actionRecommended: 'Technician physical inspection before motor burn out.'
  },
  {
    id: 'diag-4',
    symptom: 'Foul musty smell when AC starts',
    category: 'ac',
    possibleCause: 'Mold and bacterial build-up on cooling evaporator coils and wet drain pan.',
    urgency: 'Moderate',
    actionRecommended: 'Chemical deep foam cleaning & antibacterial coil wash.'
  },
  {
    id: 'diag-5',
    symptom: 'LED Signboard flickering or partly dim',
    category: 'lighting',
    possibleCause: 'Faulty 12V/24V power supply driver, loose DC wiring joints, or individual LED module degradation.',
    urgency: 'Moderate',
    actionRecommended: 'SMPS power supply replacement and weather-seal re-check.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Debashis Mukherjee',
    role: 'Homeowner',
    location: 'Ballygunge, Kolkata',
    rating: 5,
    serviceUsed: 'Split AC Deep Servicing & Jet Wash',
    feedback: 'Booked servicing for 3 Daikin split ACs before summer. Technicians arrived on time, used full protective sheets, and jet-washed the outdoor units thoroughly. Cooling improved instantly!',
    date: '2 weeks ago'
  },
  {
    id: 'test-2',
    name: 'Priyanka Sen',
    role: 'Cafe Owner',
    location: 'Park Street, Kolkata',
    rating: 5,
    serviceUsed: 'Restaurant Business Bundle (AC AMC + Glow Signboard)',
    feedback: 'CoolGlows fabricated our new neon-style 3D acrylic LED board and also manages our 4 cassette ACs under AMC. Having one reliable partner for both cooling and lighting saved us huge time.',
    date: '1 month ago'
  },
  {
    id: 'test-3',
    name: 'Anirban Das',
    role: 'Operations Head',
    location: 'Sector V, Salt Lake',
    rating: 5,
    serviceUsed: 'Corporate Office AC AMC',
    feedback: 'Managing 18 AC units in our IT office used to be a hassle. CoolGlows provides proactive quarterly visits, clear maintenance logs, and emergency visits within 2 hours. Highly recommended.',
    date: '3 weeks ago'
  },
  {
    id: 'test-4',
    name: 'Rahul Roy',
    role: 'Retail Store Manager',
    location: 'New Town, Kolkata',
    rating: 5,
    serviceUsed: 'LED Signboard & Commercial Track Lights',
    feedback: 'The 3D LED glow signage made our store frontage stand out completely on the main road. The lighting team also installed bright warm spotlights for our display racks. Great quality work!',
    date: 'Recent'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'ac',
    question: 'How often should I service my AC in Kolkata?',
    answer: 'Given Kolkata’s humid climate, high dust, and long summer seasons, it is recommended to get your AC thoroughly serviced at least twice a year — once before summer (March/April) and once after the monsoon (October/November). Regular servicing keeps power consumption low and prevents sudden compressor failure.'
  },
  {
    id: 'faq-2',
    category: 'amc',
    question: 'What is included in a CoolGlows AC AMC?',
    answer: 'Our Annual Maintenance Contract includes 2 to 4 scheduled deep servicing visits per year (jet wash for indoor and outdoor units, air filter cleaning, drain line clearing), regular performance and gas pressure inspections, basic electrical checks, and priority response during sudden breakdowns at discounted spare parts rates.'
  },
  {
    id: 'faq-3',
    category: 'ac',
    question: 'Do you provide on-site AC gas charging?',
    answer: 'Yes. Our certified technicians carry manifold pressure gauges and genuine refrigerants (R32, R410A, R22). We first conduct a nitrogen leak inspection to detect and repair any copper pipe pinholes, vacuum the lines, and charge the exact manufacturer-specified weight for optimal cooling.'
  },
  {
    id: 'faq-4',
    category: 'signage',
    question: 'How long does it take to make and install an LED Signboard?',
    answer: 'Typical turnaround time is 3 to 6 working days from design approval. This includes site measurement, 3D graphic mockup, high-precision laser/CNC acrylic cutting, waterproof LED module installation, transformer wiring, and on-site mounting across Kolkata.'
  },
  {
    id: 'faq-5',
    category: 'booking',
    question: 'How quickly can a technician visit my location in Kolkata?',
    answer: 'For standard bookings, we schedule same-day or next-day slots at your convenience. For emergency breakdowns in central Kolkata, Salt Lake, New Town, and South Kolkata, we aim for technician dispatch within 60 to 90 minutes subject to slot availability.'
  },
  {
    id: 'faq-6',
    category: 'signage',
    question: 'Do you provide lighting services for festive events and shop openings?',
    answer: 'Yes! We handle decorative and commercial lighting, facade floodlights, warm spotlights, serial LED strip decor, and quick-turnaround promotional flex banners for shop launches, Durga Puja events, and festive campaigns.'
  }
];
