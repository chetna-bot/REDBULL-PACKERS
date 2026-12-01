export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'household' | 'corporate' | 'vehicles';
  meta: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  estimatorType: '1bhk' | '2bhk' | '3bhk' | 'office' | 'vehicle';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: 'fleet' | 'packing' | 'vehicles' | 'warehouse';
  image: string;
  alt: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  route: string;
  service: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  brandName: 'Redbull Packers and Movers',
  divisionName: 'Thebb Relocators Elite Logistics',
  phoneRaw: '7404457580',
  phoneDisplay: '+91 7404457580',
  telHref: 'tel:+917404457580',
  whatsappHref: 'https://wa.me/917404457580',
  email: 'info@redbullpackersmovers.in',
  addressLine1: 'House No 164, Block D, Sector 2, Patwari',
  addressLine2: 'Greater Noida Sector 2, Greater Noida - 201318, Uttar Pradesh',
  fullAddress:
    'Thebb Relocators Elite Logistics, House No 164, Block D, Sector 2, Patwari, Greater Noida Sector 2, Greater Noida-201318, Uttar Pradesh',
  hours: 'Mon - Sun · 07:00 AM - 10:00 PM IST',
  justdialProfile1: 'https://jsdl.in/DT-23D6V1RMB2H',
  justdialProfile2: 'https://jsdl.in/RSL-LHD1796145665',
  images: {
    heroFleet: '/src/assets/images/hero_redbull_fleet_1796145748334.jpg',
    homePacking: '/src/assets/images/service_home_packing_1796145750223.jpg',
    officeRelocation: '/src/assets/images/service_office_relocation_1796145748921.jpg',
    vehicleCarrier: '/src/assets/images/service_vehicle_carrier_1796145750226.jpg',
    warehouseStorage: '/src/assets/images/service_warehouse_storage_1796145750121.jpg',
    operationsCrew: '/src/assets/images/team_operations_crew_1796145752178.jpg',
  },
};

export const HERO_METRICS = [
  { value: '12+ Years', label: 'Active Relocation Operations' },
  { value: '28 States', label: 'All-India Doorstep Network' },
  { value: '18,400+', label: 'Household & Office Moves' },
  { value: '99.4%', label: 'Claim-Free On-Time Delivery' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-shifting',
    index: '01.',
    title: 'Home Shifting & Household Relocation',
    category: 'household',
    meta: '1 BHK to Villas · 3-Layer Packing · Doorstep Setup',
    summary:
      'Complete end-to-end residential shifting tailored for high-rise apartments and independent homes across Greater Noida, Delhi NCR, and pan-India routes.',
    highlights: [
      '5-ply corrugated cartons, heavy-duty bubble rolls & stretch film',
      'Dedicated fragile glassware & marble-top crating',
      'Full furniture disassembly and reassembly at destination',
    ],
    image: COMPANY_INFO.images.homePacking,
    imageAlt: 'Redbull Packers and Movers crew wrapping wooden furniture and fragile pottery in bubble wrap',
    featured: true,
    estimatorType: '2bhk',
  },
  {
    id: 'office-relocation',
    index: '02.',
    title: 'Corporate & Office Relocation',
    category: 'corporate',
    meta: 'Zero-Downtime Weekend Moves · Anti-Static IT Crates',
    summary:
      'Structured commercial moves engineered to transition workstations, server racks, conference interiors, and departmental archives over a single weekend.',
    highlights: [
      'Color-coded floor zoning and labeled IT asset inventory',
      'Anti-static foam sleeves for monitors, servers & printers',
      'GST-compliant corporate invoicing and transit insurance',
    ],
    image: COMPANY_INFO.images.officeRelocation,
    imageAlt: 'Uniformed relocation team packing monitors and corporate archives into labeled rolling crates',
    featured: true,
    estimatorType: 'office',
  },
  {
    id: 'vehicle-transport',
    index: '03.',
    title: 'Car Carrier & Bike Shifting',
    category: 'vehicles',
    meta: 'Hydraulic Enclosed Carriers · Wheel-Lock Cradles',
    summary:
      'Safe intercity transportation for sedans, SUVs, and two-wheelers using scratch-resistant wheel chocks, soft-strap tie-downs, and closed carrier decks.',
    highlights: [
      'Pre-pickup 18-point condition inspection & odometer record',
      'Foam-wrapped two-wheeler crating for zero fairing scratches',
      'Direct pickup from Patwari, Greater Noida & NCR sectors',
    ],
    image: COMPANY_INFO.images.vehicleCarrier,
    imageAlt: 'Enclosed hydraulic vehicle carrier with silver sedan and strapped motorcycle on padded deck',
    estimatorType: 'vehicle',
  },
  {
    id: 'warehouse-storage',
    index: '04.',
    title: 'Warehouse & Climate-Safe Storage',
    category: 'vehicles',
    meta: 'Short & Long Term · 24/7 CCTV · Palletized Bays',
    summary:
      'Clean, moisture-checked storage vaults in NCR for families renovating homes, expats on assignment, or businesses staging seasonal inventory.',
    highlights: [
      'Individual sealed wooden pallets and barcoded item manifests',
      'Regular pest control, fire suppression & round-the-clock guards',
      'Flexible weekly and monthly billing with on-demand delivery',
    ],
    image: COMPANY_INFO.images.warehouseStorage,
    imageAlt: 'Organized logistics warehouse with palletized corrugated boxes and high-bay steel racks',
    estimatorType: '2bhk',
  },
  {
    id: 'industrial-freight',
    index: '05.',
    title: 'Industrial & Commercial Freight',
    category: 'corporate',
    meta: 'Heavy Equipment · Closed-Container Fleet · GPS Live',
    summary:
      'Dedicated 14 ft to 32 ft closed-container trucks for retail stockists, showrooms, and light manufacturing consignments across northern and pan-India corridors.',
    highlights: [
      'Hydraulic tail-lift loading and heavy-duty ratchet lashing',
      'Dedicated route supervisor with daily transit checkpoints',
      'Weather-sealed container bodies for monsoon protection',
    ],
    image: COMPANY_INFO.images.heroFleet,
    imageAlt: 'Redbull Packers and Movers closed-container fleet loading sealed cartons',
    estimatorType: 'office',
  },
  {
    id: 'handyman-support',
    index: '06.',
    title: 'Carpentry, AC & Appliance Uninstallation',
    category: 'household',
    meta: 'Split/Window AC · Modular Wardrobes · RO & Geysers',
    summary:
      'Trained technicians accompany our packing crew to safely unmount televisions, split air conditioners, modular wardrobes, and kitchen appliances before loading.',
    highlights: [
      'Gas-lock procedure before split AC uninstallation',
      'Labeled hardware pouches taped directly to furniture panels',
      'Re-installation and placement checks upon arrival',
    ],
    image: COMPANY_INFO.images.operationsCrew,
    imageAlt: 'Four-person uniformed Redbull Packers and Movers technical relocation crew beside lift-gate truck',
    estimatorType: '3bhk',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Pre-Move Survey & Fixed Quote',
    detail:
      'Share your inventory over WhatsApp video or schedule an in-person inspection from our Sector 2, Patwari office. Receive a written, all-inclusive estimate with zero hidden stair or toll surprises.',
  },
  {
    step: '02.',
    title: 'Multi-Layer Precision Packing',
    detail:
      'Our crew arrives on schedule with 5-ply cartons, edge guards, bubble wrap, and corrugated sheets. Delicate glass, TVs, and crockery receive reinforced custom crating.',
  },
  {
    step: '03.',
    title: 'Sealed Loading & GPS Transit',
    detail:
      'Every carton is logged on an item manifest before being lashed inside weatherproof closed-container trucks. Track dispatch milestones directly with your assigned coordinator.',
  },
  {
    step: '04.',
    title: 'Doorstep Unloading & Placement',
    detail:
      'We unload room-by-room per box labels, reassemble beds and dining tables, clear used packing debris, and verify every item against the signed inventory sheet.',
  },
];

export const PACKING_STANDARDS = [
  { material: '5-Ply Corrugated Boxes', spec: 'Heavy books, kitchenware & wardrobe garments' },
  { material: 'Double-Wall Bubble Wrap', spec: 'Glassware, LED televisions, mirrors & art' },
  { material: 'Corrugated Foam Sheets', spec: 'Teak furniture, refrigerators & washing machines' },
  { material: 'Waterproof Stretch & Tarpaulin', spec: 'Monsoon moisture barrier & dust sealing' },
  { material: 'Custom Timber Crating', spec: 'Marble dining tops, chandeliers & motorcycles' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajeshwar Kulkarni',
    role: 'Senior Engineering Manager, Tech Mahindra',
    route: 'Greater Noida West → Bengaluru',
    service: '3 BHK Home + Car Carrier',
    quote:
      'Previous local movers damaged our dining glass during a Gurgaon move, so we booked Redbull Packers and Movers for our Sector 2 Patwari to Bengaluru relocation. Their crew crated the marble table in timber and delivered both our 3 BHK goods and Honda City in 5 days without a single scratch.',
    outcome: '112 cartons + 1 sedan delivered in 5 days with zero breakage',
  },
  {
    id: 't2',
    name: 'Ananya Sharma',
    role: 'Operations Director, FinEdge Advisory',
    route: 'Noida Sector 62 → Gurugram CyberHub',
    service: '45-Seat Corporate Office Move',
    quote:
      'We could not afford Monday downtime. Thebb Relocators Elite Logistics team packed 45 workstations, server racks, and conference furniture Friday night through Sunday afternoon, and every team member logged in on Monday morning at 9:00 AM.',
    outcome: '45 workstations & 3 server racks operational within 40 hours',
  },
  {
    id: 't3',
    name: 'Vikramjit Singh Gill',
    role: 'Architect, Studio Axis NCR',
    route: 'Patwari, Greater Noida → Pune',
    service: '2 BHK Household + Royal Enfield Bike',
    quote:
      'Clear communication from day one on 7404457580. The supervisor sent loading photos before truck sealing, gave daily highway updates, and kept the final invoice identical to the initial written quotation.',
    outcome: 'Exact quoted rate honored with 100% intact two-wheeler delivery',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Closed-Container Greater Noida Fleet',
    location: 'Sector 2, Patwari Dispatch',
    category: 'fleet',
    image: COMPANY_INFO.images.heroFleet,
    alt: 'Redbull Packers and Movers navy and crimson enclosed moving trucks loading outside apartment towers',
    caption: 'Weather-sealed 17 ft & 22 ft container fleet staged for morning residential dispatches.',
  },
  {
    id: 'g2',
    title: 'Multi-Layer Furniture & Crockery Wrapping',
    location: 'Noida Extension Residential Move',
    category: 'packing',
    image: COMPANY_INFO.images.homePacking,
    alt: 'Movers wrapping hardwood chair arms and fragile items with bubble rolls and corrugated sheets',
    caption: 'Bubble cushioning and corrugated edge wrapping applied prior to carton sealing.',
  },
  {
    id: 'g3',
    title: 'Anti-Static Corporate IT Crating',
    location: 'Delhi NCR Commercial Park',
    category: 'packing',
    image: COMPANY_INFO.images.officeRelocation,
    alt: 'Movers packing office monitors and server accessories into labeled blue IT crates',
    caption: 'Color-coded floor manifests and padded IT bins for zero-downtime office shifts.',
  },
  {
    id: 'g4',
    title: 'Hydraulic Car & Two-Wheeler Carrier',
    location: 'Pan-India Express Corridor',
    category: 'vehicles',
    image: COMPANY_INFO.images.vehicleCarrier,
    alt: 'Sedan and motorcycle secured on padded hydraulic carrier deck',
    caption: 'Wheel chocks and soft-strap tie-downs protecting sedan and motorcycle bodywork.',
  },
  {
    id: 'g5',
    title: 'Palletized Storage & Transit Hub',
    location: 'Greater Noida Warehousing Facility',
    category: 'warehouse',
    image: COMPANY_INFO.images.warehouseStorage,
    alt: 'High-bay warehouse racks holding shrink-wrapped cartons sealed with red security tape',
    caption: 'CCTV-monitored, pest-controlled pallet storage for short and extended stays.',
  },
  {
    id: 'g6',
    title: 'Uniformed Relocation & Tail-Lift Crew',
    location: 'House No 164, Block D, Sector 2, Patwari',
    category: 'fleet',
    image: COMPANY_INFO.images.operationsCrew,
    alt: 'Uniformed Redbull Packers and Movers crew with clipboards and ratchet straps by lift-gate truck',
    caption: 'Verified, in-house packing supervisors and trained loading specialists on every job.',
  },
];

export const SERVICE_CORRIDORS = [
  'Greater Noida Sector 2 & Patwari',
  'Noida Extension & Techzone 4',
  'Delhi & New Delhi NCR',
  'Gurugram & Manesar',
  'Faridabad & Ghaziabad',
  'Mumbai & Navi Mumbai',
  'Pune & Pimpri-Chinchwad',
  'Bengaluru & Whitefield',
  'Hyderabad & Secunderabad',
  'Ahmedabad & Surat',
  'Chandigarh & Mohali',
  'Jaipur, Lucknow & Kolkata',
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'How far in advance should I book Redbull Packers and Movers?',
    answer:
      'For local Greater Noida or Delhi NCR moves, booking 2 to 3 days ahead ensures preferred morning slot availability. For interstate household or car carrier moves, we recommend reserving 5 to 7 days prior—especially around month-end weekends.',
  },
  {
    id: 'f2',
    question: 'Does the quote include packing materials, labour, and GST?',
    answer:
      'Yes. Every written estimate from our Patwari, Greater Noida office breaks down packing supplies, loading/unloading crew charges, transport freight, and applicable GST clearly so there are no surprise charges at delivery.',
  },
  {
    id: 'f3',
    question: 'How is my car or motorcycle protected during long-distance transit?',
    answer:
      'Vehicles are transported in dedicated enclosed carriers fitted with wheel-lock cradles and soft tie-down belts. We record a joint condition & odometer sheet at pickup and share sealed transit confirmation.',
  },
  {
    id: 'f4',
    question: 'Do you provide transit insurance and official bills for corporate reimbursement?',
    answer:
      'Yes. We issue full GST invoices, consignment notes (LR copies), and comprehensive transit insurance documentation accepted by all private corporations, PSUs, and government departments.',
  },
];
