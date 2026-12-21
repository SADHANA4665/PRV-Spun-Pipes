import { assetUrl } from '../utils/assetUrl';

export const SITE_CONFIG = {
    companyName: 'PRV SPUN PIPE',
    tagline: 'ENGINEERING STRENGTH FOR TOMORROW.',
    logoSrc: assetUrl('assets/logo-prv.png'),
    heroVideoSrc: assetUrl('assets/videos/hero-industrial.mp4'),
    heroPosterSrc: assetUrl('assets/images/factory-yard.jpg'),
    logisticsVideoSrc: assetUrl('assets/videos/logistics-supply.mp4'),
    logisticsPosterSrc: assetUrl('assets/images/logistics-poster.jpg'),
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
        detail: "High-speed Indian expressways depend on engineered sub-surface drainage before a single lane carries traffic.",
    },
    {
        id: 1,
        tag: 'STAGE 02 · SUB-SURFACE EXCAVATION',
        headline: 'COMPACTED EARTH & AGGREGATE BED.',
        detail: 'Deep trench excavation and graded aggregate bedding prepare a stable structural cradle beneath the carriageway.',
    },
    {
        id: 2,
        tag: 'STAGE 03 · HEAVY CRANE & RCC PIPE HOISTING',
        headline: 'BUILT TO CARRY THE FUTURE.',
        detail: 'Thick-walled PRV spun concrete pipes are hoisted directly from flatbed haulers into the underground alignment.',
    },
    {
        id: 3,
        tag: 'STAGE 04 · PRECISION PIPE JOINTING',
        headline: 'SEALED STRUCTURAL ALIGNMENT.',
        detail: 'Precision spigot-and-socket RCC pipe sections interlock cleanly along the engineered stone bedding layer.',
    },
    {
        id: 4,
        tag: 'STAGE 05 · ACTIVE CROSS-DRAINAGE',
        headline: 'HIGHWAY TRAFFIC ABOVE. STRENGTH BELOW.',
        detail: 'Interconnected PRV concrete drainage lines channel stormwater safely beneath continuous freight and passenger traffic.',
    },
    {
        id: 5,
        tag: 'STAGE 06 · PRV SPUN PIPES',
        headline: 'QUALITY CONCRETE SOLUTIONS. BUILT FOR GENERATIONS.',
        detail: '30+ years of trusted RCC pipe engineering supporting landmark highways and infrastructure across South India.',
        isFinalReveal: true,
    },
];

export const PRODUCTS = [
    {
        id: 'normal-hume-pipes',
        code: 'PRODUCT 01',
        name: 'Normal Hume Pipes',
        image: assetUrl('assets/normal-hume-pipe.png'),
        render3d: null,
        shortDesc: 'Concrete pipes manufactured for drainage and infrastructure applications.',
        application: 'Stormwater drainage, roadside culverts, and civil infrastructure networks.',
        jointType: 'Plain / Flush Ended Cylindrical Profile',
    },
    {
        id: 'spigot-socket-pipes',
        code: 'PRODUCT 02',
        name: 'Spigot & Socket Pipes',
        image: assetUrl('assets/spigot-socket-pipe.png'),
        render3d: null,
        shortDesc: 'RCC pipe solutions featuring spigot and socket joint configurations.',
        application: 'Expressway storm drains, trunk pipelines, and underground culvert crossings.',
        jointType: 'Precision Bell Socket & Spigot Joint',
    },
    {
        id: 'interlocking-pipes',
        code: 'PRODUCT 03',
        name: 'Interlocking Pipes',
        image: assetUrl('assets/interlocking-pipe.png'),
        render3d: null,
        shortDesc: 'Interlocking concrete pipe solutions for infrastructure requirements.',
        application: 'Aligned underground conduits, deep trenches, and highway cross-drainage.',
        jointType: 'Interlocking Tongue-and-Groove Wall',
    },
    {
        id: 'collar-joint-pipes',
        code: 'PRODUCT 04',
        name: 'Collar Joint Pipes',
        image: assetUrl('assets/collar-joint-pipe.png'),
        render3d: null,
        shortDesc: 'Concrete pipes with collar joints where required.',
        application: 'Highway culverts, irrigation crossings, and industrial estate drainage networks.',
        jointType: 'External Precast Concrete Collar Sleeve',
    },
    {
        id: 'rcc-well-rings',
        code: 'PRODUCT 05',
        name: 'RCC Well Rings',
        image: assetUrl('assets/rcc-well-rings.png'),
        render3d: null,
        shortDesc: 'Precast RCC well rings for construction applications.',
        application: 'Inspection chambers, well construction, rainwater harvesting pits, and sumps.',
        jointType: 'Modular Stackable Precast Rings',
    },
    {
        id: 'precast-cement-blocks',
        code: 'PRODUCT 06',
        name: 'Precast Cement Blocks',
        image: assetUrl('assets/precast-cement-blocks.png'),
        render3d: null,
        shortDesc: 'Reliable precast concrete blocks for construction applications.',
        application: 'Retaining walls, industrial perimeter works, and heavy civil construction.',
        jointType: 'Modular Precast Concrete Masonry Blocks',
    },
    {
        id: 'precast-slabs',
        code: 'PRODUCT 07',
        name: 'Precast Slabs',
        image: assetUrl('assets/precast-slabs.png'),
        render3d: null,
        shortDesc: 'Precast cement slabs for infrastructure and construction requirements.',
        application: 'Drainage trench covers, utility corridor decking, and civil infrastructure slabs.',
        jointType: 'Reinforced Precast Structural Slab Units',
    },
];

export const MANUFACTURING_STANDARD_CLASSES = {
    heading: 'ENGINEERED TO MEET INDUSTRY STANDARDS',
    classesBadge: 'NP2 | NP3 | NP4',
    statement: 'PRV Spun Pipes manufactures NP2, NP3 and NP4 class pipes in accordance with IS 458:2003.',
    standardCode: 'IS 458:2003',
    backgroundImage: assetUrl('assets/underground-rcc-installation.png'),
    classes: [
        {
            code: 'NP2',
            title: 'NP2 Class RCC Pipes',
            image: assetUrl('assets/np2-rcc-pipe.png'),
            summary: 'Manufactured in accordance with IS 458:2003 for standard drainage and civil infrastructure works.',
        },
        {
            code: 'NP3',
            title: 'NP3 Class RCC Pipes',
            image: assetUrl('assets/np3-rcc-pipe.png'),
            summary: 'Manufactured in accordance with IS 458:2003 for demanding highway and heavy civil infrastructure requirements.',
        },
        {
            code: 'NP4',
            title: 'NP4 Class RCC Pipes',
            image: assetUrl('assets/np4-rcc-pipe.png'),
            summary: 'Manufactured in accordance with IS 458:2003 for high-load infrastructure and expressway culvert networks.',
        },
    ],
};

export const WHY_CHOOSE_PRV = {
    paragraph:
        'With over 30 years of experience in concrete infrastructure manufacturing, PRV Spun Pipes delivers reliable RCC pipe solutions for demanding infrastructure and construction projects. Serving Tamil Nadu, Andhra Pradesh, Kerala and Karnataka, we combine manufacturing expertise, quality-focused processes and dependable product solutions to support infrastructure development across South India.',
    highlights: [
        {
            num: '01',
            title: '30+ YEARS OF EXPERIENCE',
            detail: 'Over three decades of experience in concrete pipe manufacturing and infrastructure solutions.',
        },
        {
            num: '02',
            title: 'QUALITY-FOCUSED MANUFACTURING',
            detail: 'Manufacturing concrete products with attention to material quality, consistency and applicable industry standards.',
        },
        {
            num: '03',
            title: 'FOUR-STATE PRESENCE',
            detail: 'Supporting infrastructure and construction requirements across Tamil Nadu, Andhra Pradesh, Kerala and Karnataka.',
        },
        {
            num: '04',
            title: 'INFRASTRUCTURE SOLUTIONS',
            detail: 'Serving highways, expressways, drainage networks, logistics parks, industrial developments and other infrastructure projects.',
        },
    ],
};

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
        value: 7,
        suffix: '+',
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
