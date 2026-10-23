// Generated example repairs (labelled "Example repair" on the page), not
// customer jobs: each "after" is an edit of its own "before", aligned and
// colour-matched so only the damage changes under the slider.
const dir = "/images/before-after";

export type BeforeAfterPair = {
  id: string;
  /** Short tab label, e.g. "Ceiling leak". */
  label: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  /** One line under the image: what was wrong and what was done. */
  caption: string;
};

function pair(
  id: string,
  label: string,
  beforeAlt: string,
  afterAlt: string,
  caption: string,
): BeforeAfterPair {
  return {
    id,
    label,
    before: `${dir}/${id}-before.jpg`,
    after: `${dir}/${id}-after.jpg`,
    beforeAlt,
    afterAlt,
    caption,
  };
}

/** Water damage restoration: the emergency landers. */
export const RESTORATION_PAIRS: BeforeAfterPair[] = [
  pair(
    "basement-flood",
    "Basement flood",
    "Finished bungalow basement with storm water over the carpet",
    "The same basement rebuilt: new carpet, new lower drywall and baseboards, fully dry",
    "Storm flooding: water pumped out, carpet and lower walls replaced, room dried and rebuilt.",
  ),
  pair(
    "sewage-backup",
    "Sewage backup",
    "Two-flat basement with sewage pooled around the floor drain",
    "The same basement cleaned and disinfected, with a dry sealed floor and painted walls",
    "Sewer backup: contaminated water removed, everything disinfected, floor and walls restored.",
  ),
  pair(
    "burst-pipe",
    "Burst pipe",
    "Bungalow kitchen with water on the floor from a frozen pipe under the sink",
    "The same kitchen restored with a dry floor and a rebuilt sink cabinet",
    "Frozen pipe under the sink: water extracted, cabinet rebuilt, floor dried and refinished.",
  ),
  pair(
    "ceiling-leak",
    "Ceiling leak",
    "Greystone condo living room with a stained, sagging ceiling dripping into a bucket",
    "The same living room with a smooth painted ceiling and a dry refinished floor",
    "Leak from the unit above: ceiling opened, dried, rebuilt and painted; floor refinished.",
  ),
  pair(
    "water-damage",
    "Hidden leak",
    "North Shore hallway with cupped oak flooring and swollen baseboards",
    "The same hallway with flat refinished oak, new baseboards and repainted walls",
    "Hidden leak in the wall: buckled floor dried and refinished, baseboards and walls rebuilt.",
  ),
];

/** Basement protection: the fixes that stop the next flood. */
export const PROTECTION_PAIRS: BeforeAfterPair[] = [
  pair(
    "flood-control",
    "Overhead sewer",
    "Bungalow basement with sewer water coming up through the floor drain",
    "The same basement after an overhead sewer conversion: sealed ejector pit and new drain lines",
    "Sewer coming up the floor drain: overhead sewer installed, so a surcharge has nowhere to go.",
  ),
  pair(
    "waterproofing",
    "Waterproofing",
    "Basement wall seeping water at the floor joint, with white mineral streaks",
    "The same basement with interior drain tile, a wall membrane and a sealed sump",
    "Water along the wall every storm: drain tile, membrane and a sealed sump with backup pump.",
  ),
  pair(
    "foundation-repair",
    "Foundation crack",
    "Poured foundation wall with a diagonal crack weeping water",
    "The same wall with the crack injected and sealed and carbon fiber straps across it",
    "Leaking crack: injected and sealed from the inside, wall braced with carbon fiber straps.",
  ),
  pair(
    "radon-mitigation",
    "Radon",
    "Basement corner with an open sump pit and cracked slab",
    "The same corner with a sealed sump lid, sealed cracks and a radon vent pipe with a gauge",
    "High radon test: sump and cracks sealed, sub-slab vent and fan installed, retested.",
  ),
  pair(
    "sewer-lining",
    "Sewer line",
    "Camera view inside a cracked clay sewer pipe with tree roots",
    "The same pipe after trenchless lining: smooth and round",
    "Root-filled clay sewer: roots cleared and the line relined from the inside, no digging.",
  ),
];

/** Pair a lander opens on. Unknown slugs fall back to the hidden-leak pair. */
const FIRST_BY_SLUG: Record<string, string> = {
  "pump-out": "basement-flood",
  "dry-out": "water-damage",
  floors: "water-damage",
  walls: "ceiling-leak",
  "wet-rooms": "burst-pipe",
  "sewage-backup": "sewage-backup",
  "burst-pipe": "burst-pipe",
  "basement-flooding": "basement-flood",
  "ceiling-leak": "ceiling-leak",
  commercial: "water-damage",
  waterproofing: "waterproofing",
  "flood-control": "flood-control",
  "foundation-repair": "foundation-repair",
  "radon-mitigation": "radon-mitigation",
  "sewer-lining": "sewer-lining",
};

export function beforeAfterFirstId(slug?: string): string {
  return (slug && FIRST_BY_SLUG[slug]) || "water-damage";
}
