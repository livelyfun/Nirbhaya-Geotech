import type { Article } from "@/types/cms";

const AUTHOR_NAME = "Er. Ankit Dahal";
const AUTHOR_ROLE = "Managing Director & Principal Engineer";

/**
 * Groundwork — the Nirbhaya Geotech practice journal.
 *
 * Seed editorial content for Phase 1. In Phase 2 these records move to the
 * `articles` table in Neon without changing the repository signatures.
 */
export const ARTICLES: Article[] = [
  {
    id: "art-01",
    slug: "before-you-buy-a-plot-in-jhapa",
    title: "Before You Buy a Plot in Jhapa: A Seven-Point Ground Check",
    excerpt:
      "A plot that looks flat and solid can hide fill, expansive clay or a high water table. Here is the ground-level checklist we run before a client commits to land in Jhapa.",
    category: "Local Guides",
    tags: ["Land", "Soil Testing", "Due Diligence", "Jhapa"],
    publishedAt: "2026-11-18",
    readingTime: "7 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: true,
    cover: {
      url: "/images/projects/urban-infill-residence.jpg",
      alt: "Narrow urban plot with a modern residence, illustrating land due diligence in Jhapa",
      width: 1920,
      height: 1080,
    },
    relatedServiceSlugs: ["soil-testing-reporting", "surveying", "property-valuation"],
    body: [
      {
        type: "paragraph",
        text: "Most land decisions in Jhapa are made on a Sunday afternoon, standing on a plot that looks level, dry and ready to build. The trouble is that a plot can look perfectly buildable and still carry fill, soft clay, a seasonal water table or a boundary dispute that only appears when the foundation is being dug.",
      },
      {
        type: "paragraph",
        text: "We are often called after the land is already purchased. These are the checks we would rather run before the money changes hands — the same sequence we follow for our own clients.",
      },
      {
        type: "heading",
        text: "1. Confirm the boundary before you fall in love with the view",
      },
      {
        type: "paragraph",
        text: "Ask for the plot number, the cadastral map and the seller's ownership documents, then have a surveyor verify the boundary on the ground. A fence line is not a boundary. On subdivided land, the difference between the drawn plot and the physical plot is often a strip of someone else's access road.",
      },
      {
        type: "heading",
        text: "2. Read the topography, not just the frontage",
      },
      {
        type: "paragraph",
        text: "Walk the full plot and note where water would go in a heavy monsoon. A low corner that collects water, a high bank at the rear or a filled depression all change the foundation and drainage strategy. A topographic survey with spot levels and contours costs far less than re-levelling a site after construction starts.",
      },
      {
        type: "heading",
        text: "3. Ask what was there before",
      },
      {
        type: "paragraph",
        text: "Old ponds, brick kilns, borrow pits and demolished structures leave weak ground behind. The surface can be compacted and grassed over while the fill below is loose and compressible. Ask neighbours, look at older satellite imagery and include a few boreholes rather than relying on what is visible.",
      },
      {
        type: "list",
        items: [
          "Former pond, ditch or borrow pit — likely soft or loose fill",
          "Old building footprint — possible debris, foundations or septic tanks",
          "Agricultural use — check for chemical residue and organic topsoil",
          "Recent earth filling — ask where the fill came from and how it was compacted",
        ],
      },
      {
        type: "heading",
        text: "4. Test the soil before you design",
      },
      {
        type: "paragraph",
        text: "A soil investigation with SPT boreholes and laboratory testing gives you the strata profile, bearing capacity and settlement behaviour. It tells you whether a shallow foundation is sensible, whether you need to go deeper, and whether the site needs treatment before construction. Without it, every foundation decision is an assumption.",
      },
      {
        type: "heading",
        text: "5. Check water, drainage and the monsoon path",
      },
      {
        type: "paragraph",
        text: "Confirm the groundwater level and where the site drains. In the Terai, a high water table and poorly directed runoff are common causes of damp plinths, flooded excavations and damaged foundations. A site that needs a raised plinth or a perimeter drain should be priced that way from the beginning.",
      },
      {
        type: "heading",
        text: "6. Verify access, setbacks and land use",
      },
      {
        type: "paragraph",
        text: "Check the municipal road width, the required setbacks and the permitted land use before you design the house you have in mind. A plot that is legally too narrow for the setback you want, or zoned for a different use, is a design problem no architect can solve.",
      },
      {
        type: "heading",
        text: "7. Price the ground work, not only the land",
      },
      {
        type: "paragraph",
        text: "The real cost of a plot is the land price plus the cost of making it buildable: filling, compaction, drainage, deep foundations or soil treatment. A cheaper plot with poor ground can cost more than a better plot with straightforward conditions. Ask for an indicative foundation and site-preparation cost before you compare two options.",
      },
      {
        type: "quote",
        text: "The cheapest land is rarely the cheapest project. The ground decides the foundation, and the foundation decides the budget.",
      },
      {
        type: "paragraph",
        text: "If you are evaluating a plot in Birtamode or elsewhere in Jhapa, start with a site visit and a small investigation programme. It is a modest cost against the size of the decision, and it turns a guess into a plan.",
      },
    ],
    seo: {
      title: "Before You Buy a Plot in Jhapa: A Seven-Point Ground Check",
      description:
        "A practical pre-purchase checklist for land in Jhapa — boundaries, topography, fill, soil testing, drainage, setbacks and the true cost of ground work.",
    },
  },
  {
    id: "art-02",
    slug: "what-safe-bearing-capacity-means",
    title: "What Safe Bearing Capacity Really Means for Your House",
    excerpt:
      "Safe bearing capacity is the number everyone quotes and few explain. Here is what it describes, how we calculate it, and what it changes in a real foundation design.",
    category: "Ground & Foundations",
    tags: ["Soil Testing", "Foundations", "SBC", "Settlement"],
    publishedAt: "2026-10-30",
    readingTime: "6 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: false,
    cover: {
      url: "/images/service-lab.png",
      alt: "Soil testing laboratory with triaxial apparatus and prepared specimens",
      width: 1200,
      height: 896,
    },
    relatedServiceSlugs: ["soil-testing-reporting", "structural-analysis-concrete-steel"],
    body: [
      {
        type: "paragraph",
        text: "A soil report usually lands on the table with one headline number: the safe bearing capacity, or SBC. It is the pressure the ground can carry without shear failure or unacceptable settlement. It is also the number most often read out of context.",
      },
      {
        type: "heading",
        text: "It is a range, not a universal constant",
      },
      {
        type: "paragraph",
        text: "SBC depends on the strata, the footing shape and depth, the water table and the acceptable settlement for the structure. A value reported for a 1.5 m deep strip footing is not automatically valid for a 2.5 m deep isolated footing, and it is not valid for a different plot down the road.",
      },
      {
        type: "heading",
        text: "How we arrive at the number",
      },
      {
        type: "paragraph",
        text: "We combine field investigation with laboratory testing. SPT N-values give a first indication of relative density and consistency. Shear strength parameters from triaxial or direct shear tests feed the bearing capacity calculation. Consolidation testing tells us how much the ground will settle under load.",
      },
      {
        type: "list",
        items: [
          "Borehole logs with strata descriptions and groundwater levels",
          "SPT N-values at the proposed foundation depth",
          "Shear strength parameters for the governing layer",
          "Consolidation and settlement estimates for soft or compressible strata",
          "A stated factor of safety and the assumptions behind it",
        ],
      },
      {
        type: "heading",
        text: "What it changes in the design",
      },
      {
        type: "paragraph",
        text: "A higher SBC can allow smaller or shallower footings. A lower value may push the design toward wider footings, a raft, or piles. Settlement often governs before bearing capacity does, especially on soft clay. A report that gives only one number without the settlement check is only half the answer.",
      },
      {
        type: "heading",
        text: "What to ask your engineer",
      },
      {
        type: "list",
        items: [
          "At what depth and footing type does this SBC apply?",
          "Is the design governed by bearing capacity or by settlement?",
          "What groundwater level was assumed?",
          "Which strata controls the recommendation, and what happens if it is thicker or softer on site?",
        ],
      },
      {
        type: "paragraph",
        text: "Read the SBC as a design input, not a certificate. Its value comes from the assumptions around it — and those assumptions should be written plainly enough for the owner, the structural engineer and the contractor to use.",
      },
    ],
    seo: {
      title: "What Safe Bearing Capacity Really Means for Your House",
      description:
        "A plain-language explanation of safe bearing capacity, how it is calculated from soil testing, and how it changes foundation design and cost.",
    },
  },
  {
    id: "art-03",
    slug: "why-we-test-soil-before-drawing",
    title: "Why We Test Soil Before Drawing the First Line",
    excerpt:
      "Designing a foundation before investigating the ground is a gamble. Here is how survey and soil data shape the first architectural and structural decisions.",
    category: "Design & Build",
    tags: ["Soil Testing", "Structural Design", "Process", "Foundations"],
    publishedAt: "2026-09-22",
    readingTime: "5 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: false,
    cover: {
      url: "/images/service-drilling.png",
      alt: "Geotechnical drilling rig taking soil samples on a building site",
      width: 1200,
      height: 896,
    },
    relatedServiceSlugs: [
      "soil-testing-reporting",
      "architectural-drawing-planning",
      "structural-analysis-concrete-steel",
    ],
    body: [
      {
        type: "paragraph",
        text: "The first line on a drawing feels like the start of a project. In practice, the ground has already made several decisions for us: how deep the foundation goes, how the building sits on the site, and sometimes whether the brief is affordable at all.",
      },
      {
        type: "heading",
        text: "Assumptions get expensive later",
      },
      {
        type: "paragraph",
        text: "When a design starts without ground data, the structural engineer assumes a bearing capacity, the architect assumes a finished floor level, and the estimator assumes a foundation type. Each assumption is reasonable on its own. Together they can produce a design that needs a costly revision once the boreholes are drilled.",
      },
      {
        type: "heading",
        text: "What we need before the first drawing",
      },
      {
        type: "list",
        items: [
          "A topographic survey with levels, boundaries and access",
          "Boreholes or trial pits at the proposed building footprint",
          "SPT N-values and representative soil samples",
          "Groundwater level and any signs of seasonal fluctuation",
          "Laboratory results for index properties, shear strength and consolidation",
        ],
      },
      {
        type: "heading",
        text: "How the data changes the design",
      },
      {
        type: "paragraph",
        text: "A shallow, competent stratum lets us keep footings simple and the plinth low. Soft clay may push us toward a raft or deeper foundation, which changes the excavation, the concrete volume and the programme. A high water table changes waterproofing and dewatering. None of these are details to discover after the drawings are approved.",
      },
      {
        type: "paragraph",
        text: "Soil data also informs the architecture. Setback, plinth height, basement feasibility, drainage and even the position of the staircase can be influenced by what is below the surface.",
      },
      {
        type: "heading",
        text: "The sequence we recommend",
      },
      {
        type: "paragraph",
        text: "Survey and investigate first, then design architecture and structure together, then price the design. It is a slower start and a faster project. The alternative — design, price, then investigate — usually costs more in revisions, delays and site surprises.",
      },
      {
        type: "quote",
        text: "Evidence before design is not a formality. It is the cheapest form of risk management on a construction project.",
      },
    ],
    seo: {
      title: "Why We Test Soil Before Drawing the First Line",
      description:
        "How topographic survey and soil investigation shape the first architectural and structural decisions on a building project in Nepal.",
    },
  },
  {
    id: "art-04",
    slug: "case-note-garden-courtyard-resort",
    title: "Case Note: Designing the Garden Courtyard Resort & Café",
    excerpt:
      "A compact hospitality plot, a public café and a need for calm. How we organised the Garden Courtyard Resort around a central landscape court.",
    category: "Case Notes",
    tags: ["Hospitality", "Architecture", "3D Visualization", "Birtamode"],
    publishedAt: "2026-08-14",
    readingTime: "5 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: false,
    relatedProjectSlug: "garden-courtyard-resort-cafe",
    relatedServiceSlugs: ["architectural-drawing-planning", "interior-exterior-3d-design"],
    cover: {
      url: "/images/projects/resort-courtyard.jpg",
      alt: "Garden courtyard resort with dining pavilions, brick paving and a central pond",
      width: 1920,
      height: 1080,
    },
    body: [
      {
        type: "paragraph",
        text: "The brief was simple to say and difficult to resolve: a relaxed resort atmosphere on a compact plot, with public dining, kitchen service and guest circulation all sharing the same ground.",
      },
      {
        type: "heading",
        text: "The problem with a single frontage",
      },
      {
        type: "paragraph",
        text: "A conventional layout pushes the building to the front and leaves the landscape as leftover space. On this plot that would have produced a dark café, a noisy service route and no clear arrival sequence. The client also needed to understand the atmosphere before construction, not after.",
      },
      {
        type: "heading",
        text: "Organising around a courtyard",
      },
      {
        type: "paragraph",
        text: "We turned the plan inward. Dining pavilions and shaded decks sit around a landscaped court with a central water feature. Public entry, kitchen service and guest movement use separate edges of the site, so the courtyard stays calm even when the café is busy.",
      },
      {
        type: "heading",
        text: "Testing it in three dimensions",
      },
      {
        type: "paragraph",
        text: "Courtyard proportions are hard to judge in plan. We built the scheme in 3D, tested pavilion heights, roof overhangs and planting, and produced exterior views that let the client approve the arrival experience before the structural grid was fixed.",
      },
      {
        type: "heading",
        text: "The result",
      },
      {
        type: "paragraph",
        text: "A buildable courtyard scheme with shaded dining areas, a landscaped water feature, dedicated service access and a distinctive arrival sequence. The landscape is not decoration around the building — it is the organising idea.",
      },
      {
        type: "paragraph",
        text: "The full project record, including scope and design facts, is available in the case study.",
      },
    ],
    seo: {
      title: "Case Note: Designing the Garden Courtyard Resort & Café",
      description:
        "How Nirbhaya Geotech organised a compact hospitality plot around a landscaped courtyard, with separate public, service and guest circulation.",
    },
  },
  {
    id: "art-05",
    slug: "seeing-the-house-before-it-costs-you",
    title: "3D Visualization: Seeing the House Before It Costs You",
    excerpt:
      "A photorealistic render is not a marketing picture. Used properly, it is a design tool that resolves expensive decisions while they are still cheap to change.",
    category: "Design & Build",
    tags: ["3D Visualization", "Architecture", "Client Approval", "Materials"],
    publishedAt: "2026-07-03",
    readingTime: "5 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: false,
    cover: {
      url: "/images/projects/contemporary-villa.jpg",
      alt: "Contemporary villa with timber screens, concrete bands and planted balconies",
      width: 1920,
      height: 1080,
    },
    relatedServiceSlugs: ["interior-exterior-3d-design", "architectural-drawing-planning"],
    body: [
      {
        type: "paragraph",
        text: "Most clients cannot read a floor plan fluently, and there is no reason they should. A plan is a technical convention. A 3D view is closer to how a building will actually be experienced — which is why it belongs in the design process, not only in the sales brochure.",
      },
      {
        type: "heading",
        text: "What we test in 3D",
      },
      {
        type: "list",
        items: [
          "Massing, proportion and how the building meets the street",
          "Balcony depth, shading and privacy between floors",
          "Façade materials, colour and how they age in the Terai climate",
          "Interior layout, furniture placement and circulation",
          "Daylight, evening lighting and the arrival sequence",
        ],
      },
      {
        type: "heading",
        text: "Changes on screen are cheaper than changes on site",
      },
      {
        type: "paragraph",
        text: "Moving a window, changing a balcony depth or swapping a façade material is a few hours of modelling. The same change after the structure is built is a demolition and rebuild. 3D visualization lets the client make those decisions with their eyes open, while the cost of changing their mind is still low.",
      },
      {
        type: "heading",
        text: "Renderings still need drawings",
      },
      {
        type: "paragraph",
        text: "A beautiful image can hide a coordination problem. We model against the actual structural grid, the real site levels and the approved setbacks, so what the client approves is what the contractor can build. The render and the drawing set should tell the same story.",
      },
      {
        type: "heading",
        text: "How to use the images well",
      },
      {
        type: "paragraph",
        text: "Look past the furniture and the sky. Ask about the things that will affect daily life: where the afternoon sun lands, how the balcony drains, whether the kitchen window overlooks the neighbour, and what the façade will look like after two monsoons. Those are the decisions the model is there to support.",
      },
    ],
    seo: {
      title: "3D Visualization: Seeing the House Before It Costs You",
      description:
        "How photorealistic 3D visualization is used as a design tool to test massing, materials, lighting and interiors before construction begins.",
    },
  },
  {
    id: "art-06",
    slug: "monsoon-proofing-a-terai-home",
    title: "Monsoon-Proofing a Terai Home: Drainage, Damp and Detail",
    excerpt:
      "In Jhapa, water is the most persistent threat to a building. These are the details that decide whether a home stays dry through the monsoon.",
    category: "Lab & Materials",
    tags: ["Drainage", "Waterproofing", "Terai", "Construction Detail"],
    publishedAt: "2026-06-19",
    readingTime: "6 min read",
    authorName: AUTHOR_NAME,
    authorRole: AUTHOR_ROLE,
    featured: false,
    cover: {
      url: "/images/projects/stone-timber-residence.jpg",
      alt: "Modern residence with stone cladding and sheltered balcony designed for the Terai climate",
      width: 1920,
      height: 1080,
    },
    relatedServiceSlugs: [
      "construction-consulting-contracting",
      "architectural-drawing-planning",
      "soil-testing-reporting",
    ],
    body: [
      {
        type: "paragraph",
        text: "Foundations, walls and finishes in the Terai are tested less by heat than by water. A building that looks immaculate in winter can develop damp plinths, peeling paint and cracked plaster after two monsoons. The causes are usually decided long before the finishes are applied.",
      },
      {
        type: "heading",
        text: "Start with the site, not the waterproofing",
      },
      {
        type: "paragraph",
        text: "The first defence is site drainage. Finished floor levels, plinth height and the fall of the surrounding ground should direct water away from the building. A plinth set too low, or a site that slopes toward the house, will defeat even good surface treatments.",
      },
      {
        type: "heading",
        text: "Details that matter",
      },
      {
        type: "list",
        items: [
          "Plinth level above the surrounding ground and the road",
          "A continuous damp-proof course at plinth level",
          "Perimeter drain or French drain where water collects",
          "Roof drainage sized for peak monsoon intensity",
          "Balcony and terrace falls with properly detailed outlets",
          "Coping and parapet details that stop water tracking into walls",
          "External plinth protection sloping away from the foundation",
        ],
      },
      {
        type: "heading",
        text: "Materials need to breathe",
      },
      {
        type: "paragraph",
        text: "Sealing a wall completely can trap moisture inside it. Cement-based finishes, breathable paints and correctly detailed joints often perform better than a heavy waterproof coating applied over a damp substrate. The substrate must be dry and the detail must let water leave the wall.",
      },
      {
        type: "heading",
        text: "The groundwater question",
      },
      {
        type: "paragraph",
        text: "A high water table changes the basement, plinth and waterproofing strategy. If the soil investigation shows a seasonal high water level, the design should account for hydrostatic pressure and capillary rise rather than discovering them during the first monsoon.",
      },
      {
        type: "heading",
        text: "Maintain what you build",
      },
      {
        type: "paragraph",
        text: "Clear roof outlets before the monsoon, keep perimeter drains open and repair cracked plinth protection early. Most damp problems we see are not material failures. They are details that were never finished, or never maintained.",
      },
    ],
    seo: {
      title: "Monsoon-Proofing a Terai Home: Drainage, Damp and Detail",
      description:
        "Practical drainage, plinth, waterproofing and maintenance details that keep a home in Jhapa dry through the monsoon.",
    },
  },
];
