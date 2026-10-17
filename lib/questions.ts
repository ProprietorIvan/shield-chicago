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
    q: "Do you mold-treat as part of a water job?",
    a: "If the loss sat long enough to colonize, we address it as part of the dry-out and rebuild. Cosmetic fogging over wet board is not a service we sell.",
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
