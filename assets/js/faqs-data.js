/**
 * ============================================================================
 * SUPER TILES — ALL-OVER WEBSITE FAQS DATA (JSON-Style Configuration)
 * ============================================================================
 * How to add or edit an FAQ:
 * 1. Add a category in `categories` (if needed) with a unique `id`.
 * 2. Add a question object `{ categoryId, q, a }` inside the `items` array.
 * ============================================================================
 */

window.FAQS_DATA = {
  categories: [
    { id: "all", name: "All FAQs", desc: "Complete Knowledge Base" },
    { id: "general", name: "General & Company", desc: "About Super Tiles, Plants & Quality" },
    { id: "pavers", name: "Pavers & Heavy Duty", desc: "Grades M-35 to M-55, Thickness & Load" },
    { id: "tiles", name: "Paving Tiles & SU-COOL", desc: "Chequered, Terrazzo & Heat-Reflective Tiles" },
    { id: "installation", name: "Installation & Care", desc: "Sub-base, Mortar 1:5, Curing & Maintenance" },
    { id: "ordering", name: "Ordering & Mobile Plants", desc: "Batches, Wastage & On-Site Manufacturing" }
  ],

  items: [
    {
      categoryId: "general",
      q: "How old is Super Tiles & Marble Pvt. Ltd. and where are your plants located?",
      a: "Established over 40 years ago (since 1984), Super Tiles operates 6 permanent automated manufacturing plants across India including Harohalli (Bengaluru), Silvassa, Achhad, Hyderabad, and Palghat (Kerala), along with showrooms in Bengaluru and Chennai and Corporate HQ in Mumbai."
    },
    {
      categoryId: "general",
      q: "What quality standards and testing facilities do you follow?",
      a: "Every plant is equipped with an in-house testing laboratory with compression testing, flexural strength, abrasion resistance, and aggregate grading equipment. Pavers conform to IS 15658:2006 and Concrete/Chequered Tiles conform to IS 13801:1993."
    },
    {
      categoryId: "general",
      q: "What machinery is used in Super Tiles manufacturing?",
      a: "We use fully automatic Vibro-Compaction (Masa Germany), Hermetic Press, and Wet Cast production lines with high-precision steel moulds imported from the UK, Italy, and Germany, controlled by PLC batching plants."
    },
    {
      categoryId: "pavers",
      q: "What is the difference between Wet Cast and Vibro-Compacted (Masa) Pavers?",
      a: "Wet Cast pavers offer a smooth, glossy architectural finish ideal for fuel stations and residential driveways, while Masa Vibro-Compacted pavers deliver ultra-high M-40 to M-55 density for heavy-duty industrial yards, bus terminals, and container docks."
    },
    {
      categoryId: "pavers",
      q: "Which paver thickness and grade should I choose for my project?",
      a: "As per IS 15658:2006: 60 mm (M-35) is ideal for light traffic & car parking; 80 mm (M-40) for city streets & market roads; 100 mm (M-50) for bus terminals & factory floors; and 120 mm (M-55) for container terminals, ports, and heavy docks."
    },
    {
      categoryId: "pavers",
      q: "Can fire tenders and SUVs drive over Grass Pavers?",
      a: "Yes. When installed over a properly compacted WMM sub-base, our 80 mm and 100 mm load-bearing Grass Pavers easily support SUVs and emergency fire-tender vehicles while allowing 100% rainwater percolation."
    },
    {
      categoryId: "tiles",
      q: "How do SU-COOL & SU-COOL Plus tiles reduce indoor building heat?",
      a: "SU-COOL tiles are manufactured using high-SRI white cement that reflects solar radiation instead of absorbing it, lowering rooftop surface temperatures, reducing air-conditioning electricity demand, and mitigating the urban heat island effect."
    },
    {
      categoryId: "tiles",
      q: "Do Chequered & Concrete Paving Tiles require polishing after installation?",
      a: "No. Chequered and Concrete Tiles normally do not require any polishing. For routine care, clean with a damp cloth; for stubborn dirt, use mild soap and water. Never expose concrete tiles to acids or harsh chemical cleaners."
    },
    {
      categoryId: "installation",
      q: "What is the recommended mortar ratio and curing time for Paving Tiles?",
      a: "Paving tiles should be laid on a compacted, rough sub-floor using a 1:5 IS-specification cement-sand mortar bed (maximum 2 inches thick) with neat cement slurry bonding, and kept moist/cured for at least 7 days."
    },
    {
      categoryId: "installation",
      q: "Why are Kerb Stones or edge restraints required for Paver installations?",
      a: "Edge restraints (reinforced concrete, kerb stones, or edge pavers bedded in concrete) lock the perimeter of the paved area so bedding sand cannot wash out and outer pavers do not shift under turning vehicle loads."
    },
    {
      categoryId: "installation",
      q: "What is the difference between rigid and flexible paver installation?",
      a: "In flexible paving, pavers rest on 20–25 mm moist washed river sand with dry sand swept into the joints. In rigid paving, joints are grouted using a 1:3 cement/plaster sand slurry mix after thoroughly wetting the pavers, followed by 7 days of cordoned curing."
    },
    {
      categoryId: "ordering",
      q: "How much extra quantity should I order for cutting and site wastage?",
      a: "Clients are advised to order 4% to 5% extra tiles/pavers to cover cutting and site wastage. Always share total project quantities upfront so we can manufacture your complete lot in a single batch for uniform colour."
    },
    {
      categoryId: "ordering",
      q: "Does Super Tiles set up mobile manufacturing plants at customer project sites?",
      a: "Yes. For large highway, industrial, or township projects, Super Tiles can deploy automated mobile plants directly at the customer site, significantly reducing logistics cost and ensuring faster delivery."
    }
  ]
};
