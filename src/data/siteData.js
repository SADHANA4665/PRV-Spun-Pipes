import { assetUrl } from '../utils/assetUrl';

export const SITE_CONFIG = {
    companyName: 'PRV Spun Pipe',
    tagline: 'Strength that Lasts Generations',
    logoSrc: assetUrl('assets/logo-prv.png'),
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
    { label: 'Manufacturing', href: '#manufacturing' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'Quality', href: '#quality' },
    { label: 'Contact Us', href: '#contact' },
];

export const HERO_CAMERA_STAGES = [
    {
        id: 0,
        label: '01 · Facility Overview',
        headline: 'ENGINEERED FOR STRENGTH.',
        caption: 'Full-scale precast RCC concrete pipe manufacturing plant & storage yard.',
    },
    {
        id: 1,
        label: '02 · Plant Entrance',
        headline: 'ENGINEERED FOR STRENGTH.',
        caption: 'Dedicated heavy-vehicle gateway & operational factory infrastructure.',
    },
    {
        id: 2,
        label: '03 · Industrial Corridor',
        headline: 'BUILT TO CARRY THE FUTURE.',
        caption: 'Wide asphalt logistics corridor connecting batching, spinning & dispatch.',
    },
    {
        id: 3,
        label: '04 · Heavy Fleet & Yard',
        headline: 'BUILT TO CARRY THE FUTURE.',
        caption: 'Flatbed pipe haulers, excavators & forklifts moving materials safely.',
    },
    {
        id: 4,
        label: '05 · Pipe Opening Approach',
        headline: '30 YEARS OF ENGINEERING TRUST.',
        caption: 'Approaching the monumental spun concrete pipe opening in the factory yard.',
    },
    {
        id: 5,
        label: '06 · Inside the RCC Pipe',
        headline: '30 YEARS OF ENGINEERING TRUST.',
        caption: 'Travelling inside the thick-walled, centrifugally spun reinforced concrete bore.',
    },
    {
        id: 6,
        label: '07 · Pipe Exit & Engineers',
        headline: 'POWERING INFRASTRUCTURE.',
        caption: 'Emerging past PPE-equipped engineers inspecting precast pipe dimensions.',
    },
    {
        id: 7,
        label: '08 · Overhead Gantry Crane',
        headline: 'POWERING INFRASTRUCTURE.',
        caption: 'Heavy-duty gantry hoisting systems managing high-tonnage precast units.',
    },
    {
        id: 8,
        label: '09 · Built to Last',
        headline: 'CONNECTING PROGRESS.',
        caption: 'Transitioning into 30+ years of South Indian infrastructure leadership.',
    },
];

export const HIGHWAY_STAGES = [
    {
        id: 0,
        title: 'Multi-Lane Expressway Surface',
        detail: 'Heavy commercial freight, passenger vehicles, crash barriers and stormwater shoulders above grade.',
    },
    {
        id: 1,
        title: 'Sub-Surface Cutaway Transition',
        detail: 'Descending beneath the asphalt wearing course, granular sub-base and compacted embankment layers.',
    },
    {
        id: 2,
        title: 'Underground RCC Drainage Corridor',
        detail: 'Thick-walled reinforced concrete pipes seated on engineered concrete bedding foundations.',
    },
    {
        id: 3,
        title: 'Joints, Chambers & Stormwater Flow',
        detail: 'Sealed pipe joints feeding precast inspection chambers for uninterrupted highway drainage.',
    },
];

export const PRODUCTS = [
    {
        id: 'normal-hume-pipes',
        code: 'PRODUCT 01',
        name: 'Normal Hume Pipes',
        image: assetUrl('assets/products/normal-hume-pipes.jpg'),
        shortDesc: 'RCC pipes for drainage, stormwater and infrastructure with dense spun concrete walls.',
        application: 'Roadside stormwater drains, cross-drainage culverts, and municipal sewerage lines.',
        jointType: 'Flush / Plain Ended Cylindrical Profile',
        specs: ['Centrifugal Spun RCC', 'Smooth Dense Inner Bore', 'High Crushing Load Resistance'],
    },
    {
        id: 'spigot-socket-pipes',
        code: 'PRODUCT 02',
        name: 'Spigot & Socket Pipes',
        image: assetUrl('assets/products/spigot-socket-pipes.jpg'),
        shortDesc: 'RCC pipes with bell and spigot ends for strong, leak-proof underground joints.',
        application: 'Expressway storm drains, trunk sewer mains, and leak-resistant underground lines.',
        jointType: 'Bell Socket & Spigot Tongue with Gasket Seat',
        specs: ['Integrated Bell Socket', 'Precision Spigot End', 'Elastomeric Gasket Ready'],
    },
    {
        id: 'interlocking-pipes',
        code: 'PRODUCT 03',
        name: 'Interlocking Pipes',
        image: assetUrl('assets/products/interlocking-pipes.jpg'),
        shortDesc: 'Pipes with interlocking joint arrangement for rapid, rigid axial alignment.',
        application: 'Deep trenches, jacking sections, and heavy-traffic highway drainage corridors.',
        jointType: 'Ogee Tongue-and-Groove Interlocking Wall',
        specs: ['Self-Centering Interlock', 'Flush Outer Diameter', 'Shear-Resistant Joint'],
    },
    {
        id: 'collar-joint-pipes',
        code: 'PRODUCT 04',
        name: 'Collar Joint Pipes',
        image: assetUrl('assets/products/collar-joint-pipes.jpg'),
        shortDesc: 'Separate precast concrete collars to connect RCC pipe sections securely.',
        application: 'NHAI highway culverts, PWD irrigation crossings, and industrial estate storm networks.',
        jointType: 'External Precast Concrete Collar Sleeve',
        specs: ['Detached RCC Collar Ring', 'High Joint Flexibility', 'Rapid Field Installation'],
    },
    {
        id: 'rcc-well-rings',
        code: 'PRODUCT 05',
        name: 'RCC Well Rings',
        image: assetUrl('assets/products/rcc-well-rings.jpg'),
        shortDesc: 'Factory-made circular precast concrete rings used in wells and underground chambers.',
        application: 'Inspection manholes, rainwater harvesting pits, percolation wells, and pump sumps.',
        jointType: 'Vertical Stackable Tongue-and-Rim Rings',
        specs: ['Modular Vertical Stacking', 'Integrated Lifting Recesses', 'High Hoop Compression Strength'],
    },
    {
        id: 'precast-cement-blocks',
        code: 'PRODUCT 06',
        name: 'Precast Cement Blocks',
        image: assetUrl('assets/products/precast-cement-blocks.jpg'),
        shortDesc: 'Factory-made high-density concrete blocks for heavy civil and masonry applications.',
        application: 'Industrial boundary walls, drainage chamber walls, and heavy civil retaining works.',
        jointType: 'Precision Chamfered Modular Blocks',
        specs: ['High Compressive Density', 'Uniform Dimensional Tolerance', 'Weather-Resistant Finish'],
    },
    {
        id: 'precast-slabs',
        code: 'PRODUCT 07',
        name: 'Precast Slabs',
        image: assetUrl('assets/products/precast-slabs.jpg'),
        shortDesc: 'Ready-made reinforced precast concrete slabs engineered for trench and infrastructure use.',
        application: 'Stormwater drain covers, utility trench decking, and industrial yard access slabs.',
        jointType: 'Rebated Structural Deck Slab with Lifting Anchors',
        specs: ['Heavy Axle Load Rated', 'Recessed Steel Lifting Hooks', 'Reinforced Ribbed Edge'],
    },
];

export const MANUFACTURING_STEPS = [
    {
        step: '01',
        title: 'Raw Material Preparation',
        detail: 'Graded crushed aggregates, washed river sand, and Portland cement batched in automated hoppers.',
        cameraPos: [-16, 4.2, 8],
        cameraTarget: [-18, 2.2, 0],
    },
    {
        step: '02',
        title: 'Concrete Mixing',
        detail: 'High-shear industrial concrete mixers achieve uniform water-cement consistency for dense compaction.',
        cameraPos: [-10, 3.8, 7.5],
        cameraTarget: [-12, 2.2, 0],
    },
    {
        step: '03',
        title: 'Reinforcement Steel Cage Preparation',
        detail: 'Helical high-tensile steel wire spirals welded over longitudinal rebar rods to match structural load classes.',
        cameraPos: [-4, 3.4, 7.2],
        cameraTarget: [-6, 1.8, 0],
    },
    {
        step: '04',
        title: 'Concrete Pipe Spinning & Moulding',
        detail: 'Centrifugal spinning presses concrete tightly against steel moulds, expelling excess air for high density.',
        cameraPos: [2, 3.2, 7.2],
        cameraTarget: [0, 1.8, 0],
    },
    {
        step: '05',
        title: 'Curing Process',
        detail: 'Controlled moisture and steam curing develops full structural concrete hydration and surface hardness.',
        cameraPos: [8, 3.4, 7.5],
        cameraTarget: [6, 1.8, 0],
    },
    {
        step: '06',
        title: 'Demoulding',
        detail: 'Precision overhead hoists separate bolted steel moulds cleanly without disturbing cured edges or sockets.',
        cameraPos: [14, 4.0, 7.8],
        cameraTarget: [12, 2.2, 0],
    },
    {
        step: '07',
        title: 'Quality Inspection',
        detail: 'PPE-equipped engineers check wall thickness, joint tolerances, internal bore finish, and structural integrity.',
        cameraPos: [20, 3.2, 7.0],
        cameraTarget: [18, 1.7, 0],
    },
];

export const COMPANY_CONTENT = {
    headline: 'THREE DECADES OF ENGINEERING TRUST.',
    paragraphs: [
        'PRV Spun Pipe is a trusted manufacturer and supplier of quality Concrete Drainage Pipes, Concrete Spun Pipes, Hume Pipe, RCC Pipes and Infrastructure Products, with over 30 years of industry experience. We serve customers across Tamil Nadu, Andhra Pradesh, Kerala, and Karnataka, catering to civil construction and major infrastructure projects.',
        'Our products have been supplied for Civil Projects, NHAI Projects, Public Works Department (PWD) Projects and other infrastructure developments. Our commitment to quality is supported by Bureau Veritas Certifications. With 3 decades of expertise and a strong track record in the industry, PRV Spun Pipe is committed to providing high quality RCC Pipe solutions for demanding construction and infrastructure projects.',
    ],
};

export const INFRASTRUCTURE_SECTORS = [
    {
        id: 'expressways',
        title: 'Expressways',
        subtitle: 'High-speed multi-lane drainage & cross-culvert corridors',
        image: assetUrl('assets/images/infra-expressway.jpg'),
        description: 'Heavy-duty RCC drainage lines engineered to handle intense monsoon runoff beneath high-speed expressways.',
    },
    {
        id: 'highways',
        title: 'Highways',
        subtitle: 'NHAI & State Highway carriageway infrastructure',
        image: assetUrl('assets/images/infra-highway.jpg'),
        description: 'Load-bearing Hume pipes and collar-jointed culverts built for continuous heavy freight traffic.',
    },
    {
        id: 'logistics-parks',
        title: 'Logistics Parks',
        subtitle: 'Freight hubs & industrial pavement drainage',
        image: assetUrl('assets/images/infra-logistics.jpg'),
        description: 'Large-diameter concrete drainage networks supporting high-axle-load container yards and warehouse hubs.',
    },
    {
        id: 'ports',
        title: 'Ports',
        subtitle: 'Coastal terminal & maritime yard stormwater works',
        image: assetUrl('assets/images/infra-port.jpg'),
        description: 'Dense centrifugally spun RCC pipes built for coastal durability and heavy port cargo handling areas.',
    },
    {
        id: 'real-estate',
        title: 'Real Estate Projects',
        subtitle: 'Integrated townships & commercial developments',
        image: assetUrl('assets/images/infra-realestate.jpg'),
        description: 'Spigot-and-socket pipelines, precast well rings, and trench cover slabs for urban civil networks.',
    },
    {
        id: 'sidcos',
        title: 'SIDCOs',
        subtitle: 'Small & medium industrial estate infrastructure',
        image: assetUrl('assets/images/infra-sidco.jpg'),
        description: 'Reliable stormwater drainage and culvert conduits supporting regional industrial estate roads.',
    },
    {
        id: 'sipcots',
        title: 'SIPCOTs',
        subtitle: 'Large-scale industrial parks & utility corridors',
        image: assetUrl('assets/images/infra-sipcot.jpg'),
        description: 'High-capacity reinforced concrete drainage systems across major manufacturing and utility corridors.',
    },
    {
        id: 'airports',
        title: 'Airports',
        subtitle: 'Airfield apron, taxiway & perimeter drainage',
        image: assetUrl('assets/images/infra-airport.jpg'),
        description: 'High-load-class RCC pipes and precast drainage chambers engineered for critical aviation infrastructure.',
    },
];

export const STATS = [
    {
        value: 30,
        suffix: '+',
        label: 'YEARS',
        description: 'Industry experience in concrete pipe manufacturing and precast infrastructure solutions.',
    },
    {
        value: 4,
        suffix: '',
        label: 'STATES',
        description: 'Serving civil and infrastructure projects across Tamil Nadu, Andhra Pradesh, Kerala and Karnataka.',
    },
    {
        value: 7,
        suffix: '+',
        label: 'MULTIPLE PRODUCTS',
        description: 'RCC drainage pipes, Hume pipes, spigot-socket, interlocking, collar joint, well rings, blocks & slabs.',
    },
    {
        value: null,
        display: 'BV',
        label: 'QUALITY COMMITMENT',
        description: 'Supported by Bureau Veritas Certifications and rigorous process-level engineering inspection.',
    },
];

export const QUALITY_HIGHLIGHTS = [
    'Over 30 years of experience in RCC and precast concrete manufacturing',
    'Dedicated RCC pipe manufacturing expertise across 7 core precast product lines',
    'Multiple precast product varieties tailored for drainage, culverts, and chambers',
    'Quality commitment supported by Bureau Veritas Certifications',
    'Infrastructure-focused solutions for Civil, NHAI, and PWD projects',
];
