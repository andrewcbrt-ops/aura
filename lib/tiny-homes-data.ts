export interface TinyHomeModel {
  id: string;
  name: string;
  homePitch: string;
  homeMaterial: string;
  basePrice: number;
  dimensions: {
    length: string;
    width: string;
    height: string;
    interiorSqFt: number;
    ceilingHeight: string;
  };
  leadTimeWeeks: number;
  image: string;
  summary: string;
  highlights: string[];
  specs: {
    insulation: string;
    solarCapacity: string;
    hvac: string;
    glazing: string;
  };
}

export interface ConfiguratorOption {
  id: string;
  name: string;
  category: 'finish' | 'glazing' | 'power' | 'luxury';
  price: number;
  summary: string;
}

export interface FloorPlanZone {
  id: string;
  title: string;
  span: string;
  dimensions: string;
  summary: string;
  features: string[];
}

export const TINY_HOME_MODELS: TinyHomeModel[] = [
  {
    id: 'nordic-sanctuary',
    name: 'Nordic Sanctuary 60',
    homePitch: 'Sunlit Scandinavian minimalism wrapped in vertical blonde larch.',
    homeMaterial: 'Vertical Siberian Larch & White Oak',
    basePrice: 178000,
    dimensions: {
      length: '60 ft',
      width: '10 ft',
      height: '13.5 ft',
      interiorSqFt: 540,
      ceilingHeight: '10.5 ft',
    },
    leadTimeWeeks: 12,
    image: '/images/model_scandinavian.jpg',
    summary:
      'Clad in vertical Siberian larch with white oak millwork and a continuous 40-foot living sightline.',
    highlights: [
      '540 sq ft single-level layout with zero stairs or lofts',
      'Triple-glazed Low-E windows and R-38 insulated shell',
      'Custom white oak kitchen with induction appliances',
      '50A shore-power tie-in with whole-home surge protection',
    ],
    specs: {
      insulation: 'R-38 Roof / R-24 Walls',
      solarCapacity: '6.4 kW Solar Ready',
      hvac: 'Mitsubishi Hyper-Heat Mini-Split',
      glazing: 'Triple-Pane Low-E Aluminum',
    },
  },
  {
    id: 'obsidian-monolith',
    name: 'Obsidian Monolith 60',
    homePitch: 'Charred cedar geometry anchored by an indoor-outdoor glass wall.',
    homeMaterial: 'Charred Shou Sugi Ban Cypress & Walnut',
    basePrice: 218000,
    dimensions: {
      length: '60 ft',
      width: '10 ft',
      height: '13.5 ft',
      interiorSqFt: 540,
      ceilingHeight: '10.5 ft',
    },
    leadTimeWeeks: 14,
    image: '/images/model_charred.jpg',
    summary:
      'Finished in fire-treated Yakisugi cypress with an 18-foot bifold glass wall and hinoki soaking bath.',
    highlights: [
      'Rot- and fire-resistant charred Shou Sugi Ban exterior',
      '18-foot folding glass wall opening to outdoor deck',
      '8.4 kW rooftop solar with 20 kWh lithium battery bank',
      'Microcement spa bath with curbless rain shower',
    ],
    specs: {
      insulation: 'R-42 Vacuum Panels + Rockwool',
      solarCapacity: '8.4 kW Solar + 20 kWh Storage',
      hvac: 'Concealed Ducted Heat Pump + ERV',
      glazing: 'Acoustic Triple-Pane + 18ft Bifold',
    },
  },
  {
    id: 'alpine-expedition',
    name: 'Alpine Expedition 60',
    homePitch: 'Self-reliant high-altitude shelter built for remote mountain acreage.',
    homeMaterial: 'Weathering Steel & Extreme Thermal Wrap',
    basePrice: 245000,
    dimensions: {
      length: '60 ft',
      width: '10 ft',
      height: '13.5 ft',
      interiorSqFt: 540,
      ceilingHeight: '10.2 ft',
    },
    leadTimeWeeks: 16,
    image: '/images/model_offgrid.jpg',
    summary:
      'Engineered for four-season autonomy with 12 kW solar, 30 kWh battery storage, and radiant heated floors.',
    highlights: [
      'Sub-zero R-50 thermal envelope rated for 85 PSF snow load',
      '12 kW bifacial solar canopy with 30 kWh battery bank',
      '250-gallon heated water tank with UV filtration',
      'Radiant heated microcement floors and sealed hearth',
    ],
    specs: {
      insulation: 'R-50 Extreme Alpine Envelope',
      solarCapacity: '12 kW Solar + 30 kWh LFP Bank',
      hvac: 'Hydronic Radiant Floors + Wood Hearth',
      glazing: 'Quad-Glazed Thermal Break Glass',
    },
  },
];

export const CONFIGURATOR_OPTIONS: ConfiguratorOption[] = [
  {
    id: 'finish-shou-sugi',
    name: 'Charred Shou Sugi Ban Cypress',
    category: 'finish',
    price: 0,
    summary: 'Fire-charred Japanese timber, deep carbon black, zero maintenance.',
  },
  {
    id: 'finish-blonde-larch',
    name: 'Vertical Blonde Siberian Larch',
    category: 'finish',
    price: 4500,
    summary: 'Natural oiled timber siding with warm architectural grain.',
  },
  {
    id: 'finish-corten-steel',
    name: 'Architectural Corten & Black Zinc',
    category: 'finish',
    price: 7200,
    summary: 'Weathering structural steel panels built for coastal or alpine terrain.',
  },
  {
    id: 'glass-standard-triple',
    name: 'Triple-Glazed Panoramic Windows',
    category: 'glazing',
    price: 0,
    summary: 'Floor-to-ceiling Low-E argon windows in lounge and suite.',
  },
  {
    id: 'glass-bifold-18ft',
    name: '18ft Architectural Bifold Glass Wall',
    category: 'glazing',
    price: 8400,
    summary: 'Zero-threshold folding glass wall connecting living space to deck.',
  },
  {
    id: 'glass-skylight-package',
    name: 'Dual Automated Roof Skylights',
    category: 'glazing',
    price: 3600,
    summary: 'Rain-sensing overhead glass with motorized blackout shades.',
  },
  {
    id: 'power-grid-standard',
    name: '50A Grid Tie-In + 3.2 kW Backup',
    category: 'power',
    price: 0,
    summary: 'Standard utility hookup with emergency battery reserve.',
  },
  {
    id: 'power-solar-mid',
    name: '8.4 kW Solar + 15 kWh Lithium Bank',
    category: 'power',
    price: 14500,
    summary: 'Covers 85%+ of annual power needs with automatic grid fallback.',
  },
  {
    id: 'power-solar-extreme',
    name: '12 kW Off-Grid Solar + 30 kWh Storage',
    category: 'power',
    price: 23800,
    summary: 'Full off-grid autonomy paired with quiet backup generator.',
  },
  {
    id: 'lux-radiant-floor',
    name: 'Hydronic Radiant In-Floor Heating',
    category: 'luxury',
    price: 4800,
    summary: 'Even warmth beneath seamless microcement flooring.',
  },
  {
    id: 'lux-spa-tub',
    name: 'Hinoki Soaking Tub & Steam Shower',
    category: 'luxury',
    price: 6200,
    summary: 'Japanese cedar soaking tub with digital steam rain shower.',
  },
  {
    id: 'lux-appliances',
    name: 'Fisher & Paykel Integrated Kitchen Suite',
    category: 'luxury',
    price: 7500,
    summary: 'Induction cooktop, dishdrawer, and panel-ready column fridge.',
  },
];

export const FLOOR_PLAN_ZONES: FloorPlanZone[] = [
  {
    id: 'bedroom',
    title: 'Private Master Suite',
    span: 'Zones 1–14 ft',
    dimensions: '14 ft × 10 ft (140 sq ft)',
    summary: 'Fits a residential King bed with full-height wardrobes and private forest-view glazing.',
    features: [
      'Standard 76" × 80" King mattress clearance',
      'Under-bed hydraulic storage & built-in wardrobes',
      'Acoustic STC 52 partition wall for quiet sleep',
      'Direct glass door access to morning deck',
    ],
  },
  {
    id: 'bathroom',
    title: 'Monolithic Spa Bath',
    span: 'Zones 15–22 ft',
    dimensions: '8 ft × 10 ft (80 sq ft)',
    summary: 'Seamless microcement wet room with curbless rain shower and floating walnut vanity.',
    features: [
      '4 ft × 5 ft curbless walk-in rainfall shower',
      'Black walnut vanity with backlit mirror',
      'Standard flush or off-grid incinerating toilet option',
      'Automated humidity-sensing ventilation',
    ],
  },
  {
    id: 'kitchen',
    title: 'Chef’s Galley Kitchen',
    span: 'Zones 23–38 ft',
    dimensions: '15 ft × 10 ft (150 sq ft)',
    summary: '15 linear feet of quartz workspace equipped with full-scale induction and concealed pantry.',
    features: [
      'Waterfall Caesarstone quartz island & breakfast bar',
      '30-inch 4-zone induction cooktop with downdraft hood',
      'Full-height pantry and integrated fridge/freezer',
      'Stacked heat-pump washer/dryer closet',
    ],
  },
  {
    id: 'living',
    title: 'Great Room Pavilion',
    span: 'Zones 39–60 ft',
    dimensions: '21 ft × 10 ft (210 sq ft)',
    summary: 'Soaring 10.5 ft ceilings framed by three-sided panoramic glass and a clean-burning hearth.',
    features: [
      '18-foot bifold opening onto optional cantilevered deck',
      'Room for 4-seat sectional sofa and dining table',
      'Flush linear vapor fireplace and 2700K cove LEDs',
      'Acoustic ceiling slats for studio-quiet acoustics',
    ],
  },
];

export const HOME_PILLARS = [
  {
    title: 'Uninterrupted Single-Story Flow',
    summary:
      'Ten-foot-six ceilings and a continuous forty-foot sightline replace cramped ladders with effortless ground-level living.',
  },
  {
    title: 'Acoustic & Thermal Quiet',
    summary:
      'Triple-glazed Low-E frames and high-density mineral insulation block highway noise, mountain gales, and desert heat.',
  },
  {
    title: 'Off-Grid Ready Power',
    summary:
      'Pair your home with up to 12 kW of rooftop bifacial solar and 30 kWh lithium storage for multi-day energy independence.',
  },
];

export const BUILD_STEPS = [
  {
    step: '01',
    title: 'Parcel Feasibility',
    summary: 'Our architects review satellite slope data, local zoning rules, and crane staging paths before drafting begins.',
  },
  {
    step: '02',
    title: 'Indoor Fabrication',
    summary: 'Craftspeople weld the chassis, frame the shell, and fit solid timber cabinetry inside our climate-controlled Bend shop.',
  },
  {
    step: '03',
    title: 'Permitted Oversize Haul',
    summary: 'Dedicated heavy-haul drivers and state pilot escorts coordinate interstate highway routing straight to your parcel.',
  },
  {
    step: '04',
    title: 'Crane Set & Commissioning',
    summary: 'A certified rigging crew lowers the structure onto prepared piers or concrete, followed by full utility pressure testing.',
  },
];

export const ESSENTIAL_TESTIMONIALS = [
  {
    quote:
      'The 18ft bifold wall completely dissolves the line between our living room and the Oregon coast. Even in winter storms, the triple-pane envelope stays dead silent and warm.',
    author: 'Dr. Julian & Clara Vance',
    location: 'Cascade Coast, OR · Obsidian Monolith 60',
  },
  {
    quote:
      'We placed four Alpine 60 units in Jackson Hole at $380/night with 84% occupancy. Crane placement onto sloped helical piers took under four hours.',
    author: 'Soren Lindqvist',
    location: 'Jackson Hole, WY · Kōsen Sanctuary',
  },
];

export const ESSENTIAL_FAQS = [
  {
    question: 'How are Pocket Properties 60ft homes zoned and certified?',
    answer:
      'Every unit is certified under ANSI A119.5 and NFPA 1192 as a Park Model RV or factory-built ADU, streamlining placement on rural acreage, residential ADU lots, and hospitality parcels.',
  },
  {
    question: 'What utility hookups do you support?',
    answer:
      'Homes arrive pre-plumbed for standard 50A electrical service, municipal or well water, and septic or sewer lines. Optional solar arrays and water filtration operate independently off-grid.',
  },
  {
    question: 'How much clearance does delivery require?',
    answer:
      'Transport requires a 14-foot-wide driveway approach with 14.5 feet of vertical tree/wire clearance and a firm staging zone for the crane outriggers.',
  },
];
