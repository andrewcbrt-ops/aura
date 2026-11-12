export interface TinyHomeModel {
  id: string;
  name: string;
  tagline: string;
  basePrice: number;
  monthlyEstimate: number;
  dimensions: {
    length: string;
    width: string;
    height: string;
    interiorSqFt: number;
    ceilingHeight: string;
  };
  weightLbs: number;
  leadTimeWeeks: number;
  image: string;
  description: string;
  highlights: string[];
  specs: {
    insulation: string;
    solarCapacity: string;
    hvac: string;
    waterCapacity: string;
    glazing: string;
    chassis: string;
  };
  suitableFor: string;
}

export interface ConfiguratorOption {
  id: string;
  name: string;
  category: 'finish' | 'glazing' | 'power' | 'luxury';
  price: number;
  description: string;
  badge?: string;
}

export interface Hotspot {
  id: string;
  title: string;
  subtitle: string;
  dimensions: string;
  description: string;
  xPercent: number; // For floor plan placement
  yPercent: number;
  features: string[];
  imageUrl: string;
}

export const TINY_HOME_MODELS: TinyHomeModel[] = [
  {
    id: 'scandinavian-zen',
    name: 'The Nordic Sanctuary 60',
    tagline: 'Minimalist biophilic timber living with expansive natural daylight',
    basePrice: 178000,
    monthlyEstimate: 1140,
    dimensions: {
      length: '60 ft (18.3m)',
      width: '10 ft (3.05m)',
      height: '13.5 ft (4.1m)',
      interiorSqFt: 540,
      ceilingHeight: '10.5 ft cathedral',
    },
    weightLbs: 26500,
    leadTimeWeeks: 12,
    image: '/images/model_scandinavian.jpg',
    description:
      'Engineered with sustainably harvested Siberian larch vertical slats, whitewashed European oak interiors, and an unbroken 40-foot sightline from the private master retreat through to the living pavilion.',
    highlights: [
      '540 sq ft single-level zero-threshold layout',
      'Nordic spruce triple-glazed argon window package',
      'Custom white oak cabinetry with integrated soft-close Blum hardware',
      'LEED Platinum ready thermal envelope (R-38 roof, R-24 walls)',
    ],
    specs: {
      insulation: 'R-38 Closed-cell foam + natural Havelock sheep wool',
      solarCapacity: '6.4 kW bifacial rooftop array (Optional up to 12 kW)',
      hvac: 'Mitsubishi Multi-Zone Hyper-Heating Inverter Mini-Split',
      waterCapacity: '120 Gal freshwater tank with integrated filtration',
      glazing: 'Triple-pane Low-E coated architectural aluminum frame',
      chassis: 'Custom triple-axle DOT heavy-duty 30,000 lb rating',
    },
    suitableFor: 'Serene lakeside living, high-end guest villa, private woodland estate',
  },
  {
    id: 'obsidian-monolith',
    name: 'The Obsidian Monolith 60',
    tagline: 'Charred Shou Sugi Ban luxury with cantilevered outdoor deck & Japanese spa',
    basePrice: 218000,
    monthlyEstimate: 1395,
    dimensions: {
      length: '60 ft (18.3m)',
      width: '10 ft (3.05m)',
      height: '13.5 ft (4.1m)',
      interiorSqFt: 540,
      ceilingHeight: '10.5 ft flat architectural',
    },
    weightLbs: 28400,
    leadTimeWeeks: 14,
    image: '/images/model_charred.jpg',
    description:
      'A striking monolithic silhouette clad in authentic Yakisugi (charred cypress timber) that resists fire, rot, and insects naturally. Features an 18-foot bifold wall opening onto an optional cedar hot tub terrace.',
    highlights: [
      'Authentic fire-treated Shou Sugi Ban exterior',
      '18-foot flush-sill bifold glass wall connecting indoor & outdoor',
      'Spa bathroom with cedar soaking tub & rain shower',
      'Matte black architectural hardware & integrated LED lighting',
    ],
    specs: {
      insulation: 'R-42 Vacuum insulated panels + Rockwool comfortboard',
      solarCapacity: '8.4 kW solar canopy with 20 kWh Enphase storage',
      hvac: 'Concealed ducted heat pump with smart ERV fresh air exchanger',
      waterCapacity: '150 Gal onboard supply + greywater diverter',
      glazing: 'Acoustic laminated triple-pane security glass',
      chassis: 'Electro-coated quad-axle structural steel frame',
    },
    suitableFor: 'Coastal retreats, luxury boutique short-term rental, executive sanctuary',
  },
  {
    id: 'alpine-expedition',
    name: 'The Alpine Expedition 60',
    tagline: 'Self-sufficient off-grid powerhouse engineered for extreme climates',
    basePrice: 245000,
    monthlyEstimate: 1568,
    dimensions: {
      length: '60 ft (18.3m)',
      width: '10 ft (3.05m)',
      height: '13.5 ft (4.1m)',
      interiorSqFt: 540,
      ceilingHeight: '10.2 ft reinforced',
    },
    weightLbs: 29800,
    leadTimeWeeks: 16,
    image: '/images/model_offgrid.jpg',
    description:
      'The pinnacle of autonomous living. Equipped with an integrated solar canopy, commercial-grade rainwater collection, atmospheric water generator, and an all-season vertical food micro-greenhouse.',
    highlights: [
      '100% off-grid autonomy for up to 6 months off-grid',
      'Integrated greenhouse glass vestibule for fresh greens & herbs',
      'Dual-zone radiant heated microcement slab floors',
      'Heavy-gauge galvanized steel exoskeleton with snow-shedding roof',
    ],
    specs: {
      insulation: 'Sub-zero extreme alpine R-50 continuous envelope',
      solarCapacity: '12 kW bifacial roof system + 30 kWh LFP battery bank',
      hvac: 'Dual redundant hydronic heating + wood-burning sealed stove',
      waterCapacity: '250 Gal heated tanks with UV + 0.1 micron filtration',
      glazing: 'Armored thermal break quadruple-glazed alpine glass',
      chassis: 'Reinforced off-road rated trailer chassis with hydraulic leveling',
    },
    suitableFor: 'Mountain properties, wilderness acreage, high-altitude estates, off-grid homesteader',
  },
];

export const CONFIGURATOR_OPTIONS: ConfiguratorOption[] = [
  // Exterior finishes
  {
    id: 'finish-shou-sugi',
    name: 'Charred Shou Sugi Ban Cypress',
    category: 'finish',
    price: 0,
    description: 'Traditional Japanese fire-charred timber, deep carbon black, zero maintenance.',
    badge: 'Standard',
  },
  {
    id: 'finish-blonde-cedar',
    name: 'Vertical Blonde Siberian Larch',
    category: 'finish',
    price: 4500,
    description: 'Light architectural timber with warm organic tone and organic oil finish.',
  },
  {
    id: 'finish-corten-steel',
    name: 'Architectural Corten & Black Zinc',
    category: 'finish',
    price: 7200,
    description: 'Weathering structural steel facade panels that patina into a rich copper-rust.',
  },

  // Glazing & Openings
  {
    id: 'glass-standard-triple',
    name: 'Triple-Glazed Panoramic Picture Windows',
    category: 'glazing',
    price: 0,
    description: 'Fixed floor-to-ceiling glass in living room and bedroom.',
    badge: 'Included',
  },
  {
    id: 'glass-bifold-18ft',
    name: '18ft Architectural Bifold Glass Wall',
    category: 'glazing',
    price: 8400,
    description: 'Concertina folding glass doors creating a flush zero-threshold indoor/outdoor deck flow.',
  },
  {
    id: 'glass-skylight-package',
    name: 'Dual Stargazer Automated Roof Skylights',
    category: 'glazing',
    price: 3600,
    description: 'Motorized rain-sensing Velux glass with solar tint and integrated blackout shades.',
  },

  // Power & Off-Grid
  {
    id: 'power-grid-standard',
    name: '50A Shore Power + 3.2kW Solar Backup',
    category: 'power',
    price: 0,
    description: 'Standard grid connection with emergency battery backup for basic appliances.',
    badge: 'Standard',
  },
  {
    id: 'power-solar-mid',
    name: 'Autonomous 8.4kW Solar + 15kWh Lithium Storage',
    category: 'power',
    price: 14500,
    description: 'Provides 85%+ annual off-grid capability with smart inverter and automatic grid fallback.',
  },
  {
    id: 'power-solar-extreme',
    name: 'Full Off-Grid Extreme (12kW + 30kWh LFP + Auto-Gen)',
    category: 'power',
    price: 23800,
    description: '100% off-grid independence anywhere, includes ultra-quiet propane backup generator.',
  },

  // Luxury Finishes
  {
    id: 'lux-radiant-floor',
    name: 'Radiant In-Floor Heating (Microcement)',
    category: 'luxury',
    price: 4800,
    description: 'Warm, whisper-quiet electric hydronic heat beneath seamless artisanal microcement.',
  },
  {
    id: 'lux-spa-tub',
    name: 'Cedar Japanese Soaking Tub & Steam Shower',
    category: 'luxury',
    price: 6200,
    description: 'Aromatherapy hinoki wood bathtub paired with Kohler digital steam rain head.',
  },
  {
    id: 'lux-appliances-fp',
    name: 'Fisher & Paykel Integrated Chef Appliance Suite',
    category: 'luxury',
    price: 7500,
    description: 'Panel-ready induction range, dishdrawer, column refrigerator, and built-in espresso.',
  },
  {
    id: 'lux-smart-home',
    name: 'Lutron & Bang & Olufsen Spatial Audio System',
    category: 'luxury',
    price: 3800,
    description: 'Architectural flush-mount speakers, motorized shades, and smart climate control.',
  },
];

export const FLOOR_PLAN_HOTSPOTS: Hotspot[] = [
  {
    id: 'bedroom',
    title: 'Private Master Suite',
    subtitle: 'Zones 1–14 ft',
    dimensions: '14 ft x 10 ft (140 sq ft)',
    description:
      'Accommodates a residential King-sized bed with custom headboard, under-bed hydraulic luggage storage, full-height double wardrobes, and a private floor-to-ceiling forest view window with integrated electric privacy blinds.',
    xPercent: 12,
    yPercent: 50,
    features: [
      'Fits standard 76" x 80" King mattress',
      'Integrated floating nightstands with wireless Qi pads',
      'Dedicated acoustic separation wall (STC 52)',
      'Direct exterior glass door access to private morning deck',
    ],
    imageUrl: '/images/hero_exterior.jpg',
  },
  {
    id: 'bathroom',
    title: 'Monolithic Spa Bathroom',
    subtitle: 'Zones 15–22 ft',
    dimensions: '8 ft x 10 ft (80 sq ft)',
    description:
      'A sanctuary clad in seamless neutral microcement. Features a curbless walk-in rainfall shower, floating quartz vanity with backlit LED mirror, and choice of incinerating or low-flow flushing commode.',
    xPercent: 32,
    yPercent: 50,
    features: [
      'Curbless 4ft x 5ft walk-in rain shower with frameless glass',
      'Custom wall-hung black walnut double drawer vanity',
      'Concealed European in-wall cistern or Separett Villa toilet',
      'Overhead automated ventilation with humidity sensor',
    ],
    imageUrl: '/images/interior_living.jpg',
  },
  {
    id: 'kitchen',
    title: "Chef's Galley Kitchen",
    subtitle: 'Zones 23–38 ft',
    dimensions: '15 ft x 10 ft (150 sq ft)',
    description:
      'Full residential scale culinary galley. Features 15 linear feet of Caesarstone quartz countertops, full-height pantry, integrated 30" induction cooktop, convection oven, and concealed dishwasher drawer.',
    xPercent: 55,
    yPercent: 50,
    features: [
      'Waterfall edge Caesarstone quartz prep island / breakfast bar',
      '30-inch 4-zone induction cooktop with downdraft ventilation',
      'Fisher & Paykel integrated panel-ready refrigerator/freezer',
      'Deep undermount granite composite sink with pull-out brass faucet',
    ],
    imageUrl: '/images/interior_living.jpg',
  },
  {
    id: 'living',
    title: 'Great Room & Lounge Pavilion',
    subtitle: 'Zones 39–60 ft',
    dimensions: '21 ft x 10 ft (210 sq ft)',
    description:
      'The crown jewel of the 60ft footprint. Soaring 10.5ft ceilings framed by panoramic triple-pane glass on three sides, an ethanol zero-clearance fireplace, and space for a full 4-person sectional and dining table.',
    xPercent: 82,
    yPercent: 50,
    features: [
      '18-foot wide opening towards the outdoor deck view',
      'Architectural suspended or flush linear vapor fireplace',
      'Concealed motorized 4K projector screen drops from ceiling beam',
      'Ultra-quiet acoustic ceiling treatment with flush warm LED channels',
    ],
    imageUrl: '/images/interior_living.jpg',
  },
];

export const TECHNICAL_STRATEGY_DATA = {
  overview: {
    title: 'High-Ticket E-Commerce Architecture & Launch Blueprint for 60ft Tiny Homes',
    scope: '60ft Tiny Homes ($170,000 – $280,000+ Average Order Value)',
    conversionModel: 'Multi-Stage High-Ticket Funnel: Micro-Deposit ($1,500 – $2,500) -> Concierge Design Call -> Milestone Contract',
  },
  techStack: [
    {
      category: 'Frontend & Experience',
      primary: 'Next.js 15+ (App Router, Server Components, SSR/SSG)',
      alternatives: 'Remix / SvelteKit',
      rationale:
        'Next.js provides sub-second initial load times, high SEO indexability for model specs, dynamic image optimization, and fluid client-side rendering for real-time 3D/canvas configurators.',
    },
    {
      category: 'Headless Commerce Backend',
      primary: 'Medusa.js or Shopify Plus (Headless via Storefront API)',
      alternatives: 'Saleor GraphQL / BigCommerce B2B',
      rationale:
        'Tiny homes are not standard t-shirts: they require configurable bill-of-materials (BOM), custom deposit holds, regional freight calculations, and bespoke invoicing. Medusa.js offers deep custom workflow plugins, while Shopify Plus provides PCI-compliant global checkout and fraud detection.',
    },
    {
      category: 'Payments & Escrow',
      primary: 'Stripe Elements + Stripe Invoicing / Escrow.com API',
      alternatives: 'Authorize.Net / Finicity ACH',
      rationale:
        'Two-tier payment model: Step 1 collects an instant $1,500 refundable deposit via Apple Pay/Card; Step 2 triggers ACH / wire transfer schedules tied to production milestones (Framing, Fitout, Inspection).',
    },
    {
      category: '3D Configurator & Visualization',
      primary: 'Three.js / React Three Fiber + WebGL (with Pre-baked GLTF / USDZ AR models)',
      alternatives: 'Spline / Verge3D',
      rationale:
        'Enables buyers to inspect the exterior finishes, toggle solar panels, swap wood siding, and launch iOS AR QuickLook directly on their parcel of land before buying.',
    },
    {
      category: 'CRM & High-Touch Sales Pipeline',
      primary: 'HubSpot CRM Enterprise or Salesforce Sales Cloud',
      alternatives: 'Pipedrive + Zapier',
      rationale:
        'High-ticket homes convert through consultative sales. Every configurator submission instantly generates a contact profile, sends automated SMS confirmation, and routes the lead to a regional Tiny Home Architect.',
    },
    {
      category: 'Logistics & Shipping Estimator',
      primary: 'Freightview / DAT Freight API + Google Maps Distance Matrix',
      alternatives: 'Custom Hauling Rate Matrix ($3.80 - $5.20/mile + Pilot Cars)',
      rationale:
        'A 60ft home is an oversized load requiring Department of Transportation (DOT) permits, lead/chase escort vehicles, and crane placement. Real-time geocoding gives instant approximate freight rates.',
    },
  ],
  siteArchitecture: [
    {
      route: '/',
      name: 'Homepage / Brand Flagship',
      purpose: 'Brand storytelling, visual proof, 60ft architectural hero showcase, instant model preview, social proof.',
    },
    {
      route: '/models/[slug]',
      name: 'Model Deep-Dive PDPs',
      purpose: 'Technical spec sheets, structural blueprint cuts, insulation ratings, material provenance, high-res lifestyle galleries.',
    },
    {
      route: '/configurator',
      name: 'Interactive Model Builder',
      purpose: 'Step-by-step selections (Chassis, Cladding, Solar, HVAC, Spa Luxuries), dynamic live price tally, and PDF spec sheet export.',
    },
    {
      route: '/virtual-tour',
      name: 'Virtual Floor Plan & Spatial Walkthrough',
      purpose: 'Interactive 60ft spatial map with 360° node navigation, dimension overlays, and room-by-room material breakdown.',
    },
    {
      route: '/financing',
      name: 'Financing & ROI Calculator',
      purpose: 'RV/ADU loan rates, down payment slider, monthly mortgage calculator, and Airbnb short-term rental revenue projections.',
    },
    {
      route: '/delivery',
      name: 'Site Readiness & Freight Tool',
      purpose: 'ZIP code delivery calculator, crane site survey checklist, zoning/permit advisory guide by state.',
    },
    {
      route: '/reserve',
      name: 'Deposit & Build Slot Checkout',
      purpose: 'Frictionless $1,500 refundable deposit capture, e-sign reservation terms, schedule consultation appointment.',
    },
  ],
  roadmap: [
    {
      phase: 'Phase 1: Architecture & Brand Foundations',
      duration: 'Weeks 1–3',
      deliverables: [
        'Finalize 3D CAD/GLTF models and architectural lifestyle render assets',
        'Configure Next.js 15 repository with Tailwind CSS design tokens and component library',
        'Setup Headless Commerce schema (BOM options, base skus, upgrade add-ons)',
      ],
    },
    {
      phase: 'Phase 2: Core Configurator & Interactive Engine',
      duration: 'Weeks 4–7',
      deliverables: [
        'Develop real-time price calculation engine with option dependency checks',
        'Build interactive 60ft floor plan explorer with spatial hotspots',
        'Integrate Google Maps Distance Matrix for regional freight calculation',
        'Stripe payment gateway integration for refundable build-slot deposits',
      ],
    },
    {
      phase: 'Phase 3: CRM Automation & Sales Enablement',
      duration: 'Weeks 8–10',
      deliverables: [
        'Bi-directional webhook sync between configurator and HubSpot CRM',
        'Automated PDF Build Spec generator with branded buyer proposal and invoice',
        'Calendar booking integration (Calendly / HubSpot Meetings) for private virtual site consultations',
      ],
    },
    {
      phase: 'Phase 4: Launch, SEO & Conversion Optimization',
      duration: 'Weeks 11–12',
      deliverables: [
        'Complete OpenGraph, Schema.org Product & LocalBusiness structured data',
        'Multi-device responsive stress test and accessibility (WCAG AA) audit',
        'Pre-launch VIP reserve campaign with dedicated landing page tracking',
      ],
    },
  ],
};
