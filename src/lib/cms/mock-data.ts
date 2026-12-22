import type {
  ProcessStep,
  Project,
  Service,
  SiteSettings,
  TeamMember,
} from "@/types/cms";

export const SITE_SETTINGS: SiteSettings = {
  companyName: "Nirbhaya Geotech Engineering Company Pvt. Ltd.",
  shortName: "Nirbhaya Geotech",
  tagline: "Engineering · Architecture · Construction Consultancy",
  description:
    "An integrated engineering and design practice based in Birtamode-4, Jhapa. We deliver soil testing and reporting, structural analysis of concrete and steel structures, architectural planning, interior and exterior 3D design, urban planning with DPR, estimating and costing, property valuation, surveying and construction supervision across eastern Nepal.",
  registrationNote:
    "Registered Private Limited Company • Established 2020 • Birtamode-4, Jhapa, Nepal",
  address: {
    line1: "Birtamode-4",
    city: "Jhapa",
    country: "Nepal",
  },
  contact: {
    phonePrimary: "+977-9852667899",
    email: "nirbhaya.geotech@gmail.com",
    officeHours: "Sun – Fri: 09:00 AM – 06:00 PM NPT",
  },
  heroStats: [
    { value: "2020", label: "Practice Established" },
    { value: "9", label: "Integrated Services" },
    { value: "8+", label: "Years Professional Practice" },
    { value: "3D", label: "Design & Visualization" },
  ],
  standards: [
    {
      code: "NBC 105:2020",
      authority: "Nepal Building Code",
      scope: "Seismic Design, Structural Safety & Site Classification",
    },
    {
      code: "IS 456 / IS 800",
      authority: "Bureau of Indian Standards",
      scope: "Reinforced Concrete & Steel Structural Design",
    },
    {
      code: "IS 2720 / ASTM D1586",
      authority: "Soil Testing Standards",
      scope: "Soil Investigation, SPT Sampling & Laboratory Testing",
    },
    {
      code: "NEC / DUDBC",
      authority: "Nepal Engineering Council",
      scope: "Professional Practice, Building Permits & Valuation Norms",
    },
  ],
};

export const SERVICES: Service[] = [
  {
    id: "srv-01",
    index: "01",
    slug: "soil-testing-reporting",
    title: "Soil Testing and Reporting (माटो परीक्षण)",
    shortTitle: "Soil Testing",
    summary:
      "Field sampling, SPT borelogs, laboratory index and shear testing, and a clear, buildable soil report for foundations, roads and embankments.",
    description:
      "We combine site reconnaissance, field investigation and laboratory testing to establish the soil profile, bearing capacity and settlement behaviour beneath your project. Reports are written for practical use by architects, structural engineers, contractors and approving authorities — with foundation recommendations, safe bearing capacity and construction precautions stated plainly.",
    iconName: "soil",
    featured: true,
    standards: ["IS 1892", "IS 2131", "IS 2720", "ASTM D1586"],
    fieldMethods: [
      "Site reconnaissance, borehole layout and investigation planning",
      "Rotary / auger boreholes with Standard Penetration Testing (SPT) at prescribed intervals",
      "Disturbed and undisturbed sampling for laboratory testing",
      "Groundwater table monitoring and foundation excavation review",
      "Laboratory index, shear strength, consolidation, Proctor and CBR testing",
    ],
    deliverables: [
      "Borehole logs with strata descriptions, SPT N-values and groundwater levels",
      "Laboratory test certificates with grain size, Atterberg, shear and consolidation results",
      "Safe Bearing Capacity (SBC) and settlement recommendations for shallow and deep foundations",
      "Seismic site classification and liquefaction screening under NBC 105:2020",
    ],
    equipmentUsed: [
      "Rotary and auger drilling set with 63.5 kg automatic SPT hammer",
      "Digital triaxial shear apparatus and pneumatic consolidation oedometers",
      "Proctor compaction, CBR and direct shear test equipment",
      "Calibrated laboratory partners for specialised chemical and rock testing",
    ],
    idealFor: [
      "Residential, commercial and institutional buildings",
      "Roads, bridges, culverts and embankment works",
      "Foundation re-assessment and distress investigations",
    ],
    image: {
      url: "/images/service-lab.png",
      alt: "Soil testing laboratory with triaxial apparatus and prepared soil specimens",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "srv-02",
    index: "02",
    slug: "structural-analysis-concrete-steel",
    title: "Structural Analysis of Concrete and Steel Structures",
    shortTitle: "Structural Analysis",
    summary:
      "Computer-aided structural modelling, seismic analysis and member design for reinforced concrete and steel buildings, sheds and foundations.",
    description:
      "From single-family homes to multi-storey commercial buildings and industrial sheds, we model the complete structural system, apply the correct load combinations and design safe, economical members. Drawings are coordinated with architectural layouts, and we provide bar bending schedules and construction-stage notes that contractors can build from.",
    iconName: "structure",
    featured: true,
    standards: ["NBC 105:2020", "IS 456:2000", "IS 800:2007", "IS 13920"],
    fieldMethods: [
      "Structural framing and load-path review with the architectural layout",
      "3D modelling and seismic analysis in ETABS / STAAD.Pro",
      "Reinforced concrete and steel member design, detailing and optimisation",
      "Foundation sizing coordinated with the soil investigation report",
      "Existing-structure assessment, retrofitting and strengthening recommendations",
    ],
    deliverables: [
      "Structural analysis and design report with load combinations and assumptions",
      "Foundation, column, beam, slab and staircase drawings",
      "Reinforcement details and bar bending schedules",
      "Steel connection details and fabrication drawings for industrial works",
    ],
    equipmentUsed: [
      "ETABS, STAAD.Pro and SAFE structural analysis software",
      "AutoCAD for structural drafting and detailing",
      "NBC 105 and IS code design spreadsheets",
      "Site inspection and non-destructive testing coordination",
    ],
    idealFor: [
      "Multi-storey residential and commercial buildings",
      "Schools, hospitals and institutional buildings",
      "Industrial sheds, warehouses and steel structures",
    ],
    image: {
      url: "/images/projects/coffee-beans-commercial.jpg",
      alt: "Mixed-use commercial building with café and upper-floor residences",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-03",
    index: "03",
    slug: "rural-urban-planning-dpr",
    title: "Rural / Urban Planning and Development with DPR",
    shortTitle: "Planning & DPR",
    summary:
      "Land-use planning, settlement layouts, infrastructure planning and Detailed Project Reports (DPR) for public and private development.",
    description:
      "We prepare practical planning documents that connect land use, road networks, drainage, public facilities and phased investment. Our DPR work includes site assessment, demand analysis, layout options, cost estimates, implementation schedules and drawings suitable for municipal review, funding applications and tender packages.",
    iconName: "planning",
    featured: true,
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "DUDBC Guidelines", "DoR Standards"],
    fieldMethods: [
      "Socio-economic and land-use reconnaissance",
      "Topographic survey, base mapping and site suitability analysis",
      "Road, drainage, water-supply and public-space layout planning",
      "Phasing, implementation schedule and institutional arrangement",
      "DPR preparation with drawings, estimates and tender-ready documents",
    ],
    deliverables: [
      "Land-use and layout plans with area statements",
      "Infrastructure and utility network drawings",
      "Detailed Project Report with cost estimate and implementation schedule",
      "Presentation drawings and reports for municipal / funding approval",
    ],
    equipmentUsed: [
      "Total station and RTK GNSS survey equipment",
      "AutoCAD, QGIS and planning layout tools",
      "MS Excel-based cost and quantity models",
      "Report and presentation production suite",
    ],
    idealFor: [
      "Municipal and rural municipality planning projects",
      "Housing colonies, schools, health posts and market areas",
      "Tourism, hospitality and community infrastructure",
    ],
    image: {
      url: "/images/projects/resort-courtyard.jpg",
      alt: "Landscaped hospitality courtyard with dining pavilions and garden walkways",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-04",
    index: "04",
    slug: "construction-consulting-contracting",
    title: "Construction Consulting and Contracting",
    shortTitle: "Construction Consulting",
    summary:
      "End-to-end construction support: tender advice, site supervision, quality control, progress monitoring and contractor coordination.",
    description:
      "We stay involved after the drawings are approved. Our team supports clients through contractor selection, construction sequencing, material approvals, quality checks and measurement of work. The result is a project that follows the design intent, the approved budget and a realistic construction schedule.",
    iconName: "construction",
    featured: true,
    standards: ["NBC 105:2020", "IS 456:2000", "Public Procurement Norms", "DUDBC Norms"],
    fieldMethods: [
      "Tender documentation, contractor evaluation and construction planning",
      "Site supervision with stage-wise quality and safety checks",
      "Concrete, steel and masonry inspection with test coordination",
      "Measurement of work, progress reporting and payment certification",
      "Handover documentation, snag closure and as-built verification",
    ],
    deliverables: [
      "Construction supervision reports and site instruction records",
      "Material approval and quality test registers",
      "Monthly progress, measurement and payment statements",
      "Completion report with as-built drawings and handover checklist",
    ],
    equipmentUsed: [
      "Site inspection and measurement kits",
      "Concrete cube, slump and rebound testing coordination",
      "AutoCAD as-built drafting",
      "Project scheduling and cost tracking sheets",
    ],
    idealFor: [
      "Private residences and commercial buildings",
      "Institutional and municipal construction works",
      "Owners who need independent quality oversight",
    ],
    image: {
      url: "/images/projects/stone-timber-residence.jpg",
      alt: "Modern residence with stone-clad columns, timber accents and balcony",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-05",
    index: "05",
    slug: "architectural-drawing-planning",
    title:
      "Architectural Drawing and Planning of Every Kind of Construction Work",
    shortTitle: "Architecture & Planning",
    summary:
      "Concept-to-construction architectural drawings for buildings, bridges, roads, tunnels, hydropower stations and other civil works.",
    description:
      "We translate the client brief into a coordinated architectural design: site planning, floor layouts, elevations, sections, stair and toilet details, façade treatment and submission drawings. Our practice covers homes, commercial buildings, schools, healthcare facilities, hospitality projects and civil infrastructure, with drawings resolved for both approval and construction.",
    iconName: "architecture",
    featured: true,
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "IS 456:2000", "Accessibility Guidelines"],
    fieldMethods: [
      "Client brief, site study and zoning / setback review",
      "Concept options, massing and functional layout development",
      "Architectural drawings coordinated with structural and MEP requirements",
      "Façade, roof, staircase and accessibility detailing",
      "Municipal submission drawings and construction issue sets",
    ],
    deliverables: [
      "Site plan, floor plans, elevations and sections",
      "Working drawings for construction and finishes",
      "Municipal building-permit submission set",
      "Area statements, schedule of finishes and design notes",
    ],
    equipmentUsed: [
      "AutoCAD for architectural drafting",
      "SketchUp for massing and spatial studies",
      "Lumion for photorealistic architectural visualization",
      "Structural and service coordination with ETABS / STAAD models",
    ],
    idealFor: [
      "Residential houses, villas and apartment buildings",
      "Commercial, hospitality and institutional projects",
      "Bridges, roads, tunnels and hydropower-related civil works",
    ],
    image: {
      url: "/images/projects/contemporary-villa.jpg",
      alt: "Contemporary two-storey villa with timber accents and planted balconies",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-06",
    index: "06",
    slug: "interior-exterior-3d-design",
    title: "Interior and Exterior Designing with 3D Planning and Projection",
    shortTitle: "Interior & Exterior 3D",
    summary:
      "Interior layouts, façade design, photorealistic 3D renders, walkthroughs and material palettes that let clients see the project before it is built.",
    description:
      "Our visualization work goes beyond a pretty image. We test room layouts, furniture placement, lighting, façade materials and landscape treatment in three dimensions, then produce client-ready renders and presentation drawings. Changes are resolved on screen — before they become expensive site variations.",
    iconName: "interior",
    featured: true,
    standards: ["NBC 105:2020", "Accessibility Guidelines", "Manufacturer Material Standards"],
    fieldMethods: [
      "Interior space planning, furniture layout and circulation studies",
      "Exterior façade, roof and landscape material exploration",
      "3D modelling, camera composition and daylight / night lighting studies",
      "Photorealistic rendering and walkthrough production",
      "Finish schedules and material specification coordination",
    ],
    deliverables: [
      "Interior layout and furniture plans",
      "Photorealistic exterior and interior renders",
      "Façade material and colour palette boards",
      "Walkthrough video and client presentation set",
    ],
    equipmentUsed: [
      "SketchUp for 3D modelling",
      "Lumion for rendering, lighting and walkthroughs",
      "AutoCAD for interior and façade drawings",
      "Material sample and finish coordination",
    ],
    idealFor: [
      "Homes, villas and apartment interiors",
      "Cafés, restaurants, offices and retail spaces",
      "Client approvals and pre-construction design presentations",
    ],
    image: {
      url: "/images/projects/luxury-rooftop-villa.jpg",
      alt: "Luxury four-storey residence with rooftop terrace and illuminated façade",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-07",
    index: "07",
    slug: "estimating-costing",
    title: "Estimating and Costing",
    shortTitle: "Estimating & Costing",
    summary:
      "Quantity take-off, rate analysis, BOQ preparation, cost plans and tender documents that keep projects financially predictable.",
    description:
      "We measure the design, break it into buildable quantities and price it against current local rates. Whether you need a quick budget check, a detailed BOQ for tendering or a stage-wise cash-flow plan, the output is transparent, itemised and easy to compare between contractors.",
    iconName: "estimate",
    featured: true,
    standards: ["DUDBC Norms", "District Rate Schedules", "IS 1200 Measurement", "Public Procurement Norms"],
    fieldMethods: [
      "Drawing review and quantity take-off by trade",
      "Rate analysis using current district rates and market quotations",
      "BOQ structuring, contingency and escalation planning",
      "Tender comparison and contractor negotiation support",
      "Stage-wise cash-flow and cost monitoring",
    ],
    deliverables: [
      "Itemised Bill of Quantities (BOQ) with units and rates",
      "Rate analysis sheets and material quantity summaries",
      "Abstract of cost and project budget",
      "Tender comparison and cost monitoring templates",
    ],
    equipmentUsed: [
      "AutoCAD quantity extraction",
      "MS Excel estimating and rate-analysis workbooks",
      "Current district rate schedules",
      "Cost tracking and progress dashboards",
    ],
    idealFor: [
      "Owners planning a new house or commercial building",
      "Contractors preparing tender submissions",
      "Institutions and municipalities requiring budget estimates",
    ],
    image: {
      url: "/images/projects/urban-infill-residence.jpg",
      alt: "Slender urban residence with stacked balconies and planted entrance",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-08",
    index: "08",
    slug: "property-valuation",
    title: "Property Valuation",
    shortTitle: "Property Valuation",
    summary:
      "Independent valuation reports for residential, commercial, industrial and institutional property — for banks, courts, taxation and insurance.",
    description:
      "We inspect the property, verify ownership and physical condition, analyse comparable transactions and apply the appropriate valuation approach. Reports are structured for the intended use — bank lending, legal disputes, taxation, insurance or sale/purchase decisions — with photographs, measurement notes and clear assumptions.",
    iconName: "valuation",
    featured: true,
    standards: ["Nepal Valuation Standards", "NRB Directives", "NEC Practice Guidelines", "Municipal Tax Norms"],
    fieldMethods: [
      "Physical inspection, measurement and condition assessment",
      "Ownership document review and land-use verification",
      "Market, income and replacement-cost analysis",
      "Comparable transaction research and adjustment",
      "Report preparation for the intended financial or legal purpose",
    ],
    deliverables: [
      "Signed and stamped valuation report",
      "Property measurement and inspection notes",
      "Photographic record and location sketch",
      "Market value, forced-sale value and assumptions",
    ],
    equipmentUsed: [
      "Laser distance meter and measuring tapes",
      "Total station / RTK GNSS for large sites",
      "Digital photography and property documentation kit",
      "Valuation and comparable-sales databases",
    ],
    idealFor: [
      "Bank loan, mortgage and collateral valuation",
      "Court, taxation and insurance purposes",
      "Sale, purchase and investment due diligence",
    ],
    image: {
      url: "/images/projects/modern-residence-dusk.jpg",
      alt: "Modern three-storey residence illuminated at dusk",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "srv-09",
    index: "09",
    slug: "surveying",
    title: "Surveying",
    shortTitle: "Surveying",
    summary:
      "Topographic, cadastral and engineering surveys using total station and RTK GNSS, from boundary verification to construction setting-out.",
    description:
      "Accurate survey data is the base of every good design. We capture site levels, boundaries, existing structures, roads and utilities, then deliver clean CAD drawings that architects and engineers can design on. During construction we provide setting-out and as-built checks to keep the work aligned with the approved drawings.",
    iconName: "survey",
    featured: true,
    standards: ["Survey Department Norms", "NEC Practice Guidelines", "Municipal Bylaws"],
    fieldMethods: [
      "Total station and RTK GNSS control establishment",
      "Topographic detail survey, levels, contours and cross-sections",
      "Cadastral boundary verification and plot subdivision support",
      "Building and road setting-out from approved drawings",
      "As-built survey and volume / earthwork measurement",
    ],
    deliverables: [
      "Topographic survey drawings with contours and spot levels",
      "Boundary and plot-layout plans",
      "Setting-out drawings and coordinates",
      "As-built drawings and earthwork quantity statements",
    ],
    equipmentUsed: [
      "Total station with 2-second angular accuracy",
      "RTK GNSS receiver and base / rover set",
      "AutoCAD and survey data processing software",
      "Automatic and dumpy levels for site control",
    ],
    idealFor: [
      "New building and campus planning",
      "Road, drainage and infrastructure alignment works",
      "Boundary disputes, subdivision and construction setting-out",
    ],
    image: {
      url: "/images/projects/modern-duplex-night.jpg",
      alt: "Modern duplex residence with layered exterior architectural lighting",
      width: 1920,
      height: 1080,
    },
  },
];

export const PROJECTS: Project[] = [
  {
    id: "prj-01",
    slug: "garden-courtyard-resort-cafe",
    title: "Garden Courtyard Resort & Café",
    client: "Private Hospitality Developer",
    location: "Birtamode, Jhapa",
    sector: "Hospitality",
    year: "2024",
    featured: true,
    scope: "Architecture · Landscape Design · 3D Visualization",
    services: [
      "Architectural Planning",
      "Exterior & Landscape 3D Design",
      "Construction Drawings",
    ],
    summary:
      "A low-rise hospitality destination organised around a landscaped courtyard, shaded dining decks and a central water feature.",
    challenge:
      "The client wanted a relaxed resort atmosphere while keeping public dining, kitchen service and guest circulation separate on a compact plot. The design also needed a strong arrival sequence that could be understood before construction.",
    methodology:
      "We prepared concept layouts, tested courtyard proportions and dining-pavilion placement, coordinated the structural grid, developed the roof and façade treatment, and produced photorealistic exterior views for client approval.",
    outcome:
      "A clear, buildable courtyard scheme with shaded dining areas, a landscaped water feature, dedicated service access and a distinctive arrival experience.",
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "IS 456:2000"],
    keyFindings: [
      { parameter: "Project Type", value: "Hospitality & Café" },
      { parameter: "Site Strategy", value: "Landscaped Central Courtyard" },
      { parameter: "Scope", value: "Concept to 3D Visualization" },
      { parameter: "Deliverables", value: "Architectural Drawings & Renders" },
    ],
    image: {
      url: "/images/projects/resort-courtyard.jpg",
      alt: "Garden courtyard resort with dining pavilions, brick paving and a central pond",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-02",
    slug: "modern-residence-at-dusk",
    title: "Modern Residence at Dusk",
    client: "Private Residential Client",
    location: "Birtamode, Jhapa",
    sector: "Residential",
    year: "2024",
    featured: false,
    scope: "Architectural Design · Exterior 3D Visualization",
    services: ["Architectural Planning", "Façade Design", "Exterior 3D Rendering"],
    summary:
      "A three-storey family home with a rooftop spiral stair, layered balconies and warm evening façade lighting.",
    challenge:
      "The narrow urban plot required privacy from the street while opening the main living spaces to daylight, cross-ventilation and a usable roof terrace.",
    methodology:
      "Massing studies established the balcony and terrace stack. We developed the façade material palette, planned the structural grid, and produced dusk renders to test lighting and privacy screens.",
    outcome:
      "A compact residence with a strong evening identity, protected balconies and clearly separated family, guest and service zones.",
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "IS 456:2000"],
    keyFindings: [
      { parameter: "Building Type", value: "Three-Storey Residence" },
      { parameter: "Site Condition", value: "Urban Infill Plot" },
      { parameter: "Façade", value: "Textured Plaster, Timber & Glass" },
      { parameter: "Output", value: "Architectural Drawings & Dusk Render" },
    ],
    image: {
      url: "/images/projects/modern-residence-dusk.jpg",
      alt: "Modern three-storey residence with spiral staircase and warm lighting at dusk",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-03",
    slug: "contemporary-villa-timber-accents",
    title: "Contemporary Villa with Timber Accents",
    client: "Private Residential Client",
    location: "Birtamode, Jhapa",
    sector: "Residential",
    year: "2023",
    featured: true,
    scope: "Architecture · Structural Design · 3D Visualization",
    services: [
      "Architectural Planning",
      "Structural Analysis",
      "Exterior 3D Visualization",
    ],
    summary:
      "A contemporary two-and-a-half-storey villa combining board-marked concrete, timber screens and planted balconies.",
    challenge:
      "The design needed a modern identity without losing the warmth of a family home, while keeping balconies and terraces usable through the monsoon season.",
    methodology:
      "We developed a simple structural grid, used a restrained palette of concrete, timber and glass, and tested balcony depths, shading and planting in 3D before finalizing the drawings.",
    outcome:
      "A calm, contemporary villa with deep shaded balconies, a planted roof edge and a façade that reads well from the street.",
    standards: ["NBC 105:2020", "IS 456:2000", "Municipal Building Bylaws"],
    keyFindings: [
      { parameter: "Building Type", value: "Two-and-a-Half Storey Villa" },
      { parameter: "Material Palette", value: "Concrete, Timber & Glass" },
      { parameter: "Outdoor Space", value: "Shaded Balconies & Roof Terrace" },
      { parameter: "Scope", value: "Architecture, Structure & 3D" },
    ],
    image: {
      url: "/images/projects/contemporary-villa.jpg",
      alt: "Contemporary villa with timber screens, concrete bands and planted balconies",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-04",
    slug: "stone-timber-family-residence",
    title: "Stone & Timber Family Residence",
    client: "Private Residential Client",
    location: "Birtamode, Jhapa",
    sector: "Residential",
    year: "2023",
    featured: false,
    scope: "Architectural Planning · Façade Design · 3D Visualization",
    services: ["Architectural Planning", "Façade Design", "3D Visualization"],
    summary:
      "A modern family house with stone-clad columns, warm timber panels and a sheltered first-floor balcony.",
    challenge:
      "A corner plot with tight setbacks required a compact footprint, controlled overlooking and a welcoming street presence.",
    methodology:
      "We planned the house around a central stair and family zone, used stone and timber to break up the mass, and produced exterior renders to resolve the corner façade and balcony privacy.",
    outcome:
      "A well-proportioned residence with a clearly defined entrance, sheltered outdoor space and a material palette that will weather well in the Terai climate.",
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "IS 456:2000"],
    keyFindings: [
      { parameter: "Building Type", value: "Family Residence" },
      { parameter: "Site Condition", value: "Corner Plot" },
      { parameter: "Façade", value: "Stone Cladding & Timber Panels" },
      { parameter: "Output", value: "Architectural & 3D Drawings" },
    ],
    image: {
      url: "/images/projects/stone-timber-residence.jpg",
      alt: "Modern family residence with stone columns, timber panels and balcony",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-05",
    slug: "contemporary-aesthetic-villa",
    title: "Contemporary Aesthetic Villa",
    client: "Mr. Alok Karki & Mrs. Pratibha Thapa",
    location: "Birtamode-5, Jhapa",
    sector: "Residential",
    year: "2024",
    featured: true,
    scope: "Architecture · Structural Design · Interior Planning · 3D Visualization",
    services: [
      "Architectural Planning",
      "Structural Analysis",
      "Interior Planning",
      "3D Visualization",
    ],
    summary:
      "A four-storey contemporary villa with a rooftop terrace, double-height entry and integrated garage.",
    challenge:
      "The brief called for a spacious family home, a dedicated garage and generous entertaining spaces on a plot with limited frontage. The design had to feel open without exposing the family areas to the street.",
    methodology:
      "We organised the house around a clear vertical circulation core, pushed the garage to the side, created a double-height entry and tested the façade, lighting and roof terrace in 3D.",
    outcome:
      "A four-storey villa with a confident street façade, a sheltered garage, generous family living areas and a usable rooftop terrace.",
    standards: ["NBC 105:2020", "IS 456:2000", "Municipal Building Bylaws"],
    keyFindings: [
      { parameter: "Building Type", value: "Four-Storey Villa" },
      { parameter: "Client", value: "Private Family Residence" },
      { parameter: "Key Spaces", value: "Garage, Double-Height Entry, Roof Terrace" },
      { parameter: "Scope", value: "Architecture, Structure, Interior & 3D" },
    ],
    image: {
      url: "/images/projects/luxury-rooftop-villa.jpg",
      alt: "Four-storey luxury villa with rooftop terrace, garage and illuminated façade",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-06",
    slug: "classical-white-villa",
    title: "Classical White Villa",
    client: "Private Residential Client",
    location: "Birtamode, Jhapa",
    sector: "Residential",
    year: "2023",
    featured: false,
    scope: "Architectural Design · Façade Detailing · 3D Visualization",
    services: ["Architectural Planning", "Façade Detailing", "3D Visualization"],
    summary:
      "A classical white residence with a columned portico, arched openings and a wrought-iron balcony.",
    challenge:
      "The client wanted a traditional classical character with modern room sizes, insulation and services. Ornament had to be proportionate and buildable with local craftsmen.",
    methodology:
      "We studied classical proportions, simplified the mouldings for local construction, coordinated the double-height entry and produced detailed façade renders and setting-out drawings.",
    outcome:
      "A refined classical residence with a bright, balanced façade, a shaded balcony and a clear hierarchy at the entrance.",
    standards: ["NBC 105:2020", "Municipal Building Bylaws", "IS 456:2000"],
    keyFindings: [
      { parameter: "Building Type", value: "Classical Residence" },
      { parameter: "Façade", value: "White Render, Columns & Arches" },
      { parameter: "Key Feature", value: "Wrought-Iron Balcony" },
      { parameter: "Scope", value: "Design & 3D Visualization" },
    ],
    image: {
      url: "/images/projects/classical-white-villa.jpg",
      alt: "Classical white villa with columned portico, arched windows and iron balcony",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-07",
    slug: "modern-duplex-feature-lighting",
    title: "Modern Duplex with Feature Lighting",
    client: "Private Residential Client",
    location: "Birtamode, Jhapa",
    sector: "Residential",
    year: "2024",
    featured: true,
    scope: "Architecture · Structural Coordination · Exterior Lighting · 3D Visualization",
    services: [
      "Architectural Planning",
      "Exterior Lighting Design",
      "3D Visualization",
    ],
    summary:
      "A duplex residence designed around a stone and timber façade, cantilevered balconies and layered architectural lighting.",
    challenge:
      "The duplex needed two distinct family units within one coherent house, with separate entries, privacy between floors and a strong evening presence.",
    methodology:
      "We separated the units vertically, planned independent access, expressed the party wall through stone cladding and developed a layered exterior lighting scheme tested in night renders.",
    outcome:
      "A duplex that reads as one composed building while giving each family independent access, outdoor space and privacy.",
    standards: ["NBC 105:2020", "IS 456:2000", "Municipal Building Bylaws"],
    keyFindings: [
      { parameter: "Building Type", value: "Duplex Residence" },
      { parameter: "Façade", value: "Stone, Textured Render & Timber" },
      { parameter: "Lighting", value: "Layered Exterior Scheme" },
      { parameter: "Scope", value: "Architecture & 3D Lighting Study" },
    ],
    image: {
      url: "/images/projects/modern-duplex-night.jpg",
      alt: "Modern duplex residence with stone and timber façade and exterior lighting",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-08",
    slug: "subedi-family-residence",
    title: "Subedi Family Residence",
    client: "Subedi Family",
    location: "Birtamod-2, Jhapa",
    sector: "Residential",
    year: "2023",
    featured: false,
    scope: "Architectural Design · Structural Analysis · 3D Visualization",
    services: [
      "Architectural Planning",
      "Structural Analysis",
      "Exterior 3D Visualization",
    ],
    summary:
      "A slender three-storey home planned for a tight urban lot, with stacked balconies and a planted entrance court.",
    challenge:
      "The narrow lot limited frontage and daylight. The family needed three bedrooms, a rental floor and parking without losing outdoor space.",
    methodology:
      "We used a narrow structural grid, stacked balconies for shade and depth, placed the stair to the side and used the front setback as a planted entry court.",
    outcome:
      "A compact, efficient home with a clear entrance, shaded outdoor rooms and flexible upper-floor use.",
    standards: ["NBC 105:2020", "IS 456:2000", "Municipal Building Bylaws"],
    keyFindings: [
      { parameter: "Building Type", value: "Three-Storey Residence" },
      { parameter: "Site Condition", value: "Narrow Urban Lot" },
      { parameter: "Key Feature", value: "Stacked Shaded Balconies" },
      { parameter: "Scope", value: "Architecture, Structure & 3D" },
    ],
    image: {
      url: "/images/projects/urban-infill-residence.jpg",
      alt: "Narrow modern residence with stacked balconies and planted entrance",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "prj-09",
    slug: "jaiswal-residence-mixed-use",
    title: "Jaiswal Residence — Residential cum Commercial Building",
    client: "Jaiswal Family",
    location: "Birtamod-5, Jhapa",
    sector: "Commercial",
    year: "2024",
    featured: true,
    scope: "Architecture · Structural Design · Interior & Exterior 3D · Construction Supervision",
    services: [
      "Architectural Planning",
      "Structural Analysis",
      "Interior & Exterior 3D Design",
      "Construction Supervision",
    ],
    summary:
      "A mixed-use building with a ground-floor café and bakery, upper-floor residences and a rooftop restaurant terrace.",
    challenge:
      "The brief combined a public café, private apartments and a rooftop dining terrace within one narrow commercial plot. Public and family access, kitchen ventilation, deliveries and structural spans all had to be resolved together.",
    methodology:
      "We separated public and private entrances, planned an open structural grid for the café, coordinated kitchen and service ventilation, developed the façade and signage, and produced interior and exterior 3D views for approvals.",
    outcome:
      "A commercially efficient mixed-use building with a clear street presence, independent residential access and a flexible rooftop terrace for future operation.",
    standards: ["NBC 105:2020", "IS 456:2000", "Municipal Commercial Bylaws"],
    keyFindings: [
      { parameter: "Building Type", value: "Mixed-Use Commercial & Residential" },
      { parameter: "Ground Floor", value: "Café, Bakery & Service" },
      { parameter: "Upper Floors", value: "Residential Apartments" },
      { parameter: "Rooftop", value: "Restaurant Terrace" },
    ],
    image: {
      url: "/images/projects/coffee-beans-commercial.jpg",
      alt: "Mixed-use building with ground-floor café and rooftop restaurant terrace",
      width: 1920,
      height: 1080,
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-01",
    name: "Er. Ankit Dahal",
    role: "Managing Director & Principal Engineer",
    motto: "The ground sets the rules. Good design listens before it draws.",
    credentials:
      "M.Tech Geotechnical Engineering • B.E. Civil Engineering • NEC Registered Engineer",
    experienceYears: 8,
    specialization:
      "Geotechnical Investigation, Structural Analysis, 2D/3D Design & Construction Supervision",
    bio: "Leads Nirbhaya Geotech's integrated engineering and design practice in Birtamode. His work spans soil investigation and reporting, structural analysis, architectural planning, 3D visualization, estimating, valuation and construction supervision. He works across AutoCAD, ETABS, STAAD, SketchUp, Lumion and PLAXIS, and has delivered residential, commercial, institutional and hospitality projects across Jhapa and eastern Nepal.",
  },
  {
    id: "tm-02",
    name: "Er. Nisha Karki",
    role: "Structural Design Engineer",
    motto:
      "If a calculation cannot be explained plainly, the design is not finished.",
    credentials:
      "M.Sc. Structural Engineering • B.E. Civil Engineering • NEC Registered Engineer",
    experienceYears: 6,
    specialization:
      "RCC & Steel Design, Seismic Analysis, Foundation Detailing & ETABS Modelling",
    bio: "Translates soil reports and architectural intent into buildable structural systems. She runs the ETABS and STAAD models, checks seismic demand against NBC 105, and prepares the reinforcement drawings and bar bending schedules that contractors build from. Her detailing keeps columns, beams and footings consistent from the first grid line to the last.",
  },
  {
    id: "tm-03",
    name: "Er. Suman Rai",
    role: "Geotechnical Engineer & Soil Lab Lead",
    motto:
      "Every safe foundation begins with an honest sample and a careful test.",
    credentials:
      "M.E. Geotechnical Engineering • B.E. Civil Engineering • NEC Registered Engineer",
    experienceYears: 7,
    specialization:
      "Soil Investigation, SPT & Borelogging, Laboratory Testing & Foundation Recommendations",
    bio: "Runs field investigation programmes and the in-house soil laboratory — boreholes, SPT, undisturbed sampling, index and shear testing, consolidation and CBR. He writes the soil reports that set safe bearing capacity, footing sizing and settlement expectations, and works alongside the structural team so the recommendations reach the drawings unchanged.",
  },
  {
    id: "tm-04",
    name: "Ar. Bipana Limbu",
    role: "Architect & 3D Visualization Lead",
    motto:
      "Show the building clearly before the first brick is laid.",
    credentials:
      "B.Arch • Registered Architect • Council of Architecture Member",
    experienceYears: 5,
    specialization:
      "Architectural Planning, Interior Coordination, 3D Visualization & Municipal Drawing Sets",
    bio: "Develops the architectural planning, elevations and interior coordination for residential, commercial and hospitality projects. She builds the photorealistic SketchUp and Lumion views that clients approve before construction, and prepares the municipal drawing sets, area statements and setback drawings needed for approval in Jhapa's local bodies.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    code: "Stage 01",
    title: "Consultation & Site Visit",
    summary:
      "We listen to your brief, visit the site, review access, setbacks and existing conditions, and agree on the scope, deliverables and programme.",
    deliverable: "Project Brief & Site Appraisal Note",
  },
  {
    step: "02",
    code: "Stage 02",
    title: "Survey, Soil Investigation & Data Collection",
    summary:
      "Topographic and boundary surveys are combined with soil sampling, SPT borelogs and laboratory testing so the design starts from measured ground conditions.",
    deliverable: "Survey Drawings & Soil Test Report",
  },
  {
    step: "03",
    code: "Stage 03",
    title: "Planning, Design & 3D Visualization",
    summary:
      "We develop architecture, structure and interiors together, then test the design in photorealistic 3D so you can approve it before construction.",
    deliverable: "Design Drawings, Structural Report & 3D Views",
  },
  {
    step: "04",
    code: "Stage 04",
    title: "Estimation, Approval & Construction Support",
    summary:
      "We prepare the BOQ and cost plan, support municipal approval, supervise construction quality and provide valuation or as-built documentation when needed.",
    deliverable: "BOQ, Approval Set & Supervision Schedule",
  },
];
