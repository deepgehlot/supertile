/**
 * ============================================================================
 * SUPER TILES — REAL PRODUCTS & CATEGORIES DATA (15 Products from Live Site)
 * Source: https://www.superexternaltiles.com/products.html
 * ============================================================================
 * How to add or edit a product:
 * 1. Add/edit an object inside `products: [ ... ]` below.
 * 2. Keep `categoryId` matching one of the `categories` IDs.
 * 3. Put cover image in `image` and detail gallery photos in `gallery`.
 * ============================================================================
 */

window.PRODUCTS_DATA = {
  categories: [
    { id: "all", name: "All Products", tagline: "Complete 15-Product Exterior Flooring & Precast Catalogue" },
    { id: "pavers", name: "Pavers", tagline: "Combi, Heavy Duty & Reflective Interlocking Pavers" },
    { id: "grass-paver", name: "Grass Paver", tagline: "Eco-Friendly Honeycomb Turf Grid Pavers" },
    { id: "paving-tiles", name: "Paving Tiles", tagline: "Chequered, Matt & Shot-Blasted Architectural Tiles" },
    { id: "kerb-stone", name: "Kerb Stone", tagline: "Hydraulically Pressed & Vacuum Dewatered Kerbs (IS 5758:1984)" },
    { id: "flag-stone", name: "Flag Stone", tagline: "Anti-Skid Pimple, Shot-Blasted & Stone-Finish Flag Stones" },
    { id: "concrete-roofing-tiles", name: "Concrete Roofing Tiles", tagline: "ConCroof Fungus-Free Sloped Roof Tiles & Accessories" },
    { id: "precast-products", name: "Precast Products", tagline: "Water Drain Systems, Coping Stones, Road Humps & Retaining Walls" },
    { id: "innovative-products", name: "Innovative Products", tagline: "Cobbles, Steps & Risers, Permeable, SU-COOL, Terrazzo & Embossed Slabs" }
  ],

  products: [
    // 1. COMBI PAVERS
    {
      id: "combi-paver",
      categoryId: "pavers",
      categoryName: "Pavers",
      name: "Combi Pavers",
      badge: "PAVERS // SHOT BLASTED",
      shortDesc: "Shot Blasted Combi Paver manufactured in 6/8 station Italian machinery, flexible for multiple patterns and custom color combinations.",
      image: "assets/products/live/Combi Paver.jpg",
      gallery: [
        "assets/products/live/gallery/p12.jpg",
        "assets/products/live/gallery/p13.jpg",
        "assets/products/live/gallery/p15.jpg",
        "assets/products/live/gallery/p16.jpg"
      ],
      features: [
        "Shot Blasted Combi Paver",
        "Flexible of Different Patterns",
        "Manufactured in 6/8 station Italian machinery",
        "Can be produced in various color Combinations",
        "Various Combinations Possible"
      ],
      dimensions: [
        { label: "Straight Chamfer (Grey / Black)", value: "400mm X 450mm X 60/80mm" },
        { label: "Straight Chamfer (Grey)", value: "400mm X 450mm X 60/80mm" },
        { label: "Round Chamfer (Orange / Yellow)", value: "400mm X 450mm X 65/80mm" },
        { label: "Round Chamfer (Grey / Black)", value: "400mm X 450mm X 65/80mm" }
      ],
      variants: [
        { name: "Grey / Black", size: "400 x 450", image: "assets/products/live/details/newimages_combi_01.jpg" },
        { name: "Grey", size: "400 x 450", image: "assets/products/live/details/newimages_combi_02.jpg" },
        { name: "Grey / Black", size: "400 x 450", image: "assets/products/live/details/newimages_combi_03.jpg" },
        { name: "Orange / Yellow", size: "400 x 450", image: "assets/products/live/details/newimages_combi_04.jpg" }
      ],
      types: [
        { name: "Round Chamfer", desc: "65/80mm thickness profile with smooth bevelled edges.", image: "assets/products/live/details/pavers_combi_Round-Chamfer-150x150.png" },
        { name: "Straight Chamfer", desc: "60/80mm thickness profile with crisp linear chamfered joints.", image: "assets/products/live/details/pavers_combi_straight-Chamfer-150x150.png" }
      ],
      dimensionImages: [
        { label: "Various Sizes Available", image: "assets/products/live/details/pavers_combi_combidimension.png" }
      ],
      availableSizes: [
        "400mm X 450mm X 60mm",
        "400mm X 450mm X 65mm",
        "400mm X 450mm X 80mm"
      ],
      faqs: [
        {
          q: "On what machinery are Super Tiles Combi Pavers manufactured?",
          a: "Combi Pavers are manufactured on 6/8 station Italian machinery ensuring high dimensional accuracy and uniform shot-blasted finish."
        },
        {
          q: "What thickness and colour options are available in Combi Pavers?",
          a: "Available in 60mm, 65mm, and 80mm thicknesses in Grey/Black, Grey, Orange/Yellow, and custom multi-colour combinations."
        }
      ]
    },

    // 2. HEAVY DUTY PAVERS
    {
      id: "heavy-duty-pavers",
      categoryId: "pavers",
      categoryName: "Pavers",
      name: "Heavy Duty Pavers",
      badge: "PAVERS // M-40 TO M-55",
      shortDesc: "Available in Straight & Round Chamfer in 60mm, 80mm & 100mm thickness (M-40 to M-55) for roads, industrial compounds, ports & container yards.",
      image: "assets/products/live/Heavy Duty.jpg",
      gallery: [
        "assets/products/live/gallery/p21.jpg",
        "assets/products/live/gallery/p22.jpg",
        "assets/products/live/gallery/p23.jpg",
        "assets/products/live/Heavy Duty.jpg"
      ],
      features: [
        "Available in Straight & Round Chamfer",
        "Finishes: Matt, Shot Blasted (Anti-Skid Stone Look), Curled (Velvet), Sand Finish & Mono Layer",
        "Available in 60mm, 80mm, and 100mm thickness",
        "Recommended for Residential & Commercial Complexes, Roads, Industrial Compounds, Ports & Container Yards",
        "Strength: M-40, M-45, M-50, M-55 with high abrasion resistance & low water absorption"
      ],
      dimensions: [
        { label: "Cobble / Big Cobble (60/80mm)", value: "100x100 mm / 150x150 mm" },
        { label: "Square / Rectangle Brick (60/80mm)", value: "200x200 mm / 100x200 mm" },
        { label: "I Shape / Zigzag (60/80mm)", value: "140x200 mm / 112.5x225 mm" },
        { label: "S Paver / Jeddar (60/80mm)", value: "96x184 mm / 300x300 mm" },
        { label: "Trihex / Tricon / Euro Zigzag (60mm)", value: "65x100x180 / 100x171x200 / 100x200 mm" }
      ],
      variants: [
        { name: "Cobble (60/80mm)", size: "100mm X 100mm", image: "assets/products/live/details/pavers_heavyduty_cobble.jpg" },
        { name: "Big Cobble (60/80mm)", size: "150mm X 150mm", image: "assets/products/live/details/pavers_heavyduty_big cobble.jpg" },
        { name: "Rectangle Brick (60/80mm)", size: "100mm X 200mm", image: "assets/products/live/details/pavers_heavyduty_Brick.jpg" },
        { name: "I Shape (60/80mm)", size: "140mm X 200mm", image: "assets/products/live/details/pavers_heavyduty_I Shape1.jpg" },
        { name: "Zigzag (60/80mm)", size: "112.5mm X 225mm", image: "assets/products/live/details/pavers_heavyduty_zigzag.jpg" },
        { name: "S Paver (60/80mm)", size: "96mm X 184mm", image: "assets/products/live/details/pavers_heavyduty_S paver.jpg" },
        { name: "Jeddar (60/80mm)", size: "300mm X 300mm", image: "assets/products/live/details/pavers_heavyduty_jeddar.jpg" },
        { name: "Euro Zig-Zag (60mm)", size: "100mm X 200mm", image: "assets/products/live/details/pavers_heavyduty_euro zigzag.jpg" }
      ],
      types: [
        { name: "Sand Finish (Square / Zigzag)", desc: "Hard textured sand finish surface.", image: "assets/products/live/details/pavers_heavyduty_Zigzag sand finish.jpg" },
        { name: "S Paver Smooth / Grey", desc: "Curled & smooth architectural interlocking profile.", image: "assets/products/live/details/pavers_heavyduty_S paver smooth.jpg" }
      ],
      availableSizes: [
        "100 x 100 mm (Cobble)",
        "150 x 150 mm (Big Cobble)",
        "200 x 200 mm (Square)",
        "100 x 200 mm (Brick)",
        "140 x 200 mm (I-Shape)",
        "112.5 x 225 mm (Zigzag)"
      ],
      faqs: [
        {
          q: "What strength grades are available in Heavy Duty Pavers?",
          a: "Heavy Duty Pavers are available in M-40, M-45, M-50, and M-55 grades with 60mm, 80mm, and 100mm thicknesses."
        },
        {
          q: "Which surface finishes can be ordered?",
          a: "You can choose from Matt Finish, Shot Blasted (anti-skid stone look), Curled (velvet finish), Sand Finish, and Mono Layer."
        }
      ]
    },

    // 3. REFLECTIVE PAVERS
    {
      id: "reflective-pavers",
      categoryId: "pavers",
      categoryName: "Pavers",
      name: "Reflective Pavers",
      badge: "PAVERS // SMOOTH FINISH M35-M40",
      shortDesc: "Smooth Finish Interlocking Reflective Pavers (60mm & 80mm, M-35/M-40) designed for driveways, building compounds, internal roads, and fuel stations.",
      image: "assets/products/live/Reflecive Paver.jpg",
      gallery: [
        "assets/products/live/gallery/p31.jpg",
        "assets/products/live/gallery/p32.jpg",
        "assets/products/live/gallery/p33.jpg",
        "assets/products/live/Reflecive Paver.jpg"
      ],
      features: [
        "Smooth Finish Interlocking Reflective Paver in 60mm & 80mm thickness",
        "Widely used in residential complexes, offices, resorts & villas",
        "Unique interlocking shapes allow tight locking with surrounding blocks",
        "Suitable for Driveways, Building Compounds, Internal Roads and Fuel stations",
        "Available in M-35 and M-40 Grade"
      ],
      dimensions: [
        { label: "Big Cobble / Cobble (60mm)", value: "150x150 mm / 100x100 mm" },
        { label: "Brick / Brick Stone Finish (60mm)", value: "200x100 mm" },
        { label: "I Shape / Zigzag (60/80mm)", value: "140x200 mm / 250x125 mm" },
        { label: "Brooks / Taurus (60mm)", value: "220x220 mm / 300x298 mm" },
        { label: "Bruce / Euphrates / Jumbo Colorado", value: "123x275x195 / 190x272 / 130x275x220 mm" }
      ],
      variants: [
        { name: "Big Cobble (60mm)", size: "150mm X 150mm", image: "assets/products/live/details/pavers_reflective_big-cobble-150x150.png" },
        { name: "Brick (60mm)", size: "200mm X 100mm", image: "assets/products/live/details/pavers_reflective_brick-150x150.png" },
        { name: "Brick Stone Finish (60mm)", size: "200mm X 100mm", image: "assets/products/live/details/pavers_reflective_brick-stone-finish-150x150.png" },
        { name: "Cobble (60mm)", size: "100mm X 100mm", image: "assets/products/live/details/pavers_reflective_cobble-150x150.png" },
        { name: "I Shape (60/80mm)", size: "140mm X 200mm", image: "assets/products/live/details/pavers_heavyduty_I Shape.jpg" },
        { name: "Zigzag (60/80mm)", size: "250mm X 125mm", image: "assets/products/live/details/pavers_reflective_zigzag-150x150.png" }
      ],
      types: [
        { name: "Smooth Glossy Interlock", desc: "High-reflectance smooth finish suited for fuel stations and luxury driveways." }
      ],
      availableSizes: [
        "100 x 100 mm",
        "150 x 150 mm",
        "200 x 100 mm",
        "140 x 200 mm",
        "250 x 125 mm",
        "300 x 298 mm"
      ],
      faqs: [
        {
          q: "Where are Reflective Pavers most commonly installed?",
          a: "They are widely used in residential complexes, office campuses, resorts, villas, internal roads, and petroleum fuel station forecourts."
        }
      ]
    },

    // 4. GRASS PAVERS
    {
      id: "grass-paver",
      categoryId: "grass-paver",
      categoryName: "Grass Paver",
      name: "Grass Pavers",
      badge: "ECO-GRID // REINFORCED & NON-REINFORCED",
      shortDesc: "Void honeycomb grid pavers (available with reinforcement and non-reinforcement) that support live grass roots and reduce stormwater runoff.",
      image: "assets/products/live/Grass Paver.jpg",
      gallery: [
        "assets/products/live/gallery/pavers_grasspvrs_22.jpg",
        "assets/products/live/gallery/pavers_grasspvrs_23.jpg",
        "assets/products/live/gallery/pavers_grasspvrs_p44.jpg",
        "assets/products/live/Grass Paver.jpg"
      ],
      features: [
        "Available with reinforcement and non-reinforcement",
        "Honeycomb void grid prevents turf from settling or collapsing",
        "Supports natural filtration and reduces storm water runoff",
        "Keeps grass roots protected under parking & fire-lane traffic"
      ],
      dimensions: [
        { label: "Green Pave (60mm)", value: "300mm X 300mm" },
        { label: "Enviro (60/80mm)", value: "400mm X 600mm" },
        { label: "Riviera (70mm)", value: "475mm X 310mm" },
        { label: "Alex (60/80mm)", value: "400mm X 400mm" },
        { label: "Grass Liner (80/120mm) / Terra (125mm)", value: "300x300 mm / 330x330 mm" }
      ],
      variants: [
        { name: "Green Pave (60mm)", size: "300mm X 300mm", image: "assets/products/live/details/pavers_grasspvrs_Grass Green Pave.jpg" },
        { name: "Enviro (60/80mm)", size: "400mm X 600mm", image: "assets/products/live/details/pavers_grasspvrs_Grass enviro.jpg" },
        { name: "Riviera (70mm)", size: "475mm X 310mm", image: "assets/products/live/details/pavers_grasspvrs_Grass Riviera.jpg" },
        { name: "Alex (60/80mm)", size: "400mm X 400mm", image: "assets/products/live/details/pavers_grasspvrs_Grass Alex.jpg" }
      ],
      types: [
        { name: "Grass Liner (80/120mm)", desc: "300mm X 300mm heavy-duty reinforced grid.", image: "assets/products/live/details/pavers_grasspvrs_Grass Liner.jpg" },
        { name: "Terra (125mm)", desc: "330mm X 330mm ultra-heavy turf block.", image: "assets/products/live/details/pavers_grasspvrs_Grass Terra.jpg" }
      ],
      availableSizes: [
        "300 x 300 x 60 mm",
        "400 x 600 x 60/80 mm",
        "475 x 310 x 70 mm",
        "400 x 400 x 60/80 mm",
        "300 x 300 x 80/120 mm",
        "330 x 330 x 125 mm"
      ],
      faqs: [
        {
          q: "What is the difference between standard Grass Pavers and Grass Liner / Terra?",
          a: "Green Pave, Enviro, Riviera, and Alex (60–80mm) suit lawns and light parking, while Grass Liner (80/120mm) and Terra (125mm) are built for heavier vehicular and fire-lane loads."
        }
      ]
    },

    // 5. PAVING CHEQUERED TILES
    {
      id: "paving-tiles",
      categoryId: "paving-tiles",
      categoryName: "Paving Tiles",
      name: "Paving Chequered Tiles",
      badge: "TILES // MATT & SHOT BLASTED",
      shortDesc: "Laid on cement mortar in Matt Finish and Shot Blasted finishes; highly recommended for underground, ramp, and multi-podium parkings.",
      image: "assets/products/live/Paving Tiles.jpg",
      gallery: [
        "assets/products/live/gallery/t11.jpg",
        "assets/products/live/gallery/t12.jpg",
        "assets/products/live/gallery/t13.jpg",
        "assets/products/live/Paving Tiles.jpg"
      ],
      features: [
        "To be laid on cement mortar",
        "Available in Matt Finish and Shot Blasted finish",
        "Highly recommended for underground, ramp and multi-podium parkings",
        "External Border Tiles (250mm X 500mm X 40mm) available in Red, Yellow, Grey & Black"
      ],
      dimensions: [
        { label: "Rustica", value: "250mm x 250mm : 25/40mm thick" },
        { label: "Standard Square", value: "300mm x 300mm : 30/40mm thick" },
        { label: "Large Square", value: "400mm x 400mm : 35/40mm thick" },
        { label: "External Border Tile", value: "500mm x 250mm : 40mm thick" }
      ],
      variants: [
        { name: "Chequered Paving Tiles 01", size: "400x400x40mm", image: "assets/products/live/details/newimages_pavingtiles_01.jpg" },
        { name: "Chequered Paving Tiles 03", size: "300x300x30mm", image: "assets/products/live/details/newimages_pavingtiles_03.jpg" },
        { name: "Chequered Paving Tiles 04", size: "300x300x30mm", image: "assets/products/live/details/newimages_pavingtiles_04.jpg" },
        { name: "Chequered Paving Tiles 05", size: "500x250x40mm", image: "assets/products/live/details/newimages_pavingtiles_05.jpg" },
        { name: "Shot Blasted Paving 01", size: "250x250 / 400x400mm", image: "assets/products/live/details/newimages_pavingshotblasted_01.jpg" },
        { name: "Shot Blasted Paving 02", size: "250x250 / 400x400mm", image: "assets/products/live/details/newimages_pavingshotblasted_02.jpg" },
        { name: "Shot Blasted Paving 03", size: "250x250 / 400x400mm", image: "assets/products/live/details/newimages_pavingshotblasted_03.jpg" },
        { name: "Shot Blasted Paving 04", size: "250x250 / 400x400mm", image: "assets/products/live/details/newimages_pavingshotblasted_04.jpg" }
      ],
      types: [
        { name: "Matt / Chequered Finish", desc: "Classic grooved anti-skid tile for parking ramps and building compounds." },
        { name: "Shot Blasted Finish", desc: "Textured stone-like surface available in Red, Yellow, Grey & Black." }
      ],
      availableSizes: [
        "250 x 250 x 25/40 mm",
        "300 x 300 x 30/40 mm",
        "400 x 400 x 35/40 mm",
        "500 x 250 x 40 mm"
      ],
      faqs: [
        {
          q: "Where are Super Paving Chequered Tiles recommended?",
          a: "They are highly recommended for underground basements, parking ramps, multi-podium parkings, and external border pathways."
        }
      ]
    },

    // 6. CONCRETE ROOFING TILES
    {
      id: "concrete-roofing-tiles",
      categoryId: "concrete-roofing-tiles",
      categoryName: "Concrete Roofing Tiles",
      name: "Concrete Roofing Tiles",
      badge: "CONCROOF // FUNGUS FREE",
      shortDesc: "ConCroof fungus-free, easy-maintenance concrete roofing tiles available in Plain, Dual-tone & Tri-tone colours with full ridge & barge accessories.",
      image: "assets/products/live/Concrete Roofing Tiles.jpg",
      gallery: [
        "assets/products/live/gallery/t42.jpg",
        "assets/products/live/gallery/t43.jpg",
        "assets/products/live/Concrete Roofing Tiles.jpg"
      ],
      features: [
        "ConCroof Roofing Tiles — fungus free and easy maintenance",
        "Available in Plain Colours, Dual-tone & Tri-tone Colour",
        "Complete matching accessories: Barge, Hip Starter, 3 Way, 4 Way, Ridge with Ridge End & Barge End"
      ],
      dimensions: [
        { label: "Brand Series", value: "ConCroof Concrete Roofing Tiles" },
        { label: "Color Finishes", value: "Plain, Dual-Tone & Tri-Tone" },
        { label: "Roof Accessories", value: "Barge, Hip Starter, 3-Way, 4-Way, Ridge" }
      ],
      variants: [
        { name: "ConCroof Plain & Dual-Tone", size: "Standard Roof Tile", image: "assets/products/live/details/tiles_concreteroofing_Group 12.png" },
        { name: "ConCroof Tri-Tone", size: "Standard Roof Tile", image: "assets/products/live/details/tiles_concreteroofing_Group 9.png" },
        { name: "Ridge & Barge Accessories", size: "Ridge / Barge", image: "assets/products/live/details/tiles_concreteroofing_Group 10.png" },
        { name: "3-Way / 4-Way & Hip Starter", size: "Roof Junctions", image: "assets/products/live/details/tiles_concreteroofing_Group 11.png" }
      ],
      types: [
        { name: "Main Roof Tiles", desc: "Interlocking sloped concrete tiles engineered against monsoon leakage.", image: "assets/products/live/details/tiles_concreteroofing_Group 1.png" },
        { name: "Ridge, Hip & Barge Accessories", desc: "Complete matching 3-way, 4-way, hip starter, ridge end & barge end pieces.", image: "assets/products/live/details/tiles_concreteroofing_Group 2.png" }
      ],
      dimensionImages: [
        { label: "ConCroof Tile Dimensions", image: "assets/products/live/details/tiles_concreteroofing_dimension.png" }
      ],
      availableSizes: ["ConCroof Main Tile", "Ridge & Ridge End", "Barge & Barge End", "3-Way / 4-Way / Hip Starter"],
      faqs: [
        {
          q: "Do you supply matching ridge and hip accessories with Concrete Roofing Tiles?",
          a: "Yes. Accessories available include Barge, Hip Starter, 3 Way, 4 Way, and Ridge with Ridge End & Barge End."
        }
      ]
    },

    // 7. FLAG STONE
    {
      id: "flag-stone",
      categoryId: "flag-stone",
      categoryName: "Flag Stone",
      name: "Flag Stone",
      badge: "ANTI-SKID // MORTAR LAID",
      shortDesc: "Special textured anti-skid flagstones in Pimple, Shot Blasted & Stone finishes for walkways, gardens, industrial floorings & railway platforms.",
      image: "assets/products/live/Flag Stones.jpg",
      gallery: [
        "assets/products/live/gallery/flagstone_31.jpg",
        "assets/products/live/gallery/f13.jpg",
        "assets/products/live/gallery/f14.jpg",
        "assets/products/live/Flag Stones.jpg"
      ],
      features: [
        "To be laid on cement mortar",
        "Available in Pimple, Shot Blasted, and Stone Finish in a wide range of full body colours",
        "Special textured surface makes the collection anti-skid",
        "Recommended for Pavements, Walkways, Building Entrances, Playgrounds, Gardens, Parking, Industrial Floorings & Railway Platforms"
      ],
      dimensions: [
        { label: "Large Format", value: "600mm x 600mm (50/60/80/100/125/150mm thick)" },
        { label: "Standard Format", value: "400mm x 400mm (50/60/80mm thick)" }
      ],
      variants: [
        { name: "Pimple Finished Flag (Grey)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Pimple Finished Flag (Grey).jpg" },
        { name: "Stone Textured Flag (Grey)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Stone Textured Flag (Grey).jpg" },
        { name: "Shot Blasted Flag (Black)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Shot Blasted Flag (Black).jpg" },
        { name: "Pimple Finished Flag (Yellow)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Pimple Finished Flag (Yellow).jpg" },
        { name: "Stone Textured Flag (Beige)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Stone Textured Flag (Beige).jpg" },
        { name: "Shot Blasted Flag (Red)", size: "400x400 / 600x600 mm", image: "assets/products/live/details/flagstone_Shot Blasted Flag (Red).jpg" }
      ],
      types: [
        { name: "Pimple Finish", desc: "High-grip tactile finish for railway platforms and public pavements." },
        { name: "Stone & Shot Blasted Finish", desc: "Natural architectural texture in full-body colours." }
      ],
      availableSizes: [
        "400mm x 400mm (50 / 60 / 80 mm)",
        "600mm x 600mm (50 / 60 / 80 / 100 / 125 / 150 mm)"
      ],
      faqs: [
        {
          q: "What thicknesses are available in 600mm x 600mm Flag Stones?",
          a: "600mm x 600mm Flag Stones are available in 50mm, 60mm, 80mm, 100mm, 125mm, and 150mm thicknesses."
        }
      ]
    },

    // 8. KERB STONE
    {
      id: "kerb-stone",
      categoryId: "kerb-stone",
      categoryName: "Kerb Stone",
      name: "Kerb Stone",
      badge: "IS 5758:1984 // VACUUM DEWATERED",
      shortDesc: "Hydraulically pressed and vacuum dewatered pimple-finish kerb stones (UK-imported filters & machinery) for roads, sidewalks, copings & dividers.",
      image: "assets/products/live/Kerb Stones.jpg",
      gallery: [
        "assets/products/live/gallery/k11.jpg",
        "assets/products/live/gallery/k12.jpg",
        "assets/products/live/gallery/k13.jpg",
        "assets/products/live/Kerb Stones.jpg"
      ],
      features: [
        "Hydraulically pressed and vacuum dewatered using imported UK machinery & filters",
        "Pimple finish surface with outstanding strength, durability & aesthetic appeal",
        "Used as Sidewalks, Copings, Landscape Dividers, Garden Dividers & Road Dividers",
        "Available in full-body colours including White Cement Yellow & Black"
      ],
      dimensions: [
        { label: "Standard Code", value: "IS 5758 : 1984" },
        { label: "Length Tolerance", value: "+3mm / -3mm" },
        { label: "Width Tolerance", value: "+1.5mm / -3mm" },
        { label: "Thickness Tolerance", value: "+3mm / -3mm" }
      ],
      variants: [
        { name: "Full Batter Kerb", size: "To allow climb over footway", image: "assets/products/live/details/newimages_Full Batter Kerb.jpg" },
        { name: "Half Batter Kerb", size: "Traffic deflection & safety", image: "assets/products/live/details/newimages_Half Batter Kerb.jpg" },
        { name: "Bull Nose Kerb", size: "Carriageway access points", image: "assets/products/live/details/newimages_Bull Nose Kerb.jpg" },
        { name: "Rectangular Kerb", size: "Flush kerbs / FFL restraint", image: "assets/products/live/details/newimages_Rectangular Kerb.jpg" },
        { name: "Half Batter (Yellow)", size: "Full Body White Cement Yellow", image: "assets/products/live/details/newimages_Half Batter Kerb (Full Body White Cement Yellow).jpg" },
        { name: "Half Batter (Black)", size: "Full Body Black", image: "assets/products/live/details/newimages_Half Batter Kerb (Full Body Black).jpg" },
        { name: "Bull Nose with Drainage Hole", size: "Water drainage kerb", image: "assets/products/live/details/newimages_Bull Nose Kerb with hole for water drainage.jpg" },
        { name: "English Dished Channel", size: "Surface water drainage", image: "assets/products/live/details/newimages_English Dish Channel.jpg" }
      ],
      types: [
        { name: "Water Dished Channel", desc: "Precast channel for stormwater collection.", image: "assets/products/live/details/newimages_kerbstone_10.jpg" },
        { name: "Kerb Profiles", desc: "Half Batter, Bull Nose, Full Batter & Rectangle.", image: "assets/products/live/details/precast_dimension copy1.jpg" }
      ],
      availableSizes: ["Half Batter (HB)", "Bull Nose (BN)", "Full Batter (FB)", "Rectangle (RE)", "English & Water Dished Channel"],
      faqs: [
        {
          q: "What are the different Kerb Stone profiles available?",
          a: "We manufacture Half Batter (HB), Bull Nose (BN), Full Batter (FB), Rectangle (RE), Bull Nose with drainage hole, plus English and Water Dished Channels."
        }
      ]
    },

    // 9. PRECAST PRODUCTS
    {
      id: "precast-products",
      categoryId: "precast-products",
      categoryName: "Precast Products",
      name: "Precast Products",
      badge: "INFRASTRUCTURE // CUSTOM PRECAST",
      shortDesc: "Complete precast infrastructure range: Water Drain Systems, U-Shape Drains, Manhole Covers, Storm Water Slabs, Coping Stones, Road Humps & Retainer Walls.",
      image: "assets/products/live/Precast Products.jpg",
      gallery: [
        "assets/products/live/gallery/precast_541.png",
        "assets/products/live/gallery/precast_storm1.jpg",
        "assets/products/live/gallery/precast_retainer wall.jpg",
        "assets/products/live/Precast Products.jpg"
      ],
      features: [
        "Water Drain Systems: Water Dished Channel, Drain With Cover & U-Shape Drain",
        "Man Hole Cover and Frame & Heavy-Duty Storm Water Drain Slabs",
        "Coping Stone for compound walls and parapets",
        "Precast Concrete Road Humps & Modular Retaining Walls"
      ],
      dimensions: [
        { label: "Drainage Systems", value: "Water Dished, U-Shape & Covered Drains" },
        { label: "Covers & Slabs", value: "Manhole Cover & Frame / Storm Water Slabs" },
        { label: "Civil Elements", value: "Coping Stone, Road Hump & Retainer Wall" }
      ],
      variants: [
        { name: "Water Dished Channel", size: "Drainage System", image: "assets/products/live/details/precast_dimension copy1.jpg" },
        { name: "Drain With Cover", size: "Covered Drain", image: "assets/products/live/details/precast_dimension copy2.jpg" },
        { name: "Storm Water Drain Slabs", size: "Heavy-Duty Slabs", image: "assets/products/live/details/precast_storm1.jpg" },
        { name: "Coping Stone", size: "Parapet & Wall Coping", image: "assets/products/live/details/precast_cope.jpg" },
        { name: "Retainer Wall", size: "Precast Earth Retention", image: "assets/products/live/details/precast_retainer wall.jpg" }
      ],
      types: [
        { name: "Water Drain & Storm Slabs", desc: "Factory-cured U-drains, dished channels, and storm water drain slabs.", image: "assets/products/live/details/precast_storm.jpg" },
        { name: "Coping, Road Hump & Retainer Wall", desc: "High-strength precast civil elements ready for rapid site installation.", image: "assets/products/live/details/precast_dimension copy3.jpg" }
      ],
      availableSizes: ["Water Dished Channel", "U-Shape Drain", "Manhole Cover & Frame", "Storm Water Drain Slabs", "Coping Stone", "Concrete Road Hump", "Retainer Wall"],
      faqs: [
        {
          q: "What precast concrete products does Super Tiles manufacture?",
          a: "We manufacture Water Dished Channels, Drains with Covers, U-Shape Drains, Manhole Covers & Frames, Storm Water Drain Slabs, Coping Stones, Concrete Road Humps, and Retainer Walls."
        }
      ]
    },

    // 10. CONCRETE COBBLES (Innovative Products)
    {
      id: "concrete-cobbles",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "Concrete Cobbles",
      badge: "INNOVATIVE // NATURAL STONE LOOK",
      shortDesc: "Natural stone-finish replacement for hand-cut granite/sandstone cobbles — multi-pattern modular sets with zero messy cutting at site.",
      image: "assets/products/live/cobbles.jpg",
      gallery: [
        "assets/products/live/gallery/102.jpg",
        "assets/products/live/gallery/pavers_concrete_CC 1020.jpg",
        "assets/products/live/gallery/pavers_concrete_CC 1060.jpg",
        "assets/products/live/cobbles.jpg"
      ],
      features: [
        "Natural stone finish replacement for costly hand-cut granite or sandstone cobbles",
        "Uniform thickness & surface without uneven hand-cut edges",
        "Various circular, fan, and linear patterns can be formed effortlessly",
        "No messy stone cutting work required at site"
      ],
      dimensions: [
        { label: "Straight Chamfer (Grey / Black)", value: "400mm X 450mm" },
        { label: "Straight Chamfer (Grey)", value: "400mm X 400mm" },
        { label: "Round Chamfer (Orange / Yellow)", value: "400mm X 450mm" },
        { label: "Round Chamfer (Grey / Black)", value: "400mm X 450mm" }
      ],
      variants: [
        { name: "Cobble Set 02", size: "Modular Pattern", image: "assets/products/live/details/pavers_concrete_concreate-cobbles_02-150x150.png" },
        { name: "Cobble Set 03", size: "Modular Pattern", image: "assets/products/live/details/pavers_concrete_concreate-cobbles_03-150x150.png" },
        { name: "Cobble Set 04", size: "Modular Pattern", image: "assets/products/live/details/pavers_concrete_concreate-cobbles_04-150x150.png" },
        { name: "Cobble Set 05", size: "Modular Pattern", image: "assets/products/live/details/pavers_concrete_concreate-cobbles_05-150x150.png" },
        { name: "Cobble Set 07", size: "Modular Pattern", image: "assets/products/live/details/pavers_concrete_concreate-cobbles_07-150x150.png" }
      ],
      dimensionImages: [
        { label: "Concrete Cobbles Dimensions", image: "assets/products/live/details/pavers_concrete_dimension copy (1).jpg" }
      ],
      types: [
        { name: "Round & Straight Chamfer Cobbles", desc: "Available in smooth, tumbled, and shot-blasted natural stone finishes." }
      ],
      availableSizes: ["400mm X 450mm Set", "400mm X 400mm Set", "CC 1020 / CC 1060 / CC 1100"],
      faqs: [
        {
          q: "Why choose Concrete Cobbles over hand-cut natural stone cobbles?",
          a: "Super Tiles Concrete Cobbles deliver the same natural stone look at a fraction of the cost, with uniform surfaces and zero messy cutting work at the site."
        }
      ]
    },

    // 11. STEPS AND RISER (Innovative Products)
    {
      id: "steps-and-riser",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "Steps and Riser",
      badge: "INNOVATIVE // PRECAST STAIRCASE",
      shortDesc: "Precast 2-piece concrete step & riser system laid on cement mortar, available in Glossy and Shot-Blasted finishes for fast staircase construction.",
      image: "assets/products/live/Steps & Risers.jpg",
      gallery: [
        "assets/products/live/gallery/11.jpg",
        "assets/products/live/gallery/steps_Untitled-1_10.jpg",
        "assets/products/live/Steps & Risers.jpg"
      ],
      features: [
        "Set of 2 precast concrete slabs forming a complete step and riser",
        "To be laid on cement mortar for faster staircase installation",
        "Available in both Glossy finish and anti-skid Shot Blasted finish",
        "Standardized dimensions in multiple colours"
      ],
      dimensions: [
        { label: "Installation Method", value: "Cement Mortar Bed" },
        { label: "Finishes", value: "Glossy & Shot Blasted" },
        { label: "System", value: "2-Piece Precast Step & Riser Set" }
      ],
      variants: [
        { name: "Steps & Riser Diagram", size: "2-Piece Precast Set", image: "assets/products/live/gallery/steps_Untitled-1_10.jpg" }
      ],
      dimensionImages: [
        { label: "Steps & Riser Dimensions", image: "assets/products/live/gallery/steps_Untitled-1_10.jpg" }
      ],
      types: [
        { name: "Glossy Finish", desc: "Smooth architectural finish for covered lobbies and semi-outdoor stairs." },
        { name: "Shot-Blasted Finish", desc: "Anti-skid exterior traction for garden, plaza, and amphitheatre steps." }
      ],
      availableSizes: ["Standard Precast Step & Riser Set"],
      faqs: [
        {
          q: "How are Super Tiles Steps & Risers installed?",
          a: "They come as a 2-piece precast concrete set and are laid directly on cement mortar, dramatically speeding up exterior staircase construction."
        }
      ]
    },

    // 12. PERMEABLE PAVERS (Innovative Products)
    {
      id: "permeable-pavers",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "Permeable Pavers",
      badge: "INNOVATIVE // LOOKS LIKE ROCK, ACTS LIKE SPONGE",
      shortDesc: "Heavy-duty permeable paver blocks allowing rainwater to penetrate straight through into the underlying soil — ideal for service roads, walkways & parking.",
      image: "assets/products/live/Permeable pAVER.jpg",
      gallery: [
        "assets/products/live/gallery/pe12.jpg",
        "assets/products/live/gallery/p51.jpg",
        "assets/products/live/Permeable pAVER.jpg"
      ],
      features: [
        "Looks like Rock. Acts like Sponge.",
        "Allows rainwater to penetrate directly into the underlying ground/base/soil",
        "Heavy-duty and durable for service roads, alleyways, walkways, and parking areas",
        "Eliminates surface water logging and supports rainwater harvesting"
      ],
      dimensions: [
        { label: "Straight Chamfer (Grey / Black)", value: "400mm X 450mm" },
        { label: "Straight Chamfer (Grey)", value: "400mm X 400mm" },
        { label: "Round Chamfer (Orange / Yellow)", value: "400mm X 450mm" },
        { label: "Round Chamfer (Grey / Black)", value: "400mm X 450mm" }
      ],
      variants: [
        { name: "Permeable Paver Matrix", size: "400 x 450 mm", image: "assets/products/live/details/pavers_permiable_Permiable Paver.jpg" }
      ],
      types: [
        { name: "Porous Drainage Matrix", desc: "High-void structural concrete that channels stormwater rapidly into the sub-base." }
      ],
      availableSizes: ["400mm X 450mm", "400mm X 400mm"],
      faqs: [
        {
          q: "Where can Super Permeable Pavers be used?",
          a: "They are heavy-duty enough for service roads, alleyways, walkways, and parking areas while recharging groundwater."
        }
      ]
    },

    // 13. SU-COOL (Innovative Products)
    {
      id: "su-cool-tiles",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "SU-COOL & SU-COOL Plus",
      badge: "INNOVATIVE // SOLAR HEAT REFLECTIVE",
      shortDesc: "Super Concrete Cool Tiles reflect solar heat to keep building interiors cooler, cutting summer AC electricity usage and urban heat island buildup.",
      image: "assets/products/live/Sucool.jpg",
      gallery: [
        "assets/products/live/gallery/14.jpg",
        "assets/products/live/gallery/13.jpg",
        "assets/products/live/gallery/tiles_concretecool_11.jpg",
        "assets/products/live/Sucool.jpg"
      ],
      features: [
        "Reflects solar heat & helps keep building interiors noticeably cooler",
        "Reduces roof ceiling heat transfer during peak summer",
        "Water savings from reduced evaporative air conditioning",
        "Reduced electricity usage & lower peak cooling demand",
        "Eco-friendly, easy installation & lower urban heat island buildup"
      ],
      dimensions: [
        { label: "Series", value: "SU-COOL & SU-COOL Plus" },
        { label: "Base Material", value: "White Cement Heat-Reflective Matrix" },
        { label: "Application", value: "Rooftops, Terraces & Podium Decks" }
      ],
      variants: [
        { name: "SU-COOL Classic", size: "Rooftop Cool Tile", image: "assets/products/live/details/tiles_concretecool_Untitled-1_14.jpg" },
        { name: "SU-COOL Plus", size: "Enhanced SRI Tile", image: "assets/products/live/details/tiles_concretecool_22.jpg" }
      ],
      dimensionImages: [
        { label: "Thermal Test Performance", image: "assets/products/live/details/tiles_concretecool_test.jpg" }
      ],
      types: [
        { name: "SU-COOL", desc: "Eco-friendly solar heat-reflective terrace tile for residential and commercial roofs." },
        { name: "SU-COOL Plus", desc: "High-performance SRI variant for maximum roof heat reduction." }
      ],
      availableSizes: ["300 x 300 mm", "400 x 400 mm"],
      faqs: [
        {
          q: "What are the benefits of installing SU-COOL tiles on a rooftop?",
          a: "They reduce evaporative air-conditioning water usage, cut electricity bills and peak summer demand, and lower urban heat island buildup."
        }
      ]
    },

    // 14. TERRAZZO PAVING SLAB (Innovative Products)
    {
      id: "terrazzo-paving-slab",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "Terrazzo Paving Slab",
      badge: "INNOVATIVE // WET PRESS FULL BODY",
      shortDesc: "Full-body wet-press terrazzo paving slabs up to 1000x600mm (50–100mm thick) with custom grooves/cavities for granite or marble inlays.",
      image: "assets/products/live/TErrazzo.jpg",
      gallery: [
        "assets/products/live/gallery/stt3.jpg",
        "assets/products/live/gallery/stt1.jpg",
        "assets/products/live/gallery/stt2.jpg",
        "assets/products/live/TErrazzo.jpg"
      ],
      features: [
        "Made full body in wet press for external & semi-internal architectural areas",
        "Custom uniform channels / cavities as per customer drawing for granite, marble, or cast-in-situ borders",
        "Grinded to expose terrazzo chips — available in Mirror Finished or Shot Blasted",
        "Custom large slabs up to 1000mm length x 600mm width (50 to 100mm thick)"
      ],
      dimensions: [
        { label: "25cm x 25cm", value: "25mm thick" },
        { label: "30cm x 30cm", value: "30mm thick" },
        { label: "40cm x 40cm", value: "35mm thick" },
        { label: "Custom Large Slabs", value: "Up to 1000mm x 600mm (50–100mm thick)" }
      ],
      variants: [
        { name: "a) Mirror Finished", size: "Exposed Grinded Terrazzo", image: "assets/products/live/details/steps_Untitled-1_26.jpg" },
        { name: "b) Shot Blasted", size: "Anti-Skid Exposed Terrazzo", image: "assets/products/live/details/steps_Untitled-1_27.jpg" }
      ],
      types: [
        { name: "Mirror Finished", desc: "Diamond-grinded and polished surface exposing natural marble/stone chips.", image: "assets/products/live/details/steps_Untitled-1_26.jpg" },
        { name: "Shot Blasted", desc: "Textured outdoor slip-resistant finish with optional custom border grooves.", image: "assets/products/live/details/steps_Untitled-1_27.jpg" }
      ],
      availableSizes: [
        "25cm x 25cm x 25mm",
        "30cm x 30cm x 30mm",
        "40cm x 40cm x 35mm",
        "Up to 1000mm x 600mm (50–100mm)"
      ],
      faqs: [
        {
          q: "Can Terrazzo Paving Slabs be customized with stone inlay grooves?",
          a: "Yes. We can create uniform channels or cavities as per customer drawings to inlay granite, marble, or cast-in-situ borders."
        }
      ]
    },

    // 15. EMBOSSED / DEBOSSED PAVING SLAB (Innovative Products)
    {
      id: "embossed-debossed-paver",
      categoryId: "innovative-products",
      categoryName: "Innovative Products",
      name: "Embossed / Debossed Paving Slab",
      badge: "INNOVATIVE // CUSTOM ARTISTIC MOULDS",
      shortDesc: "Leaf tiles & custom artistic paving slabs where any picture or pattern can be permanently embossed or debossed into concrete.",
      image: "assets/products/live/Leaf.jpg",
      gallery: [
        "assets/products/live/gallery/t11 copy.jpg",
        "assets/products/live/gallery/t11 2.jpg",
        "assets/products/live/gallery/t11 3.jpg",
        "assets/products/live/Leaf.jpg"
      ],
      features: [
        "Innovation in external & semi-internal paving introduced by Super Tiles",
        "Any picture, leaf motif, or architectural pattern can be embossed or debossed",
        "Makes slabs permanently attractive and colourful",
        "Design pictures can be fully customized as per project theme"
      ],
      dimensions: [
        { label: "Varieties", value: "a) Embossed   |   b) Debossed" },
        { label: "Customization", value: "Custom Mould Designs & Logos" },
        { label: "Application", value: "Landscapes, Theme Plazas, Resorts" }
      ],
      variants: [
        { name: "a) Embossed", size: "Raised Relief Pattern", image: "assets/products/live/details/steps_Untitled-1_25.jpg" },
        { name: "b) Debossed", size: "Recessed Relief Pattern", image: "assets/products/live/details/steps_Untitled-1_24.jpg" }
      ],
      types: [
        { name: "Embossed", desc: "Raised 3D surface motif (such as Leaf pattern) cast directly into the slab.", image: "assets/products/live/details/steps_Untitled-1_25.jpg" },
        { name: "Debossed", desc: "Recessed permanent graphic or custom pattern impression.", image: "assets/products/live/details/steps_Untitled-1_24.jpg" }
      ],
      availableSizes: ["Leaf Motif Standard Slab", "Custom Project Dimensions"],
      faqs: [
        {
          q: "Can custom logos or leaf patterns be created on Embossed/Debossed slabs?",
          a: "Yes, our moulds can be customized so any design, leaf motif, or graphic pattern is permanently embossed or debossed onto the paving slab."
        }
      ]
    }
  ]
};
