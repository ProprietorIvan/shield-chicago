export type Trade = {
  slug: string;
  /** restoration = emergency water damage; protection = fixes that stop the next flood. */
  family: "restoration" | "protection";
  numeral: string;
  name: string;
  blurb: string;
  promise: string;
  steps: string[];
  image: string;
  alt: string;
  pill: string;
  heroLead: string;
  heroAccent: string;
  cta: string;
  whyTitle: string;
  whyImage: string;
  whyPoints: string[];
  offerings?: { title: string; points: string[] }[];
};

export const TRADES: Trade[] = [
  {
    slug: "pump-out",
    family: "restoration",
    numeral: "01",
    name: "Standing-water pump-out",
    blurb:
      "Sewage backups, burst stacks, and cloudburst basements. We pull the water before it climbs the drywall.",
    promise:
      "Commercial pumps and extractors, not shop-vacs. We keep moving until the floor is a damp film, not a pool.",
    steps: [
      "Find the source and shut what can be shut",
      "Extract standing water from living space, basement, and cavities",
      "Set containment so the rest of the building stays clean",
      "Hand off to dry-out with moisture readings, not a guess",
    ],
    image: "/photos/homepage/shield-emergency-water-damage-extraction.jpg",
    alt: "Emergency water extraction on a Chicago property",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Emergency",
    heroAccent: "Water Extraction",
    cta: "Call Now - Available 24/7",
    whyTitle: "Why Chicago calls Shield first",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Commercial pumps — not shop-vacs",
      "Containment so the rest of the building stays clean",
      "Hand-off to dry-out with moisture readings",
      "60-minute response across the city",
    ],
  },
  {
    slug: "dry-out",
    family: "restoration",
    numeral: "02",
    name: "Structural dry-out",
    blurb:
      "Air movers and dehumidifiers until wood, plaster, and subfloor actually read dry — Chicago humidity included.",
    promise:
      "We meter daily. Equipment stays until the numbers, not the calendar, say the building is safe to close up.",
    steps: [
      "Map wet materials with meters, not a flashlight",
      "Open only what will not dry in place",
      "Run a closed drying system sized for the space",
      "Record readings so insurance and the GC are looking at the same sheet",
    ],
    image: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    alt: "Structural drying equipment in a home",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Professional",
    heroAccent: "Moisture Extraction & Recovery",
    cta: "Call Now - Available 24/7",
    whyTitle: "Why We're Chicago's #1 Choice",
    whyImage: "/photos/homepage/commercial-dehumidifiers-water-damage-drying.jpg",
    whyPoints: [
      "Up to 240 pints of water removed per day",
      "Thermal imaging finds hidden moisture",
      "24/7 monitoring prevents mold growth",
      "Equipment stays until the meters agree",
    ],
  },
  {
    slug: "floors",
    family: "restoration",
    numeral: "03",
    name: "Floors, carpet, and subfloor",
    blurb:
      "Oak, maple, luxury vinyl, tile, and carpet pad in bungalows and Loop offices. Salvage first, replace only what is gone.",
    promise:
      "We do not tear out a floor that will mill back. We do not leave a pad that will smell in August.",
    steps: [
      "Lift carpet and pad, bag what cannot be saved",
      "Dry or sister the subfloor",
      "Cupping, crowning, and finish work on hardwood",
      "Reset transitions so the room walks normally",
    ],
    image: "/photos/homepage/floor-and-carpet-restoration-after-water-damage.jpg",
    alt: "Floor and carpet restoration after water damage",
    pill: "Complete Restoration Within 48 Hours",
    heroLead: "Master",
    heroAccent: "Floor & Carpet Restoration",
    cta: "Start Your Restoration Today",
    whyTitle: "Salvage first. Replace only what is gone.",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Hardwood, carpet, tile, and subfloor",
      "Cupping and crowning addressed on oak and maple",
      "Pad that will smell in August gets pulled",
      "Transitions reset so the room walks normally",
    ],
    offerings: [
      {
        title: "Hardwood Floors",
        points: [
          "Complete water extraction",
          "Expert sanding and refinishing",
          "Cupping and buckling restoration",
          "Color matching on oak and maple",
        ],
      },
      {
        title: "Carpet & Padding",
        points: [
          "Lift, extract, or replace",
          "Odor elimination",
          "Fresh padding when the old pad will smell",
          "Thorough sanitization",
        ],
      },
      {
        title: "Tile & Grout",
        points: [
          "Grout restoration",
          "Seamless tile replacement",
          "Advanced cleaning",
          "Anti-microbial protection",
        ],
      },
      {
        title: "Subfloor Systems",
        points: [
          "Structural drying",
          "Mold prevention",
          "Sister or replace what will not mill back",
          "Transitions reset so the room walks normally",
        ],
      },
    ],
  },
  {
    slug: "walls",
    family: "restoration",
    numeral: "04",
    name: "Walls, plaster, and paint",
    blurb:
      "Chicago plaster, lath, and modern drywall. Cut to the line, rebuild, texture, and paint so the patch disappears.",
    promise:
      "Flood lines get cut square. New board is taped, mudded, and painted to the existing sheen — not a ‘close enough’ rectangle.",
    steps: [
      "Strip wet board and insulation to a clean line",
      "Treat cavities, then close only when dry",
      "Match texture on plaster and knockdown",
      "Prime and paint the full plane so you do not see a map of the loss",
    ],
    image: "/photos/homepage/drywall-and-paint-repair-after-water-damage.jpg",
    alt: "Drywall repair and painting after water damage",
    pill: "Professional Drywall & Paint Services",
    heroLead: "Expert",
    heroAccent: "Water Damage Restoration",
    cta: "Get Emergency Service",
    whyTitle: "Guaranteed Results",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Complete water damage assessment",
      "Cut to a clean line — not a map of the loss",
      "Texture matching on plaster and knockdown",
      "Prime and paint the full plane",
    ],
    offerings: [
      {
        title: "Water Damage Repair",
        points: [
          "Emergency water extraction",
          "Structural drying",
          "Mold prevention",
          "Complete restoration",
        ],
      },
      {
        title: "Drywall Restoration",
        points: [
          "Water-damaged wall removal",
          "Moisture barrier installation",
          "New drywall installation",
          "Perfect finish matching",
        ],
      },
      {
        title: "Painting Services",
        points: [
          "Surface preparation",
          "Water damage sealing",
          "Color matching",
          "Complete repainting",
        ],
      },
      {
        title: "Additional Services",
        points: [
          "Texture matching",
          "Ceiling repair",
          "Baseboard replacement",
          "Trim restoration",
        ],
      },
    ],
  },
  {
    slug: "wet-rooms",
    family: "restoration",
    numeral: "05",
    name: "Kitchens and baths",
    blurb:
      "Supply-line failures, overflowing tubs, and dishwasher floods. Cabinets, vanities, and finishes put back in working order.",
    promise:
      "Wet-room losses are not a living-room dry-out. We pull kick plates, check the toe-kick, and rebuild the wet box correctly.",
    steps: [
      "Remove saturated cabinets and swollen box construction",
      "Dry the cavity behind the kitchen and bath",
      "Reset counters, fixtures, and trim",
      "Coordinate with your plumber if the break is still live",
    ],
    image: "/photos/homepage/kitchen-water-damage-repair-nyc.jpg",
    alt: "Kitchen and bath restoration after water damage",
    pill: "Expert Kitchen & Bath Restoration",
    heroLead: "Transform Your",
    heroAccent: "Kitchen & Bath",
    cta: "Start Your Transformation",
    whyTitle: "Wet-room losses done correctly",
    whyImage: "/photos/homepage/drywall-and-paint-repair-after-water-damage.jpg",
    whyPoints: [
      "Kick plates and toe-kicks opened and dried",
      "Swollen cabinet boxes replaced",
      "Counters, fixtures, and trim reset",
      "Plumber coordination if the break is still live",
    ],
    offerings: [
      {
        title: "Kitchen Restoration",
        points: [
          "Cabinet refinishing and repair",
          "Countertop restoration",
          "Tile and backsplash renewal",
          "Toe-kick and kick-plate dry-out",
        ],
      },
      {
        title: "Bathroom Revival",
        points: [
          "Tile and grout restoration",
          "Fixture updates",
          "Vanity refinishing",
          "Waterproofing at the wet box",
        ],
      },
      {
        title: "Surface Treatments",
        points: [
          "Natural stone restoration",
          "Ceramic tile repair",
          "Countertop refinishing",
          "Trim and finish work",
        ],
      },
      {
        title: "Additional Services",
        points: [
          "Plumbing coordination",
          "Appliance integration",
          "Hardware replacement",
          "Custom finish matching",
        ],
      },
    ],
  },
  {
    slug: "sewage-backup",
    family: "restoration",
    numeral: "06",
    name: "Sewage backup cleanup",
    blurb:
      "Floor drains, toilets, and main-line backups in Chicago basements. Contaminated water out, affected materials removed, every surface sanitized.",
    promise:
      "Sewage is a health problem before it is a flooring problem. We contain it, pull it, and sanitize to a documented standard before anything goes back.",
    steps: [
      "Keep people and pets out, then contain the area",
      "Extract sewage and remove porous materials it touched",
      "Clean and apply antimicrobial to every affected surface",
      "Dry with meters and document it all for the claim",
    ],
    image: "/photos/homepage/shield-emergency-water-damage-extraction.jpg",
    alt: "Sewage backup cleanup in a Chicago basement",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Emergency",
    heroAccent: "Sewage Backup Cleanup",
    cta: "Call Now - Available 24/7",
    whyTitle: "Contained, sanitized, documented",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Crews in full protective equipment",
      "Containment keeps the rest of the house clean",
      "Contaminated drywall, pad, and insulation removed",
      "Photo and moisture file for your insurance",
    ],
    offerings: [
      {
        title: "Floor Drain Backups",
        points: [
          "Storm surcharge and clogged laterals",
          "Basement slab and wall cleanup",
          "Carpet and pad removal",
          "Antimicrobial treatment",
        ],
      },
      {
        title: "Toilet & Fixture Overflows",
        points: [
          "Bathroom and below-floor cleanup",
          "Ceiling checks on the floor below",
          "Subfloor drying",
          "Odor control",
        ],
      },
      {
        title: "Main Line Backups",
        points: [
          "Two-flats and multi-unit buildings",
          "Coordination with your plumber",
          "Unit-by-unit documentation",
          "Common area cleanup",
        ],
      },
      {
        title: "After the Cleanup",
        points: [
          "Structural drying to a metered dry",
          "Drywall, trim, and flooring rebuilt",
          "Backflow and waterproofing advice",
          "Warranty on restoration work",
        ],
      },
    ],
  },
  {
    slug: "burst-pipe",
    family: "restoration",
    numeral: "07",
    name: "Burst pipe water damage",
    blurb:
      "Frozen pipes, failed supply lines, water heaters, and washer hoses. We stop the spread, find where the water went, and dry it before it turns into mold.",
    promise:
      "Water from a burst pipe travels inside walls and under floors. We follow it with meters and thermal imaging, not guesses, and dry what we find.",
    steps: [
      "Confirm the water is shut off and the area is safe",
      "Extract standing water from floors and cavities",
      "Map hidden moisture in walls, ceilings, and subfloor",
      "Dry, document, and rebuild what could not be saved",
    ],
    image: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    alt: "Drying equipment after a burst pipe in a Chicago home",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Burst Pipe",
    heroAccent: "Water Damage Repair",
    cta: "Call Now - Available 24/7",
    whyTitle: "Follow the water, not a guess",
    whyImage: "/photos/homepage/commercial-dehumidifiers-water-damage-drying.jpg",
    whyPoints: [
      "Thermal imaging finds water behind walls",
      "Commercial extraction and drying equipment",
      "Moisture map for your insurance adjuster",
      "Walls, floors, and cabinets rebuilt after drying",
    ],
    offerings: [
      {
        title: "Frozen Pipe Bursts",
        points: [
          "Exterior walls and crawlspaces",
          "Winter vacancies and vacant units",
          "Ceiling and wall cavity drying",
          "Coordination with your plumber",
        ],
      },
      {
        title: "Supply Line & Appliance Leaks",
        points: [
          "Water heaters and washer hoses",
          "Dishwasher and fridge lines",
          "Under-cabinet and subfloor drying",
          "Cabinet removal only when needed",
        ],
      },
      {
        title: "Hidden Moisture",
        points: [
          "Thermal imaging",
          "Pin and pinless meters",
          "Controlled openings, not demolition",
          "Daily readings until dry",
        ],
      },
      {
        title: "Rebuild",
        points: [
          "Drywall, plaster, and paint",
          "Flooring and trim",
          "One company from extraction to finish",
          "Warranty on restoration work",
        ],
      },
    ],
  },
  {
    slug: "basement-flooding",
    family: "restoration",
    numeral: "08",
    name: "Basement flooding",
    blurb:
      "Cloudbursts, failed sump pumps, and seepage through old foundations. Chicago basements are our most common call, finished or not.",
    promise:
      "A flooded basement is pumped, dried, and rebuilt in order. We do not close walls on a wet slab, and we tell you why it flooded.",
    steps: [
      "Pump out standing water with commercial equipment",
      "Remove wet carpet, pad, and drywall below the waterline",
      "Dry the slab, walls, and framing to a metered reading",
      "Rebuild and advise on keeping the next storm out",
    ],
    image: "/photos/homepage/shield-emergency-water-damage-extraction.jpg",
    alt: "Pumping water out of a flooded Chicago basement",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Flooded",
    heroAccent: "Basement Cleanup & Repair",
    cta: "Call Now - Available 24/7",
    whyTitle: "Why Chicago basements call Shield",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Commercial pumps, not shop-vacs",
      "Slab and wall drying measured daily",
      "Finished basements rebuilt after drying",
      "Waterproofing advice once it is dry",
    ],
    offerings: [
      {
        title: "Storm & Cloudburst Flooding",
        points: [
          "Overland water and window wells",
          "Floor drain surcharge",
          "Fast pump-out",
          "Contents moved and protected",
        ],
      },
      {
        title: "Sump Pump Failures",
        points: [
          "Power outage and float failures",
          "Pit overflow cleanup",
          "Slab and wall drying",
          "Pump replacement guidance",
        ],
      },
      {
        title: "Finished Basements",
        points: [
          "Carpet, pad, and LVP",
          "Drywall cut above the waterline",
          "Insulation removal",
          "Full rebuild after drying",
        ],
      },
      {
        title: "Keep It Dry",
        points: [
          "Source named correctly",
          "Backflow and drainage options",
          "Interior waterproofing where it failed",
          "Insurance documentation",
        ],
      },
    ],
  },
  {
    slug: "ceiling-leak",
    family: "restoration",
    numeral: "09",
    name: "Ceiling leaks and water stains",
    blurb:
      "Water through the ceiling from the unit above, a bathroom, or the roof. We protect the room, find the source, and dry the ceiling before it sags.",
    promise:
      "A wet ceiling can come down. We make it safe first, then dry, repair, and paint so you cannot tell where the leak was.",
    steps: [
      "Protect furniture and check the ceiling is safe",
      "Trace the source above, from a unit, bath, or roof",
      "Dry the ceiling cavity with meters and thermal imaging",
      "Patch, skim, and paint to match",
    ],
    image: "/photos/homepage/drywall-and-paint-repair-after-water-damage.jpg",
    alt: "Ceiling water damage repair in a Chicago home",
    pill: "Available Now - 60 Minute Response",
    heroLead: "Ceiling Leak",
    heroAccent: "Water Damage Repair",
    cta: "Call Now - Available 24/7",
    whyTitle: "Safe first, then invisible",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "Sagging ceilings made safe first",
      "Source traced before we repair",
      "Cause and moisture report for condo boards and insurers",
      "Patch, skim, and paint to match",
    ],
    offerings: [
      {
        title: "Leaks From Above",
        points: [
          "Condo and apartment units",
          "Upstairs bathrooms and kitchens",
          "Cause report for the building",
          "Coordination with management",
        ],
      },
      {
        title: "Roof & Ice Dam Leaks",
        points: [
          "Top-floor ceilings",
          "Attic insulation checks",
          "Temporary protection",
          "Drying before repair",
        ],
      },
      {
        title: "Plaster & Drywall",
        points: [
          "Plaster ceilings in older homes",
          "Drywall cut and replaced",
          "Skim coat and texture match",
          "Stain-blocking primer and paint",
        ],
      },
      {
        title: "Documentation",
        points: [
          "Photos before and after",
          "Moisture readings",
          "Clear written scope",
          "Warranty on restoration work",
        ],
      },
    ],
  },
  {
    slug: "commercial",
    family: "restoration",
    numeral: "10",
    name: "Commercial water damage",
    blurb:
      "Offices, restaurants, retail, and multi-unit buildings. We work around your hours and give property managers one point of contact.",
    promise:
      "A flooded business loses money every hour it is closed. We extract fast, set drying around your schedule, and keep the paperwork clean.",
    steps: [
      "Crew on site with commercial pumps and extractors",
      "Contain affected areas so the rest can stay open",
      "Dry on a plan built around your hours",
      "Daily moisture logs and photo reports for managers",
    ],
    image: "/photos/homepage/commercial-dehumidifiers-water-damage-drying.jpg",
    alt: "Commercial dehumidifiers drying a Chicago office",
    pill: "24/7 Commercial Response",
    heroLead: "Commercial",
    heroAccent: "Water Damage Restoration",
    cta: "Call Now - Available 24/7",
    whyTitle: "Built for property managers",
    whyImage: "/photos/homepage/structural-drying-air-movers-water-damage.jpg",
    whyPoints: [
      "One point of contact for the whole job",
      "Drying planned around business hours",
      "Daily moisture logs and photo reports",
      "Loop high-rises to neighborhood storefronts",
    ],
    offerings: [
      {
        title: "Offices & High-Rises",
        points: [
          "Riser and sprinkler leaks",
          "Floor-by-floor containment",
          "After-hours work",
          "Tenant communication support",
        ],
      },
      {
        title: "Restaurants & Retail",
        points: [
          "Kitchen and dining room floods",
          "Walk-in and equipment leaks",
          "Fast reopen planning",
          "Sanitizing where required",
        ],
      },
      {
        title: "Multi-Unit Buildings",
        points: [
          "Two-flats to large buildings",
          "Unit-by-unit documentation",
          "Common area cleanup",
          "Coordination with management",
        ],
      },
      {
        title: "Reporting",
        points: [
          "Daily moisture logs",
          "Photo reports",
          "Clear written scope",
          "Insurance-ready documentation",
        ],
      },
    ],
  },
  {
    slug: "waterproofing",
    family: "protection",
    numeral: "11",
    name: "Basement waterproofing",
    blurb:
      "Interior drain tile, sump and battery-backup pumps, and wall membranes for Chicago basements that take water every heavy rain.",
    promise:
      "We find where the water gets in first, then size the drain tile, pump and membrane to your basement, not to a package price.",
    steps: [
      "Inspect walls, the floor joint, grading and the sump with moisture readings",
      "Written plan and quote before any work starts",
      "Licensed crew installs drain tile, sump, backup pump and membrane",
      "Test the system with water and hand you the warranty",
    ],
    image: "/images/before-after/waterproofing-after.jpg",
    alt: "Waterproofed Chicago basement with interior drain tile and a sealed sump",
    pill: "Chicago Basement Waterproofing",
    heroLead: "Basement",
    heroAccent: "Waterproofing",
    cta: "Book a Basement Inspection",
    whyTitle: "Fixed at the cause, not painted over",
    whyImage: "/images/before-after/flood-control-after.jpg",
    whyPoints: [
      "Drain tile and sump sized to the basement",
      "Battery backup for when the power goes out in a storm",
      "Membrane where the wall wicks, not a coating everywhere",
      "Written warranty on the installed system",
    ],
    offerings: [
      {
        title: "Interior Drain Tile",
        points: [
          "Perforated pipe along the footing",
          "Channel cut and re-poured flush",
          "Routed to a sealed sump basin",
          "Cleanout ports for future service",
        ],
      },
      {
        title: "Sump & Backup Pumps",
        points: [
          "Primary pump replaced or upsized",
          "Battery backup pump with alarm",
          "Check valve and discharge line",
          "Sealed, radon-ready sump lid",
        ],
      },
      {
        title: "Walls & Window Wells",
        points: [
          "Dimple membrane on wicking walls",
          "Crack sealing where water weeps",
          "Window well drains and covers",
          "Downspout and grading advice",
        ],
      },
      {
        title: "After a Flood",
        points: [
          "Installed once the basement is dry",
          "Same file as your cleanup job",
          "Photos and plan for your records",
          "Yearly pump test available",
        ],
      },
    ],
  },
  {
    slug: "flood-control",
    family: "protection",
    numeral: "12",
    name: "Overhead sewers and backwater valves",
    blurb:
      "Stop the city sewer coming up your floor drain. Backwater valves and full overhead sewer conversions for bungalows, two-flats and houses.",
    promise:
      "In a combined-sewer city the floor drain is the weak point. An overhead sewer lifts your basement drains above the street sewer, so a storm surcharge has nowhere to go.",
    steps: [
      "Camera the main sewer line and map every basement drain",
      "Recommend a backwater valve or a full overhead conversion",
      "Licensed plumbing crew installs it under permit",
      "Flood test, permit sign-off and a yearly valve check",
    ],
    image: "/images/before-after/flood-control-after.jpg",
    alt: "Overhead sewer conversion in a Chicago basement with a sealed ejector pit",
    pill: "Sewer Backup Prevention",
    heroLead: "Overhead Sewers &",
    heroAccent: "Backwater Valves",
    cta: "Book a Sewer Inspection",
    whyTitle: "The fix for Chicago sewer backups",
    whyImage: "/images/before-after/waterproofing-after.jpg",
    whyPoints: [
      "Built for combined-sewer surcharge",
      "Ejector pit and pump sized to the house",
      "Permitted, licensed plumbing work",
      "Some suburbs refund up to $7,500",
    ],
    offerings: [
      {
        title: "Overhead Sewer Conversion",
        points: [
          "Basement drains re-routed overhead",
          "Sealed ejector pit and pump",
          "Floor drain standpipe",
          "Permit and city inspection",
        ],
      },
      {
        title: "Backwater Valves",
        points: [
          "Installed on the main line",
          "Access cover for clean-outs",
          "Right fit where an overhead isn't needed",
          "Yearly valve check",
        ],
      },
      {
        title: "Sewer Camera Inspection",
        points: [
          "Recorded video of the main line",
          "Roots, cracks and sags found",
          "Clear written findings",
          "Done before we quote",
        ],
      },
      {
        title: "Rebates & Records",
        points: [
          "Glenview and Mount Prospect refund half, up to $7,500",
          "Ask us about your village's program",
          "Photos and invoices for your files",
          "Pairs with sewer backup cleanup",
        ],
      },
    ],
  },
  {
    slug: "foundation-repair",
    family: "protection",
    numeral: "13",
    name: "Foundation crack and wall repair",
    blurb:
      "Leaking cracks injected and sealed, bowing walls braced with carbon fiber or steel, so the foundation stops letting water in.",
    promise:
      "Most leaking cracks in poured walls are a one-day injection. Bowing or settling walls need bracing, and we tell you which you have before you pay for either.",
    steps: [
      "Measure and photograph every crack and any bowing",
      "Inject leaking cracks with polyurethane or epoxy",
      "Brace bowing walls with carbon fiber straps or steel",
      "Written warranty on the sealed cracks",
    ],
    image: "/images/before-after/foundation-repair-after.jpg",
    alt: "Foundation crack sealed and braced with carbon fiber straps",
    pill: "Foundation Repair",
    heroLead: "Foundation",
    heroAccent: "Crack & Wall Repair",
    cta: "Book a Foundation Inspection",
    whyTitle: "Sealed from the inside, braced where it moves",
    whyImage: "/images/before-after/waterproofing-after.jpg",
    whyPoints: [
      "Crack injection on poured concrete walls",
      "Carbon fiber and steel wall bracing",
      "An honest call on what is only cosmetic",
      "Written warranty on sealed cracks",
    ],
    offerings: [
      {
        title: "Crack Injection",
        points: [
          "Polyurethane for leaking cracks",
          "Epoxy where strength matters",
          "Ports ground flush after curing",
          "Usually done in a day",
        ],
      },
      {
        title: "Wall Bracing",
        points: [
          "Carbon fiber straps",
          "Steel beams for heavier bowing",
          "Measured before and after",
          "No exterior digging",
        ],
      },
      {
        title: "Block & Brick Foundations",
        points: [
          "Mortar joints repointed",
          "Seepage sealed",
          "Interior drainage where needed",
          "Common in older two-flats",
        ],
      },
      {
        title: "Settling",
        points: [
          "Settling corners assessed",
          "Structural engineer when it is needed",
          "Clear scope before any work",
          "Planned with waterproofing",
        ],
      },
    ],
  },
  {
    slug: "radon-mitigation",
    family: "protection",
    numeral: "14",
    name: "Radon testing and mitigation",
    blurb:
      "Radon is common in Illinois basements and you cannot see or smell it. We test, install a sub-slab system, then test again.",
    promise:
      "A licensed mitigator tests first, then seals the sump and slab cracks and installs a vent pipe, fan and gauge you can read. A retest proves the level came down.",
    steps: [
      "Radon test in the lowest lived-in level",
      "Seal the sump, slab cracks and joints",
      "Install the vent pipe and fan with a U-tube gauge",
      "Retest after install to confirm the level dropped",
    ],
    image: "/images/before-after/radon-mitigation-after.jpg",
    alt: "Radon mitigation system with a sealed sump and vent pipe in a basement",
    pill: "Radon Mitigation",
    heroLead: "Radon",
    heroAccent: "Testing & Mitigation",
    cta: "Book a Radon Test",
    whyTitle: "Tested, fixed, then tested again",
    whyImage: "/images/before-after/waterproofing-after.jpg",
    whyPoints: [
      "Illinois-licensed radon mitigation",
      "Sealed sump lid that still works with your pump",
      "Quiet fan and a gauge you can read",
      "Retest after every install",
    ],
    offerings: [
      {
        title: "Testing",
        points: [
          "Short-term radon test",
          "Placed in the lowest lived-in level",
          "Results explained plainly",
          "Retest after mitigation",
        ],
      },
      {
        title: "Sub-Slab System",
        points: [
          "Vent pipe from below the slab",
          "Inline fan, routed out of sight",
          "U-tube gauge on the pipe",
          "Discharge above the roofline",
        ],
      },
      {
        title: "Sealing",
        points: [
          "Airtight sump lid",
          "Slab cracks and joints sealed",
          "Floor drain seals",
          "Works with new waterproofing",
        ],
      },
      {
        title: "Selling or Buying",
        points: [
          "Tests for real estate deals",
          "Quick install before closing",
          "Documentation for the buyer",
          "Yearly check available",
        ],
      },
    ],
  },
  {
    slug: "sewer-lining",
    family: "protection",
    numeral: "15",
    name: "Sewer camera and trenchless lining",
    blurb:
      "Camera the main line, then reline cracked or root-filled clay pipe from the inside, without digging up the yard.",
    promise:
      "Old Chicago clay sewers crack and fill with roots. A cured-in-place liner turns the old pipe into a new one with little or no digging.",
    steps: [
      "Camera the line and record the video",
      "Clear roots and debris",
      "Install a cured-in-place liner from the cleanout",
      "Camera it again so you see the finished pipe",
    ],
    image: "/images/before-after/sewer-lining-after.jpg",
    alt: "Inside of a sewer line after trenchless lining",
    pill: "Trenchless Sewer Repair",
    heroLead: "Sewer Camera &",
    heroAccent: "Trenchless Lining",
    cta: "Book a Sewer Camera Inspection",
    whyTitle: "A new pipe inside the old one",
    whyImage: "/images/before-after/flood-control-after.jpg",
    whyPoints: [
      "Recorded camera inspection first",
      "Roots cleared before lining",
      "Little or no digging",
      "Before and after video for your records",
    ],
    offerings: [
      {
        title: "Camera Inspection",
        points: [
          "Video of the full main line",
          "Cracks, offsets and roots located",
          "Depth and distance marked",
          "Findings in writing",
        ],
      },
      {
        title: "Root & Debris Clearing",
        points: [
          "Roots cut back to the wall",
          "Scale and grease cleared",
          "Line flushed before lining",
          "Camera check after clearing",
        ],
      },
      {
        title: "Trenchless Lining",
        points: [
          "Cured-in-place liner",
          "Seals cracks and joints",
          "Keeps the yard and driveway",
          "Final camera video",
        ],
      },
      {
        title: "Backup Prevention",
        points: [
          "Pairs with a backwater valve",
          "Or a full overhead sewer",
          "One plan for the whole house",
          "Cleanup if it already backed up",
        ],
      },
    ],
  },
];

export const RESTORATION_TRADES = TRADES.filter((trade) => trade.family === "restoration");
export const PROTECTION_TRADES = TRADES.filter((trade) => trade.family === "protection");

export function tradeBySlug(slug: string) {
  return TRADES.find((trade) => trade.slug === slug);
}
