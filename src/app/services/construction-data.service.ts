import { Injectable, signal, computed } from '@angular/core';
import {
  CalculationResult,
  ConstructionPackage,
  EngineeringStandard,
  FinishTier,
  ProjectShowcase,
  ServicePillar
} from '../models/data.models';

@Injectable({
  providedIn: 'root'
})
export class ConstructionDataService {
  // Business Constants
  readonly companyName = 'Krishna Construction';
  readonly founderName = 'Naveen Sharma';
  readonly invocation = '!! Jai Guru Ji !!';
  readonly primaryPhone = '9717077387';
  readonly secondaryPhone = '7982100504';
  readonly fullAddress = 'Office No. 420, 4th Floor, Soho Precision Tower, Gurugram, Delhi NCR';
  readonly googleMapsUrl = 'https://maps.google.com/?q=Soho+Precision+Tower+Gurugram';
  readonly email = 'contact@krishnaconstructiondelhincr.com';

  // Theme Management — Default: Pure Monochrome Noir & Brushed Gold Dark Mode; Toggle: Gallery Alabaster Light Mode
  readonly isDarkMode = signal<boolean>(true);

  constructor() {
    this.initTheme();
  }

  initTheme() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krishna_theme_v3');
      const isDark = saved !== null ? saved === 'dark' : true;
      this.setTheme(isDark);
    }
  }

  toggleTheme() {
    this.setTheme(!this.isDarkMode());
  }

  setTheme(isDark: boolean) {
    this.isDarkMode.set(isDark);
    if (typeof window !== 'undefined') {
      localStorage.setItem('krishna_theme_v3', isDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.classList.toggle('light', !isDark);
    }
  }

  // Single Source of Truth: Packages & Rates (Gurugram 2026 Benchmark)
  readonly packages: ConstructionPackage[] = [
    {
      id: 'silver',
      tierKey: 'standard',
      name: 'Silver Essential',
      tier: 'Standard Turnkey',
      ratePerSqFt: 1850,
      bestFor: 'value-conscious builds',
      tagline: 'Disciplined structural engineering and essential finishes tailored for investment builder floors.',
      highlights: [
        'Fe-500D TMT & Grade M-25 RMC',
        'Vitrified tile flooring (₹65/sq.ft)',
        'Cera / Hindware sanitaryware',
        'Dedicated on-site civil supervisor'
      ]
    },
    {
      id: 'gold',
      tierKey: 'gold',
      name: 'Gold Premium',
      tier: 'Family Residence',
      ratePerSqFt: 2150,
      bestFor: 'modern family homes',
      tagline: 'Refined architectural finishes and trusted material pairings with balanced long-term value.',
      highlights: [
        'Tata Tiscon Fe-550D & M-30 RMC',
        'Kajaria 4x2 GVT large-format slabs',
        'Jaquar Kubix bath & CP fittings',
        'Fenesta UPVC acoustic glazing'
      ]
    },
    {
      id: 'diamond',
      tierKey: 'luxury',
      name: 'Diamond Luxury',
      tier: 'Signature Villa Tier',
      ratePerSqFt: 2750,
      popular: true,
      bestFor: 'Golf Course Road residences',
      tagline: 'Elevated craftsmanship, imported stone surfaces, and tailored lighting matching flagship estates.',
      highlights: [
        'Tata / JSW Fe-550D & M-35 RMC',
        'Imported Italian marble living suite',
        'Kohler / Grohe concealed fittings',
        'Schindler elevator shaft provision'
      ]
    },
    {
      id: 'platinum',
      tierKey: 'ultra-luxury',
      name: 'Platinum Bespoke',
      tier: 'Private Mansion',
      ratePerSqFt: 3600,
      bestFor: 'bespoke landmark estates',
      tagline: 'Uncompromising architectural detailing, custom facades, and integrated smart-living infrastructure.',
      highlights: [
        'Monolithic shear-wall engineering',
        'Full Italian marble throughout',
        'Schüco German aluminum facades',
        'Full KNX smart home automation'
      ]
    }
  ];

  // Calculator State Signals
  readonly selectedPlotSqYards = signal<number>(250);
  readonly selectedFloors = signal<number>(4);
  readonly selectedTier = signal<FinishTier>('luxury');
  readonly isModalOpen = signal<boolean>(false);
  readonly activeModalTopic = signal<string>('Private Construction Consultation');

  // Reactive Calculation Result (Derived directly from `packages` rates)
  readonly calculationResult = computed<CalculationResult>(() => {
    const sqYds = this.selectedPlotSqYards();
    const floors = this.selectedFloors();
    const tier = this.selectedTier();

    const plotAreaSqFt = sqYds * 9;
    const groundCoverageRatio = 0.72;
    const builtUpPerFloor = plotAreaSqFt * groundCoverageRatio;
    const totalBuiltUpSqFt = Math.round(builtUpPerFloor * floors);

    const matchedPkg = this.packages.find(p => p.tierKey === tier) ?? this.packages[2];
    const rate = matchedPkg.ratePerSqFt;
    const totalCost = totalBuiltUpSqFt * rate;

    const civilAndStructure = Math.round(totalCost * 0.46);
    const finishingAndFlooring = Math.round(totalCost * 0.24);
    const mepAndElectrical = Math.round(totalCost * 0.14);
    const doorsWindowsWoodwork = Math.round(totalCost * 0.11);
    const architecturalAndApprovals = Math.round(totalCost * 0.05);

    const durationMonths = sqYds > 400 ? (floors > 3 ? 13 : 11) : (floors > 3 ? 11 : 9);

    return {
      plotAreaSqYards: sqYds,
      plotAreaSqFt,
      floors,
      totalBuiltUpSqFt,
      finishTier: tier,
      tierLabel: matchedPkg.name,
      ratePerSqFt: rate,
      totalCost,
      breakdown: {
        civilAndStructure,
        finishingAndFlooring,
        mepAndElectrical,
        doorsWindowsWoodwork,
        architecturalAndApprovals
      },
      durationMonths
    };
  });

  // Solid Engineering Standards & Regulatory Certifications
  readonly engineeringStandards: EngineeringStandard[] = [
    {
      id: 'dtcp-hsvp',
      authority: 'DTCP Haryana & HSVP',
      title: 'Haryana Municipal Sanction & Residential Building Bye-Laws',
      badge: 'Statutory Authority',
      complianceCode: 'Haryana Building Code 2017 / 2024 Amendment',
      scope: 'Gurugram Municipal Corporation (MCG) & HSVP Sectors',
      description: 'Full architectural layout sanctioning, Floor Area Ratio (FAR) optimization, ground coverage compliance, and zero-deviation Occupancy Certificate (OC) delivery.',
      protocols: ['Zonal Plan Boundary Demarcation', 'Stilt Parking Clearance & Fire Escapes', 'Occupancy Certificate (OC) Delivery Guarantee']
    },
    {
      id: 'bis-structural',
      authority: 'Bureau of Indian Standards',
      title: 'BIS IS:456 & IS:1893 Seismic Zone IV Design',
      badge: 'Earthquake Resilient',
      complianceCode: 'IS:456 (Concrete) & IS:1893 (Seismic Criteria)',
      scope: 'Structural RCC Framing & Foundation',
      description: 'Gurugram falls under high-risk Seismic Zone IV. All Krishna Construction designs are vetted by chartered structural engineers using ETABS software for seismic load resistance.',
      protocols: ['Raft Footing & Subterranean Retaining Walls', 'Ductile Detailing with Fe-550D Rebars', 'Minimum M-30 Grade Mechanical Batching']
    },
    {
      id: 'iso-quality',
      authority: 'ISO Quality Management',
      title: 'ISO 9001:2015 Turnkey Construction Standards',
      badge: 'Certified Management',
      complianceCode: 'Quality Assurance Protocol QAP-2026',
      scope: 'Site Supervision & Material Procurement',
      description: 'Strict vendor evaluation and inspection protocols ensuring zero counterfeit cement or secondary steel enters your residential job site.',
      protocols: ['Primary Mill Test Certificates Handed Over', 'Weighbridge Weight Verification Slips', 'Daily Photographic Progress Register']
    },
    {
      id: 'nabl-testing',
      authority: 'NABL Accredited Testing',
      title: 'Mandatory 7-Day & 28-Day Concrete Cube Strength Tests',
      badge: 'Laboratory Vetted',
      complianceCode: 'IS:516 Compressive Strength Testing',
      scope: 'Each Column & Slab Casting Event',
      description: 'Physical concrete test cubes are molded during every casting, water-cured, and crushed at an independent NABL-accredited laboratory to verify compressive strength.',
      protocols: ['Workability Slump Cone Test on Batch Arrival', '7-Day Initial Strength Validation (>70%)', '28-Day Full Compressive Load Certification']
    },
    {
      id: 'cgwb-drainage',
      authority: 'Central Ground Water Board',
      title: 'Dual Rainwater Harvesting & Groundwater Recharge Loops',
      badge: 'Eco Compliance',
      complianceCode: 'Haryana Water Resources Authority (HWRA)',
      scope: 'Sub-surface Storm Water Management',
      description: 'Engineered desilting chambers, dual recharge borewells, and perforated subterranean recharge loops mandatory for Gurugram residential sanctions.',
      protocols: ['Desilting Chamber with Filtration Media', 'Hydro-geological Bore Depth Calibration', '100% Rooftop Runoff Diversion']
    },
    {
      id: 'life-safety',
      authority: 'Haryana Fire & Safety',
      title: 'Life Safety, Setbacks & Fire-Retardant Conduit Standards',
      badge: 'Safety Guaranteed',
      complianceCode: 'National Building Code (NBC) Part IV',
      scope: 'Electrical & Perimeter Envelope',
      description: 'Strict adherence to side and rear setbacks, emergency fire egress staircase clearance, and FRLS (Flame Retardant Low Smoke) copper conduits throughout.',
      protocols: ['Finolex / Polycab FRLS Grade Wiring', 'Dedicated Earthing Pits with Copper Plates', 'Unobstructed 3-Metre Perimeter Setback']
    }
  ];

  // Core Service Pillars
  readonly servicePillars: ServicePillar[] = [
    {
      id: 'turnkey-construction',
      title: 'Turnkey Home Construction',
      subtitle: 'From Bare Plot Excavation to Griha Pravesh Handover',
      hindiTitle: 'टर्नकी निर्माण — आपके प्लॉट पर मजबूत कोठी व फ्लोर',
      description: 'Complete end-to-end design-build on your freehold or authority plot across Gurugram & Delhi NCR. We manage foundation excavation, RCC superstructure, MEP rough-ins, and bespoke finishes with single-point accountability.',
      features: [
        'Complete Municipal Sanctions & HSVP building approvals handled end-to-end',
        'Seismic Zone IV engineered structural frame with Tata Tiscon / JSW Fe-550D TMT',
        'UltraTech / ACC Grade M-30/M-35 concrete casting with mechanical batching',
        'Subterranean anti-termite soil treatment & 3-layer bitumen waterproofing',
        'Daily digital progress log & site video reports directly to your WhatsApp',
        '10-Year structural warranty on all columns, beams, foundation, and slabs'
      ],
      specifications: [
        { label: 'Plot Sizes Handled', detail: '60 sq. yd up to 1,000+ sq. yd' },
        { label: 'Structural Norm', detail: 'IS 456, IS 1893 (Earthquake Resistant)' },
        { label: 'Slab Height', detail: '10.5 ft to 12.0 ft clear ceiling height' },
        { label: 'Handover Commitment', detail: '9 to 13 months fixed turnkey timeline' }
      ],
      accentColor: '#946F38'
    },
    {
      id: 'architectural-sanctions',
      title: 'Architectural Design & Sanctions',
      subtitle: 'Vastu Floor Layouts, 3D Elevations & DTCP Approvals',
      hindiTitle: 'आर्किटेक्चर व नक्शा पास — 3D एलिवेशन और सरकारी मंजूरी',
      description: 'In-house chartered architects and structural engineers create optimized 2D working drawings, 3D photorealistic BIM models, Vastu alignment, and fast-track municipal sanctions under Haryana Building Code.',
      features: [
        'Vastu-compliant spatial planning (Ishan angle entry, Agni corner kitchen)',
        'Full structural stability vetting and ETABS earthquake analysis',
        'Complete municipal submission drawings & approval liaisoning',
        'Photorealistic 3D exterior facades with stone, louvers & glazing options',
        'Comprehensive MEP isometric schematics',
        'Boring soil test & bearing capacity assessment included before design'
      ],
      specifications: [
        { label: 'Design Turnaround', detail: '14 to 21 working days for complete set' },
        { label: '3D BIM Renders', detail: 'Day & Night photorealistic walk-throughs' },
        { label: 'Sanction Liaisoning', detail: 'HSVP, MCG & DTCP Haryana' },
        { label: 'Soil Testing', detail: 'SPT bore testing & bearing report' }
      ],
      accentColor: '#C8A96A'
    },
    {
      id: 'renovation-interiors',
      title: 'Luxury Renovation & Retrofitting',
      subtitle: 'Transforming Aging Kothis into Modern Residences',
      hindiTitle: 'रेनोवेशन व जीर्णोद्धार — पुरानी प्रॉपर्टी को दें लक्ज़री नया रूप',
      description: 'Specialized structural reinforcement and aesthetic transformation for older builder floors, kothis, and duplexes — from steel beam modifications to Italian marble polishing, German plumbing, and acoustic facades.',
      features: [
        'Structural steel beam retrofitting for open-concept grand living layouts',
        'Complete bathroom overhaul with Grohe/Kohler concealed cisterns',
        'Imported Italian Botticino / Statuario marble diamond-grit polishing',
        'Bespoke modular kitchen cabinetry with Blum soft-close hardware',
        'False ceiling architectural lighting and smart automated controls',
        'Exterior facade makeover with HPL, stone louvers and toughened glass railings'
      ],
      specifications: [
        { label: 'Renovation Scope', detail: 'Partial / Full Structural Turnkey' },
        { label: 'Plumbing Retrofit', detail: 'CPVC SDR-11 piping replacement' },
        { label: 'Acoustic Glazing', detail: 'DGU 24mm soundproof UPVC / Slim Aluminum' },
        { label: 'Execution Speed', detail: 'Rapid 45 to 90 days delivery' }
      ],
      accentColor: '#946F38'
    }
  ];

  // Showcase Projects metadata
  readonly showcaseProjects: ProjectShowcase[] = [
    {
      id: 'palm-springs-villa',
      title: 'The Palm Springs Villa 42',
      category: 'Turnkey Villa',
      location: 'Sector-54, Golf Course Road Corridor',
      plotOrSize: '500 Sq. Yards · Multi-Storey Villa',
      status: 'Active Construction',
      description: 'Ultra-luxury monolithic villa featuring deep RCC raft foundation, double-height living room, private gearless Schindler elevator, and Italian Botticino marble throughout.',
      features: ['M-35 Concrete Batching', 'Tata Tiscon Fe-550D Steel', 'Private Plunge Pool Terrace'],
      imageUrl: 'images/hero-villa.webp'
    },
    {
      id: 'sushant-lok-kothi',
      title: 'Sushant Lok Contemporary Kothi',
      category: 'Builder Floors',
      location: 'Sector-57, Sushant Lok 2',
      plotOrSize: '350 Sq. Yards · 4 Independent Floors',
      status: 'Finishing Stage',
      description: 'Custom turnkey builder floor built for joint families. High-end DGU 24mm acoustic soundproof windows, automated stilt parking, and rooftop pergola terrace.',
      features: ['DGU Acoustic Glazing', 'German Viega Plumbing', 'Solar Water Heating 500LPD'],
      imageUrl: 'images/craft-terrace.webp'
    }
  ];

  getWhatsAppUrl(customMessage?: string): string {
    const defaultMsg = `Hello Naveen Ji, I am visiting the Krishna Construction website. I would like to inquire regarding bespoke turnkey house construction on my plot in Gurugram / Delhi NCR.`;
    const message = customMessage || defaultMsg;
    return `https://wa.me/91${this.primaryPhone}?text=${encodeURIComponent(message)}`;
  }

  getCalculatorWhatsAppUrl(): string {
    const res = this.calculationResult();
    const formattedCost = res.totalCost >= 10000000
      ? `₹${(res.totalCost / 10000000).toFixed(2)} Crore`
      : `₹${(res.totalCost / 100000).toFixed(1)} Lakhs`;
    const msg = `Hello Naveen Ji (Krishna Construction),
I calculated the construction estimate for my Gurugram / Delhi NCR plot:
• Plot Size: ${res.plotAreaSqYards} Sq. Yards (${res.plotAreaSqFt} sq.ft)
• Floors Planned: ${res.floors} Floors
• Total Built-up: ~${res.totalBuiltUpSqFt.toLocaleString()} sq.ft
• Package: ${res.tierLabel} (@ ₹${res.ratePerSqFt.toLocaleString()}/sq.ft)
• Estimated Budget: ${formattedCost} (Approx)
• Timeline: ~${res.durationMonths} Months

Please arrange a private on-site plot survey or consultation with your team.`;
    return `https://wa.me/91${this.primaryPhone}?text=${encodeURIComponent(msg)}`;
  }

  openConsultationModal(topic: string = 'Private Construction Consultation') {
    this.activeModalTopic.set(topic);
    this.isModalOpen.set(true);
  }

  closeConsultationModal() {
    this.isModalOpen.set(false);
  }
}
