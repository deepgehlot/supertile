/**
 * ============================================================================
 * SUPER TILES — PROJECTS & CASE STUDIES DATA (JSON-Style Configuration)
 * ============================================================================
 * How to add or edit a project:
 * 1. Add a category in `categories` (if needed).
 * 2. Add a project object `{ ... }` in `projects` with a unique `id`.
 * 3. Put photo paths from `assets/projects/...` into `image` & `gallery`.
 * ============================================================================
 */

window.PROJECTS_DATA = {
  categories: [
    { id: "all", name: "All Projects" },
    { id: "commercial", name: "Commercial & Display" },
    { id: "infrastructure", name: "Infrastructure & Fuel" },
    { id: "public", name: "Public & Municipal" },
    { id: "industrial", name: "Industrial & Yards" }
  ],

  projects: [
    {
      id: "super-tiles-experience-garden",
      categoryId: "commercial",
      categoryName: "Commercial & Display",
      title: "Super Tiles Experience Garden",
      location: "Palghar, Maharashtra",
      type: "Display Plaza & Landscape",
      area: "18,000+ sq.ft.",
      grade: "M-35 / M-40 Shot-Blasted",
      productsUsed: [
        { name: "Combi Paver", productId: "combi-paver" },
        { name: "Grass Paver", productId: "grass-paver" }
      ],
      image: "assets/projects/showroom-garden.jpg",
      gallery: [
        "assets/projects/showroom-garden.jpg",
        "assets/projects/1.jpg",
        "assets/projects/4.jpeg"
      ],
      summary: "An outdoor architectural experience plaza demonstrating multi-format shot-blasted combi pavers, tumbled concrete cobbles, and eco-friendly turf grass pavers in real monsoon and traffic conditions.",
      highlights: [
        "Showcases 20+ laying patterns including Herringbone, Modular Combi, and Random Stone",
        "Permeable Grass Paver parking bays integrated with landscape drainage",
        "Zero-fade inorganic iron-oxide pigmentation tested under coastal sun & rain"
      ]
    },
    {
      id: "reliance-iocl-bpcl-outlets",
      categoryId: "infrastructure",
      categoryName: "Infrastructure & Fuel",
      title: "Reliance / IOCL / BPCL Outlets",
      location: "Pan-India (1,175+ Sites)",
      type: "Petroleum Forecourt",
      area: "25,00,000+ sq.ft.",
      grade: "M-40 / M-50 Wet Cast & Heavy Duty",
      productsUsed: [
        { name: "Heavy Duty Pavers", productId: "heavy-duty-pavers" },
        { name: "Kerb Stone", productId: "kerb-stone" }
      ],
      image: "assets/projects/2.jpg",
      gallery: [
        "assets/projects/2.jpg",
        "assets/projects/1.jpg",
        "assets/about/about_7.jpg"
      ],
      summary: "High-density interlocking wet-cast glossy and vibro-compacted pavers engineered across 1,175+ retail fuel stations nationwide to withstand continuous tanker axle loads, oil spills, and high-frequency turning.",
      highlights: [
        "Resistant to diesel, petrol, and lubricant staining on forecourt islands",
        "High interlocking geometry prevents rutting under heavy fuel tankers",
        "Supplied pan-India from 6 regional manufacturing plants"
      ]
    },
    {
      id: "bmc-roads-railway-platforms",
      categoryId: "public",
      categoryName: "Public & Municipal",
      title: "BMC Roads & Railway Platforms",
      location: "Mumbai & Bengaluru",
      type: "Public Infrastructure",
      area: "12,00,000+ sq.ft.",
      grade: "M-40 / M-50 Wet Press",
      productsUsed: [
        { name: "Kerb Stone", productId: "kerb-stone" },
        { name: "Flag Stone", productId: "flag-stone" }
      ],
      image: "assets/projects/3.jpeg",
      gallery: [
        "assets/projects/3.jpeg",
        "assets/projects/4.jpeg",
        "assets/projects/2.jpg"
      ],
      summary: "Municipal footpaths, arterial road medians, and Indian Railways commuter platforms built using wet-press pimple kerbs and heavy-duty anti-skid flagstones for high daily pedestrian and civic safety.",
      highlights: [
        "Anti-skid shot-blasted and pimple textures engineered for monsoon safety",
        "Precision hydraulic wet-press kerbs for rapid municipal road edging",
        "Strict batch-wise compressive and abrasion testing per IS 15658:2006"
      ]
    },
    {
      id: "commercial-corporate-driveways",
      categoryId: "commercial",
      categoryName: "Commercial & Display",
      title: "Corporate Campus & IT Park Plazas",
      location: "Bengaluru & Pune",
      type: "Walkways & Driveways",
      area: "1,45,000 sq.ft.",
      grade: "M-35 / M-40 Architectural",
      productsUsed: [
        { name: "Combi Paver", productId: "combi-paver" },
        { name: "Reflective Pavers", productId: "reflective-pavers" }
      ],
      image: "assets/projects/1.jpg",
      gallery: [
        "assets/projects/1.jpg",
        "assets/projects/showroom-garden.jpg"
      ],
      summary: "Seamless pedestrian podiums and corporate drop-off driveways combining high-SRI reflective pavers with architectural shot-blasted combi systems for cooler microclimates.",
      highlights: [
        "IGBC-aligned high-SRI light tones reduce courtyard heat buildup",
        "Precision micro-chamfer joints for smooth wheelchair & trolley movement",
        "Supplied from our Harohalli (Bengaluru) automated plant"
      ]
    },
    {
      id: "industrial-logistics-container-yard",
      categoryId: "industrial",
      categoryName: "Industrial & Yards",
      title: "Automated Logistics & Factory Yards",
      location: "Silvassa, Vapi & Hyderabad",
      type: "Heavy Industrial Paving",
      area: "3,20,000 sq.ft.",
      grade: "M-50 / M-55 (100–120 mm)",
      productsUsed: [
        { name: "Heavy Duty Pavers", productId: "heavy-duty-pavers" },
        { name: "Precast Products", productId: "precast-products" }
      ],
      image: "assets/projects/4.jpeg",
      gallery: [
        "assets/projects/4.jpeg",
        "assets/about/about_7.jpg",
        "assets/projects/2.jpg"
      ],
      summary: "Heavy-duty M-50 and M-55 interlocking blocks paired with precast storm-water channels designed for continuous forklift, reach-stacker, and multi-axle trailer movement.",
      highlights: [
        "100 mm & 120 mm Masa vibro-compacted blocks built for 55 N/mm² strength",
        "Modular precast drainage channels prevent sub-base water ponding",
        "Palletized forklift dispatch for rapid 24/7 yard execution"
      ]
    },
    {
      id: "cool-roof-terrace-retrofits",
      categoryId: "commercial",
      categoryName: "Commercial & Display",
      title: "SU-COOL Terrace & Podium Deck",
      location: "Mumbai & Chennai",
      type: "Cool Roof & Terrace",
      area: "85,000 sq.ft.",
      grade: "High-SRI White Cement",
      productsUsed: [
        { name: "SU-COOL & SU-COOL Plus", productId: "su-cool-tiles" },
        { name: "Paving Tiles", productId: "paving-tiles" }
      ],
      image: "assets/blog/blog_2.jpg",
      gallery: [
        "assets/blog/blog_2.jpg",
        "assets/projects/showroom-garden.jpg"
      ],
      summary: "Heat-reflective SU-COOL terrace and balcony installations engineered to lower top-floor indoor temperatures and cut peak summer air-conditioning loads.",
      highlights: [
        "High Solar Reflectance Index reflects intense tropical sunlight",
        "Reduces peak electricity demand and protects rooftop waterproofing",
        "Low-maintenance anti-skid terrace finish"
      ]
    }
  ]
};
