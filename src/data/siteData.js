import { assetUrl } from '../utils/assetUrl';

export const SITE_CONFIG = {
    companyName: 'PRV SPUN PIPE',
    tagline: 'ENGINEERING STRENGTH FOR TOMORROW.',
    logoSrc: assetUrl('assets/logo-prv.png'),
    heroVideoSrc: assetUrl('assets/videos/hero-industrial.mp4'),
    heroPosterSrc: assetUrl('assets/images/factory-yard.jpg'),
    // Configurable contact details — supply official company details here without inventing placeholders
    contact: {
        regionLabel: 'Serving Tamil Nadu, Andhra Pradesh, Kerala & Karnataka',
        phone: 'Configure official PRV phone number in src/data/siteData.js',
        email: 'Configure official PRV email in src/data/siteData.js',
        address: 'Configure PRV Spun Pipe plant & office address in src/data/siteData.js',
        isConfigured: false,
    },
    social: [
        { label: 'LinkedIn', href: '#contact' },
        { label: 'YouTube', href: '#contact' },
    ],
};

export const NAV_LINKS = [
    { label: 'Home', href: '#hero' },
    { label: 'About Us', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'Manufacturing', href: '#manufacturing' },
    { label: 'Logistics', href: '#logistics' },
    { label: 'Contact', href: '#contact' },
];

export const HIGHWAY_JOURNEY_STAGES = [
    {
        id: 0,
        tag: 'STAGE 01 · AERIAL EXPRESSWAY',
        headline: 'ENGINEERED FOR STRENGTH.',
        detail: "Building the foundations of tomorrow's infrastructure beneath India's high-speed expressway corridors.",
    },
    {
        id: 1,
        tag: 'STAGE 02 · SUB-SURFACE CUTAWAY',
        headline: 'BENEATH THE CARRIAGEWAY.',
        detail: 'Descending below the asphalt wearing course, aggregate sub-base, and compacted earth strata while traffic flows above.',
    },
    {
        id: 2,
        tag: 'STAGE 03 · UNDERGROUND RCC PIPE',
        headline: 'BUILT TO CARRY THE FUTURE.',
        detail: 'Reliable RCC drainage solutions for demanding infrastructure applications — thick-walled spun concrete built to bear heavy freight loads.',
    },
    {
        id: 3,
        tag: 'STAGE 04 · INSIDE THE CONCRETE PIPE',
        headline: 'ENGINEERED FOR UNDERGROUND DRAINAGE.',
        detail: 'Reliable RCC drainage systems support efficient stormwater management and infrastructure development.',
    },
    {
        id: 4,
        tag: 'STAGE 05 · DRAINAGE NETWORK',
        headline: 'INTERCONNECTED CULVERT SYSTEMS.',
        detail: 'Sealed spigot-and-socket RCC spun pipes feeding precast inspection chambers for continuous highway cross-drainage.',
    },
    {
        id: 5,
        tag: 'STAGE 06 · RETURN TO THE SURFACE',
        headline: 'SEAMLESS INFRASTRUCTURE CONTINUITY.',
        detail: 'Emerging through the concrete culvert headwall back to the sunlit expressway corridor and green landscape.',
    },
    {
        id: 6,
        tag: 'STAGE 07 · PRV SPUN PIPE',
        headline: 'QUALITY CONCRETE SOLUTIONS. BUILT FOR GENERATIONS.',
        detail: 'Trusted RCC cement pipes, concrete drainage pipes, Hume pipes, and precast infrastructure across South India.',
        isFinalReveal: true,
    },
];

export const PRODUCTS = [
    {
        id: 'normal-hume-pipes',
        code: 'PRODUCT 01',
        name: 'Normal Hume Pipes',
        image: assetUrl('assets/products/normal-hume-pipes.jpg'),
        shortDesc: 'Concrete pipes manufactured for drainage and infrastructure applications.',
        application: 'Stormwater drainage, roadside culverts, and civil infrastructure networks.',
        jointType: 'Plain / Flush Ended Cylindrical Profile',
    },
    {
        id: 'spigot-socket-pipes',
        code: 'PRODUCT 02',
        name: 'Spigot & Socket Pipes',
        image: assetUrl('assets/products/spigot-socket-pipes.jpg'),
        shortDesc: 'RCC pipe solutions featuring spigot and socket joint configurations.',
        application: 'Expressway storm drains, trunk pipelines, and underground culvert crossings.',
        jointType: 'Precision Bell Socket & Spigot Joint',
    },
    {
        id: 'interlocking-pipes',
        code: 'PRODUCT 03',
        name: 'Interlocking Pipes',
        image: assetUrl('assets/products/interlocking-pipes.jpg'),
        shortDesc: 'Interlocking concrete pipe solutions for infrastructure requirements.',
        application: 'Aligned underground conduits, deep trenches, and highway cross-drainage.',
        jointType: 'Interlocking Tongue-and-Groove Wall',
    },
    {
        id: 'collar-joint-pipes',
        code: 'PRODUCT 04',
        name: 'Collar Joint Pipes',
        image: assetUrl('assets/products/collar-joint-pipes.jpg'),
        shortDesc: 'Concrete pipes with collar joints where required.',
        application: 'Highway culverts, irrigation crossings, and industrial estate drainage networks.',
        jointType: 'External Precast Concrete Collar Sleeve',
    },
    {
        id: 'rcc-well-rings',
        code: 'PRODUCT 05',
        name: 'RCC Well Rings',
        image: assetUrl('assets/products/rcc-well-rings.jpg'),
        shortDesc: 'Precast RCC well rings for construction applications.',
        application: 'Inspection chambers, well construction, rainwater harvesting pits, and sumps.',
        jointType: 'Modular Stackable Precast Rings',
    },
    {
        id: 'precast-cement-blocks',
        code: 'PRODUCT 06',
        name: 'Precast Cement Blocks',
        image: assetUrl('assets/products/precast-cement-blocks.jpg'),
        shortDesc: 'Reliable precast concrete blocks for construction applications.',
        application: 'Retaining walls, industrial perimeter works, and heavy civil construction.',
        jointType: 'Modular Precast Concrete Masonry Blocks',
    },
    {
        id: 'precast-slabs',
        code: 'PRODUCT 07',
        name: 'Precast Slabs',
        image: assetUrl('assets/products/precast-slabs.jpg'),
        shortDesc: 'Precast cement slabs for infrastructure and construction requirements.',
        application: 'Drainage trench covers, utility corridor decking, and civil infrastructure slabs.',
        jointType: 'Reinforced Precast Structural Slab Units',
    },
];

export const MANUFACTURING_STEPS = [
    {
        step: '01',
        title: 'Raw Material Preparation',
        detail: 'Graded aggregates, river sand, and cement proportioned cleanly for structural precast concrete.',
    },
    {
        step: '02',
        title: 'Concrete Mixing',
        detail: 'Controlled concrete batching and mixing for uniform density and reliable workability.',
    },
    {
        step: '03',
        title: 'Reinforcement Steel Cage Preparation',
        detail: 'Precision steel reinforcement cages formed to support heavy infrastructure load requirements.',
    },
    {
        step: '04',
        title: 'Concrete Pipe Spinning & Moulding',
        detail: 'Centrifugal spinning compacts concrete tightly inside steel moulds for a dense, smooth bore.',
    },
    {
        step: '05',
        title: 'Curing Process',
        detail: 'Controlled hydration and curing develop consistent structural strength and durability.',
    },
    {
        step: '06',
        title: 'Demoulding',
        detail: 'Careful mould separation preserves clean cylindrical edges, sockets, and spigot profiles.',
    },
    {
        step: '07',
        title: 'Quality Inspection',
        detail: 'Process-level checks backed by Bureau Veritas Certifications and 30+ years of expertise.',
    },
];

export const COMPANY_CONTENT = {
    headline: 'THREE DECADES. ONE COMMITMENT TO QUALITY.',
    paragraphs: [
        'PRV Spun Pipe is a trusted manufacturer and supplier of quality Concrete Drainage Pipes, Concrete Spun Pipes, Hume Pipe, RCC Pipes and Infrastructure Products, with over 30 years of industry experience.',
        'We serve customers across Tamil Nadu, Andhra Pradesh, Kerala and Karnataka, catering to civil construction and major infrastructure projects.',
        'Our commitment to quality is supported by Bureau Veritas Certifications. With three decades of expertise and a strong track record in the industry, PRV Spun Pipe is committed to providing high-quality RCC Pipe solutions for demanding construction and infrastructure projects.',
    ],
};

export const INFRASTRUCTURE_SECTORS = [
    {
        id: 'expressways',
        title: 'Expressways',
        subtitle: 'Multi-Lane Stormwater & Culvert Corridors',
        image: assetUrl('assets/images/infra-expressway.jpg'),
        description: 'Heavy-duty RCC drainage lines built to handle monsoon runoff beneath high-speed expressways.',
    },
    {
        id: 'highways',
        title: 'Highways',
        subtitle: 'NHAI & State Highway Infrastructure',
        image: assetUrl('assets/images/infra-highway.jpg'),
        description: 'Load-bearing Hume pipes and collar-jointed culverts supporting national highway networks.',
    },
    {
        id: 'logistics-parks',
        title: 'Logistics Parks',
        subtitle: 'Freight Hubs & Warehouse Yard Drainage',
        image: assetUrl('assets/images/infra-logistics.jpg'),
        description: 'Large-diameter concrete drainage networks engineered for heavy freight and container yards.',
    },
    {
        id: 'ports',
        title: 'Ports',
        subtitle: 'Coastal Terminal & Cargo Apron Works',
        image: assetUrl('assets/images/infra-port.jpg'),
        description: 'Dense centrifugally spun RCC pipes built for coastal infrastructure and maritime cargo aprons.',
    },
    {
        id: 'real-estate',
        title: 'Real Estate Projects',
        subtitle: 'Townships & Commercial Developments',
        image: assetUrl('assets/images/infra-realestate.jpg'),
        description: 'Spigot-and-socket pipelines, precast well rings, and trench cover slabs for urban civil networks.',
    },
    {
        id: 'sidcos',
        title: 'SIDCOs',
        subtitle: 'Industrial Estate Road Drainage',
        image: assetUrl('assets/images/infra-sidco.jpg'),
        description: 'Reliable stormwater drainage conduits supporting small and medium industrial estate roads.',
    },
    {
        id: 'sipcots',
        title: 'SIPCOTs',
        subtitle: 'Large-Scale Industrial Park Corridors',
        image: assetUrl('assets/images/infra-sipcot.jpg'),
        description: 'High-capacity reinforced concrete drainage systems across major industrial utility corridors.',
    },
    {
        id: 'airports',
        title: 'Airports',
        subtitle: 'Airfield Apron & Perimeter Drainage',
        image: assetUrl('assets/images/infra-airport.jpg'),
        description: 'Reinforced concrete pipes and precast drainage chambers suited for aviation infrastructure.',
    },
];

export const STATS = [
    {
        value: 30,
        suffix: '+',
        label: 'YEARS',
        description: 'Industry experience in concrete drainage pipes and precast infrastructure solutions.',
    },
    {
        value: null,
        display: '7+',
        label: 'MULTIPLE PRODUCT VARIETIES',
        description: 'Comprehensive RCC spun pipes, Hume pipes, well rings, cement blocks, and precast slabs.',
    },
    {
        value: 4,
        suffix: '',
        label: 'SOUTH INDIAN STATES',
        description: 'Serving civil and infrastructure projects across Tamil Nadu, Andhra Pradesh, Kerala & Karnataka.',
    },
    {
        value: null,
        display: 'BV',
        label: 'CERTIFIED QUALITY COMMITMENT',
        description: 'Supported by Bureau Veritas Certifications and rigorous process-level inspection.',
    },
];

export const QUALITY_HIGHLIGHTS = [
    'Over 30 years of industry experience in RCC pipe manufacturing',
    'Multiple RCC cement pipe varieties & precast infrastructure products',
    'Supported by Bureau Veritas Certifications for consistent quality',
    'Supplied across Civil, NHAI, PWD & major infrastructure projects',
];
