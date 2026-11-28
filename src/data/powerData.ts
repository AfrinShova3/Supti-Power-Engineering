export type CapacityValue =
  | '5-20'
  | '25-60'
  | '80-150'
  | '200-500'
  | '500-1000'
  | '1000+';

export type ServiceValue =
  | 'purchase'
  | 'rental'
  | 'installation'
  | 'repair'
  | 'amc'
  | 'parts';

export type ProductTierFilter = 'all' | 'commercial' | 'mid-size' | 'heavy';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  iconName:
    | 'Zap'
    | 'Truck'
    | 'Cog'
    | 'Wrench'
    | 'Package'
    | 'ShieldCheck';
  serviceValue: ServiceValue;
  responseSla: string;
  deliverables: string[];
  applicableFor: string;
}

export interface GeneratorCategory {
  id: CapacityValue;
  rangeLabel: string;
  tierFilter: Exclude<ProductTierFilter, 'all'>;
  categoryTag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  specs: {
    voltage: string;
    frequency: string;
    phase: string;
    engineType: string;
    alternator: string;
    acousticRating: string;
    fuelAt75: string;
    controller: string;
    enclosure: string;
    idealApplications: string[];
  };
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Headset'
    | 'BadgeCheck'
    | 'HardHat'
    | 'Users'
    | 'SlidersHorizontal'
    | 'Handshake';
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  typicalRange: string;
  iconName:
    | 'Factory'
    | 'Hospital'
    | 'Building2'
    | 'Store'
    | 'Construction'
    | 'Briefcase';
  imageSrc?: string;
  fallbackImageSrc?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const ASSETS = {
  heroGenerator: '/src/assets/images/hero_generator_1795852217227.jpg',
  companyIntro: '/src/assets/images/company_intro_facility_1795852217910.jpg',
  smallCanopy: '/src/assets/images/gen_small_canopy_1795852218595.jpg',
  mediumCanopy: '/src/assets/images/gen_medium_canopy_1795852218834.jpg',
  heavyIndustrial: '/src/assets/images/gen_heavy_industrial_1795852219810.jpg',
  industryManufacturing:
    '/src/assets/images/industry_manufacturing_1795852219857.jpg',
  stitchHospital:
    'https://lh3.googleusercontent.com/aida/ALJJyrDaPFfIaA5qa1ohLfhxgYV2lHGPFWAvOLwi2n1kFLF63eC53-_WB0-uyWhMO9mWrQIxi6xGlzrm8ZOHAy2Hc4HqpP8Ixkg6GF847GCKuw1tfPkA5CqDde3AtTdSYnLLTAn8ZFHcVtRYrnFT2DCQcA_AYE-kcm66XhteGhXpDqMla3Drg4M5Nwi0lW8_u05wPHJD1QEAHtogdhJss9MdZHLlsmODKFUAVKgXpCKPB6zzHeoqGMTU-JpB7ttJ9BcX',
  stitchCommercial:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBKJ5NM7zx5a76r_iEyk_QBcm4Y18DHlSRWejqeMw5Z8kpQtsi0x1vt4aRuFPjobKgYwl_jZs4Rm8afCuBWQ8VgGiZDwdLLdExKu1wXbW9kFKrLZEGvhDqPENRBmyhcy-LoQrsDnbTbIvNPGtjcC0B2GVhxH45aMkW4VJtxLPFv3Hx9PsuLCXshmhta_BQiiqssRUssF116x8H-fPPbKb_-qHhuuokiGA5mWR0HiBSVzMxW8JF8Yr5G4YSN5wV',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'sales-supply',
    title: 'Generator Sales & Supply',
    summary:
      'New open-skid and acoustic-canopy diesel generator sets sized from 5 kVA to 1000+ kVA for prime and standby duty.',
    iconName: 'Zap',
    serviceValue: 'purchase',
    responseSla: 'Quotation within 24 hours',
    deliverables: [
      'Connected load study and kVA sizing calculation',
      'Factory-tested open-skid or weather-proof acoustic canopy unit',
      'Pre-delivery inspection (PDI) report and warranty documentation',
      'Nationwide logistics and crane unloading coordination',
    ],
    applicableFor:
      'New industrial plants, commercial towers, hospitals, and cold storage facilities.',
  },
  {
    id: 'rental',
    title: 'Generator Rental',
    summary:
      'Flexible short-term and long-term diesel generator hire for construction sites, seasonal loads, and emergency backup.',
    iconName: 'Truck',
    serviceValue: 'rental',
    responseSla: 'Rapid dispatch across Dhaka & major hubs',
    deliverables: [
      'Acoustic-canopy rental fleet from 25 kVA to 500+ kVA',
      'Flexible daily, monthly, or multi-month project contracts',
      'Optional site operator deployment and routine oil/filter care',
      'Standby swap unit readiness during extended scheduled maintenance',
    ],
    applicableFor:
      'Construction sites, grid shutdown windows, events, and factory peak seasons.',
  },
  {
    id: 'installation',
    title: 'Installation & Commissioning',
    summary:
      'Complete plinth civil coordination, exhaust ducting, ATS panel wiring, synchronization, and load-bank commissioning.',
    iconName: 'Cog',
    serviceValue: 'installation',
    responseSla: 'Site survey within 48 hours',
    deliverables: [
      'Vibration-isolated concrete foundation and room ventilation layout',
      'Insulated exhaust piping, residential/critical silencers, and louvers',
      'ATS / AMF switchgear cabling and multi-set synchronization wiring',
      'Step-load bank testing and operator handover training',
    ],
    applicableFor:
      'Turnkey generator rooms, rooftop acoustic enclosures, and parallel plants.',
  },
  {
    id: 'servicing-repair',
    title: 'Generator Servicing & Repair',
    summary:
      'Rapid fault diagnostics, engine overhauling, alternator rewinding, and preventive oil/filter servicing by field technicians.',
    iconName: 'Wrench',
    serviceValue: 'repair',
    responseSla: 'Emergency dispatch within 4–8 hours (Dhaka)',
    deliverables: [
      'Digital ECU/controller fault code diagnostics and AVR calibration',
      'Top-end and major diesel engine overhauling with precision tolerances',
      'Alternator stator/rotor testing, bearing replacement, and insulation varnish',
      'Scheduled lube oil, coolant, and fuel-water separator servicing',
    ],
    applicableFor:
      'Existing single and multi-unit commercial or factory power rooms.',
  },
  {
    id: 'spare-parts',
    title: 'Spare Parts Supply',
    summary:
      'Genuine-grade fuel filters, oil filters, AVR modules, deep-sea controllers, sensors, and starter components.',
    iconName: 'Package',
    serviceValue: 'parts',
    responseSla: 'Same-day dispatch for stocked spares',
    deliverables: [
      'OEM-grade fuel, lube oil, air, and coolant filtration kits',
      'Automatic Voltage Regulators (AVR), magnetic pickups, and actuators',
      'Deep Sea / ComAp digital AMF & synchronization controller modules',
      'Heavy-duty starter motors, charging alternators, and fan belts',
    ],
    applicableFor:
      'Facility maintenance teams and multi-brand industrial diesel fleets.',
  },
  {
    id: 'amc',
    title: 'Annual Maintenance Contract (AMC)',
    summary:
      'Scheduled monthly inspections, priority emergency call-outs, and detailed health logs to maximize uptime.',
    iconName: 'ShieldCheck',
    serviceValue: 'amc',
    responseSla: 'Priority 24/7 contract SLA',
    deliverables: [
      '12 scheduled preventive inspections per year with written checklists',
      'Battery load health, coolant glycol, and belt tension verification',
      'Discounted genuine consumables and priority breakdown response',
      'Quarterly load-run verification and annual thermal/vibration audit',
    ],
    applicableFor:
      'Hospitals, corporate headquarters, banks, telecom hubs, and RMG factories.',
  },
];

export const GENERATOR_CATEGORIES: GeneratorCategory[] = [
  {
    id: '5-20',
    rangeLabel: '5–20 kVA',
    tierFilter: 'commercial',
    categoryTag: 'Compact Commercial',
    title: 'Light Duty & Office Standby',
    description:
      'Single or 3-phase 50Hz sound-attenuated canopy units ideal for retail outlets, clinics, and branch offices.',
    imageSrc: ASSETS.smallCanopy,
    imageAlt: 'Compact 5 to 20 kVA soundproof diesel generator',
    specs: {
      voltage: '230V / 400V AC',
      frequency: '50 Hz (1500 RPM)',
      phase: 'Single-Phase or 3-Phase',
      engineType: '2–4 Cylinder Water-Cooled Diesel',
      alternator: 'Brushless, Self-Excited, IP23',
      acousticRating: '65–68 dBA @ 7m',
      fuelAt75: '2.2 – 4.5 L/hr',
      controller: 'Digital Auto-Start / AMF Ready',
      enclosure: 'Compact Powder-Coated Acoustic Canopy',
      idealApplications: [
        'Retail showrooms & pharmacies',
        'Diagnostic clinics & dental practices',
        'Branch offices & ATM booths',
      ],
    },
  },
  {
    id: '25-60',
    rangeLabel: '25–60 kVA',
    tierFilter: 'commercial',
    categoryTag: 'Small Business & Telecom',
    title: 'Continuous Commercial',
    description:
      'Fuel-efficient 4-cylinder diesel sets with digital AMF/ATS compatibility for commercial floors and warehouses.',
    imageSrc: ASSETS.smallCanopy,
    imageAlt: '25 to 60 kVA commercial diesel generator',
    specs: {
      voltage: '400V / 230V AC',
      frequency: '50 Hz (1500 RPM)',
      phase: '3-Phase, 4-Wire',
      engineType: '4-Cylinder Natural / Turbocharged Diesel',
      alternator: 'Brushless AVR (±1.0% Regulation)',
      acousticRating: '68–71 dBA @ 7m',
      fuelAt75: '5.5 – 11.2 L/hr',
      controller: 'Deep Sea Digital AMF Controller',
      enclosure: 'Weatherproof Silent Canopy with Base Tank',
      idealApplications: [
        'Commercial office floors & banks',
        'Telecom base stations & ISP hubs',
        'Warehouses & boutique showrooms',
      ],
    },
  },
  {
    id: '80-150',
    rangeLabel: '80–150 kVA',
    tierFilter: 'mid-size',
    categoryTag: 'Mid-Size Commercial',
    title: 'Healthcare & Building Backup',
    description:
      '3-phase 400V/230V 50Hz acoustic-enclosure generators built for diagnostic centers, hotels, and mid-rise buildings.',
    imageSrc: ASSETS.mediumCanopy,
    imageAlt: '80 to 150 kVA acoustic enclosure diesel generator',
    specs: {
      voltage: '400V / 230V AC',
      frequency: '50 Hz (1500 RPM)',
      phase: '3-Phase, 4-Wire',
      engineType: '4 or 6-Cylinder Turbocharged Aftercooled',
      alternator: 'Brushless Class-H Insulation, IP23',
      acousticRating: '70–73 dBA @ 7m',
      fuelAt75: '15.0 – 26.5 L/hr',
      controller: 'AMF + Remote Telemetry Ready',
      enclosure: 'Heavy-Gauge Acoustic Canopy (Forklift & Crane Pockets)',
      idealApplications: [
        'Hospitals & multi-specialty clinics',
        'Hotels & residential apartment towers',
        'Mid-size food processing units',
      ],
    },
  },
  {
    id: '200-500',
    rangeLabel: '200–500 kVA',
    tierFilter: 'mid-size',
    categoryTag: 'Industrial Prime & Standby',
    title: 'Factory & Tower Power',
    description:
      'Heavy-duty 6-cylinder turbocharged diesel sets engineered for garment factories, cold storage, and shopping complexes.',
    imageSrc: ASSETS.mediumCanopy,
    imageAlt: '200 to 500 kVA heavy commercial diesel generator',
    specs: {
      voltage: '400V / 230V AC',
      frequency: '50 Hz (1500 RPM)',
      phase: '3-Phase, 4-Wire',
      engineType: '6-Cylinder Inline Turbocharged Intercooled',
      alternator: 'PMG-Excited Brushless, High Motor-Start Capacity',
      acousticRating: '72–75 dBA @ 7m (Canopy) / Open Skid',
      fuelAt75: '34.0 – 82.0 L/hr',
      controller: 'Auto-Mains Failure & Load-Sharing Capable',
      enclosure: 'Open Skid or Modular Sound-Attenuated Canopy',
      idealApplications: [
        'RMG & textile sewing/finishing lines',
        'Cold storage & agro-processing plants',
        'Multi-tenant shopping malls & corporate towers',
      ],
    },
  },
  {
    id: '500-1000',
    rangeLabel: '500–1000 kVA',
    tierFilter: 'heavy',
    categoryTag: 'Heavy Manufacturing',
    title: 'High-Load Plant Systems',
    description:
      'High-output industrial engines with brushless alternators and synchronization readiness for multi-shift plants.',
    imageSrc: ASSETS.heavyIndustrial,
    imageAlt: '500 to 1000 kVA containerized industrial diesel generator',
    specs: {
      voltage: '400V LV (Optional 11kV Step-Up)',
      frequency: '50 Hz (1500 RPM)',
      phase: '3-Phase, High-Fault-Withstand Bus',
      engineType: 'V12 / Heavy Inline-6 Industrial Diesel',
      alternator: 'Industrial PMG Alternator with Space Heater',
      acousticRating: '75–78 dBA @ 7m (Containerized Option)',
      fuelAt75: '85.0 – 162.0 L/hr',
      controller: 'Synchronization & Load-Bank Ready PLC',
      enclosure: 'Open Power Plant Skid or 20ft/40ft Acoustic Container',
      idealApplications: [
        'Spinning, dyeing & heavy textile mills',
        'Pharmaceutical cleanroom campuses',
        'Steel fabrication & plastics extrusion plants',
      ],
    },
  },
  {
    id: '1000+',
    rangeLabel: '1000+ kVA',
    tierFilter: 'heavy',
    categoryTag: 'Utility & Mega-Facility',
    title: 'Parallel & Captive Power',
    description:
      'Containerized or open-frame high-voltage and LV synchronized power plants for industrial parks and large hospitals.',
    imageSrc: ASSETS.heavyIndustrial,
    imageAlt: '1000 plus kVA mega-facility industrial diesel generator',
    specs: {
      voltage: '400V LV or 11kV Medium Voltage',
      frequency: '50 Hz (1500 RPM)',
      phase: '3-Phase Synchronized Multi-Unit Bus',
      engineType: 'V12 / V16 Heavy-Duty Continuous Prime',
      alternator: 'High-Efficiency Industrial PMG with Differential Protection',
      acousticRating: 'Custom Acoustic Room or ISO Containerized',
      fuelAt75: '170+ L/hr (Site Load Dependent)',
      controller: 'Multi-Set Auto-Sync, Peak Shaving & SCADA',
      enclosure: '40ft ISO Acoustic Container or Turnkey Plant Room',
      idealApplications: [
        'Export processing zones & industrial parks',
        'Tertiary referral hospitals & data hubs',
        'Captive multi-megawatt industrial powerhouses',
      ],
    },
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'support',
    title: 'Professional Technical Support',
    description:
      'Dedicated engineering guidance from load sizing through commissioning.',
    iconName: 'Headset',
  },
  {
    id: 'quality',
    title: 'Quality Generator Solutions',
    description:
      'Dependable diesel generating sets built for continuous industrial duty.',
    iconName: 'BadgeCheck',
  },
  {
    id: 'maintenance',
    title: 'Reliable Maintenance Services',
    description:
      'Structured preventive servicing and rapid breakdown response across Bangladesh.',
    iconName: 'HardHat',
  },
  {
    id: 'team',
    title: 'Experienced Service Team',
    description:
      'Qualified electrical and mechanical field specialists for complex installations.',
    iconName: 'Users',
  },
  {
    id: 'customized',
    title: 'Customized Power Solutions',
    description:
      'Tailored ATS panels, synchronization, acoustic enclosures, and fuel systems.',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Support',
    description:
      'Transparent quotations, clear timelines, and responsive post-installation care.',
    iconName: 'Handshake',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    title: 'Manufacturing & Garments',
    description:
      'Continuous prime and synchronized standby power for high-duty production lines.',
    typicalRange: '200–1000+ kVA',
    iconName: 'Factory',
    imageSrc: ASSETS.industryManufacturing,
    imageAlt: 'Manufacturing and garments factory floor',
  },
  {
    id: 'healthcare',
    title: 'Hospitals & Healthcare',
    description:
      'Rapid-transfer acoustic sets supporting ICUs, surgical suites, and imaging wings.',
    typicalRange: '80–500 kVA',
    iconName: 'Hospital',
    imageSrc: ASSETS.stitchHospital,
    imageAlt: 'Modern hospital and healthcare facility',
  },
  {
    id: 'commercial',
    title: 'Commercial Buildings',
    description:
      'Low-noise canopy units with automated AMF panels for multi-story towers.',
    typicalRange: '60–500 kVA',
    iconName: 'Building2',
    imageSrc: ASSETS.stitchCommercial,
    imageAlt: 'Modern commercial office building',
  },
  {
    id: 'malls',
    title: 'Shopping Malls',
    description: 'Uninterrupted HVAC, escalators, and retail lighting.',
    typicalRange: '200–1000 kVA',
    iconName: 'Store',
  },
  {
    id: 'construction',
    title: 'Construction Projects',
    description: 'Rugged rental and prime power for active job sites.',
    typicalRange: '25–250 kVA',
    iconName: 'Construction',
  },
  {
    id: 'corporate',
    title: 'Offices & Corporate Facilities',
    description: 'Quiet, AMF-automated backup for IT and enterprise hubs.',
    typicalRange: '15–150 kVA',
    iconName: 'Briefcase',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand Your Power Requirements',
    description:
      'Site survey, connected load audit, starting current analysis, and acoustic constraints.',
  },
  {
    step: '02',
    title: 'Recommend the Right Solution',
    description:
      'Clear kVA sizing proposal, fuel efficiency comparison, and transparent project quotation.',
  },
  {
    step: '03',
    title: 'Installation & Commissioning',
    description:
      'Rigging, exhaust and ventilation setup, ATS integration, and full load testing.',
  },
  {
    step: '04',
    title: 'Ongoing Maintenance & Support',
    description:
      'Scheduled preventive servicing, genuine spare parts, and rapid field support.',
  },
];
