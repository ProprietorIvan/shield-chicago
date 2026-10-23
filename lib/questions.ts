export type Question = { q: string; a: string };

export const QUESTIONS: Question[] = [
  {
    q: "How fast can a crew reach my block?",
    a: "Inside Chicago we aim to be on site in under an hour when the board is clear. During a citywide cloudburst the queue is real — you still get a live person, a window, and the next truck that is free.",
  },
  {
    q: "Do you handle sewer backups or only clean water?",
    a: "Both. Combined-sewer surcharge is a Chicago specialty, not a footnote. Category 3 water gets contained, extracted, and disposed of as contaminated. We will tell you on the first call which category we think you have.",
  },
  {
    q: "Will you work with my insurer?",
    a: "Yes. We document the loss, the moisture map, and the rebuild so the file is readable. We do not pretend to be your public adjuster. We do the work and the paperwork the carrier actually asks for.",
  },
  {
    q: "Can you save the hardwood?",
    a: "Sometimes. Cupped oak in a bungalow often comes back if we dry the subfloor and wait. Swollen particle-board cabinets and pad usually do not. We say which is which before we demo.",
  },
  {
    q: "Do I need to be home?",
    a: "Someone with keys has to let us in. After the first visit, equipment can run while you are at work if we have access and a place to park the truck.",
  },
  {
    q: "What should I do before you arrive?",
    a: "If it is safe: kill power to wet rooms, stop the water at the valve, lift what you can onto blocks, and photograph everything. Do not mix sewage with a household vacuum. Do not run the HVAC until we say the coils are not feeding the rest of the house.",
  },
  {
    q: "Are you a local Chicago crew?",
    a: "Yes. Shield Chicago dispatches from Center Dispatch on Carroll Avenue — Chicago crews and trucks that work this city’s bungalows, two-flats, and high-rises, and its combined sewers, every day.",
  },
  {
    q: "Can you stop my basement flooding again?",
    a: "Usually, yes. Once the basement is dry we find out why it took water: the sewer coming up the floor drain, groundwater at the wall, a crack or a failed sump pump. Then we quote the fix, from a backwater valve or overhead sewer to drain tile and a battery backup pump.",
  },
];


/** FAQ for the basement protection pages. */
export const PROTECTION_QUESTIONS: Question[] = [
  {
    q: "Why does my Chicago basement keep flooding?",
    a: "Usually one of three things: the combined sewer surcharges and comes up the floor drain, groundwater pushes in at the wall-floor joint or through cracks, or the sump pump fails in a storm. Each has a different fix, so we inspect before we quote.",
  },
  {
    q: "Overhead sewer or backwater valve?",
    a: "A backwater valve is the smaller job and suits many houses. An overhead sewer is the full fix when the basement has drains, a bathroom or laundry below the street sewer. The camera inspection tells us which you need.",
  },
  {
    q: "Does my village give a rebate?",
    a: "Several suburbs refund part of the cost. Glenview and Mount Prospect refund half of an overhead sewer, up to $7,500. Ask us and we will check your village's program before you commit.",
  },
  {
    q: "Who does the work?",
    a: "Licensed crews for each trade: waterproofing, plumbing, foundation and radon. Shield runs the job from inspection to warranty, so you have one contact and one warranty.",
  },
  {
    q: "Is radon a problem in Illinois?",
    a: "Radon is common in Illinois homes and you cannot see or smell it. A short test tells you. If it is high, a sub-slab system brings it down, and a retest proves it worked.",
  },
  {
    q: "My basement is wet right now. Can you help?",
    a: "Yes. Shield is a 24/7 water damage company first. We pump out and dry the basement now, then fix why it flooded.",
  },
];

/** schema.org FAQPage for the questions a page actually shows. */
export function faqPageJsonLd(items: Question[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
