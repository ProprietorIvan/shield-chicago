import { SERVICE_PHOTO, ServicePageFrame } from "@/components/service-page-frame";
import { beforeAfterFirstId, PROTECTION_PAIRS, RESTORATION_PAIRS } from "@/lib/before-after";
import { PROTECTION_QUESTIONS } from "@/lib/questions";
import type { Trade } from "@/lib/trades";
import {
  ArrowUpFromLine,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Droplets,
  Fan,
  FileCheck,
  Gauge,
  Hammer,
  Layers,
  Paintbrush,
  Search,
  Shield,
  Sparkles,
  ThermometerSnowflake,
  Timer,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

const FEATURES: Record<string, { icon: LucideIcon; title: string; description: string }[]> = {
  "pump-out": [
    { icon: Droplets, title: "Commercial Extraction", description: "Pumps and extractors until the floor is a damp film, not a pool" },
    { icon: Clock, title: "60-Minute Response", description: "Crews staged to reach Chicago neighborhoods fast" },
    { icon: Shield, title: "Containment", description: "The rest of the building stays clean while we pull the water" },
    { icon: Gauge, title: "Moisture Mapping", description: "Hand-off to dry-out with readings, not a guess" },
  ],
  "dry-out": [
    { icon: Fan, title: "Industrial Air Movers", description: "3x more powerful than standard equipment, placed for maximum moisture removal" },
    { icon: ThermometerSnowflake, title: "Advanced Dehumidifiers", description: "Removes up to 240 pints of water per day — faster than any residential system" },
    { icon: Gauge, title: "Precision Monitoring", description: "Moisture detection that finds hidden water pockets" },
    { icon: Timer, title: "24/7 Active Monitoring", description: "Real-time adjustments prevent secondary damage and mold growth" },
  ],
  floors: [
    { icon: Hammer, title: "Hardwood Restoration", description: "Cupping, crowning, and finish work on oak, maple, and more" },
    { icon: Sparkles, title: "Carpet & Pad", description: "Lift, dry, or replace — pad that will smell in August gets pulled" },
    { icon: Timer, title: "Fast Turnaround", description: "Subfloor dried or sistered so the room walks normally" },
    { icon: Shield, title: "Salvage First", description: "We do not tear out a floor that will mill back" },
  ],
  walls: [
    { icon: Wrench, title: "Expert Restoration", description: "Specialized in water damage repair and restoration" },
    { icon: Paintbrush, title: "Quality Materials", description: "Water-resistant and mold-resistant materials" },
    { icon: Clock, title: "Fast Response", description: "Quick assessment and rapid restoration process" },
    { icon: Shield, title: "Guaranteed Work", description: "Full warranty on restoration services" },
  ],
  "wet-rooms": [
    { icon: Hammer, title: "Cabinet Work", description: "Swollen boxes pulled, cavities dried, boxes reset" },
    { icon: Paintbrush, title: "Finishes", description: "Counters, fixtures, and trim put back in working order" },
    { icon: Clock, title: "Fast Response", description: "Supply-line and overflow losses contained quickly" },
    { icon: Shield, title: "Plumber Coordination", description: "If the break is still live, we work with your plumber" },
  ],
  "sewage-backup": [
    { icon: Shield, title: "Full Containment", description: "The rest of the house stays clean while we work" },
    { icon: Droplets, title: "Sewage Extraction", description: "Contaminated water and materials removed safely" },
    { icon: Sparkles, title: "Sanitized", description: "Antimicrobial treatment on every affected surface" },
    { icon: Clock, title: "60-Minute Response", description: "A person answers 24/7 and a crew rolls" },
  ],
  "burst-pipe": [
    { icon: Search, title: "Thermal Imaging", description: "Finds water hiding behind walls and under floors" },
    { icon: Droplets, title: "Fast Extraction", description: "Standing water out before it spreads further" },
    { icon: Fan, title: "Structural Drying", description: "Air movers and dehumidifiers sized to the loss" },
    { icon: Clock, title: "60-Minute Response", description: "Crews staged to reach Chicago neighborhoods fast" },
  ],
  "basement-flooding": [
    { icon: Droplets, title: "Commercial Pumps", description: "Pump-out that keeps going until the floor is clear" },
    { icon: Gauge, title: "Slab Drying", description: "Concrete and walls metered daily until dry" },
    { icon: Hammer, title: "Basement Rebuild", description: "Drywall, flooring, and trim put back after drying" },
    { icon: Layers, title: "Keep It Dry", description: "Honest advice on why it flooded and what fixes it" },
  ],
  "ceiling-leak": [
    { icon: Shield, title: "Made Safe First", description: "Sagging, wet ceilings checked before anything else" },
    { icon: Search, title: "Source Traced", description: "Unit above, bathroom, or roof, named correctly" },
    { icon: Fan, title: "Cavity Drying", description: "Ceiling dried in place wherever it can be" },
    { icon: Paintbrush, title: "Invisible Repair", description: "Patch, skim, and paint matched to the room" },
  ],
  commercial: [
    { icon: Clock, title: "Around Your Hours", description: "Drying planned so you can stay open" },
    { icon: Shield, title: "Containment", description: "Affected areas sealed off from the rest of the floor" },
    { icon: Gauge, title: "Daily Logs", description: "Moisture readings and photos for managers and insurers" },
    { icon: Wrench, title: "One Contact", description: "A single point of contact from extraction to rebuild" },
  ],
  waterproofing: [
    { icon: Search, title: "Find the Entry Point", description: "Moisture readings on walls, floor joint and sump before any quote" },
    { icon: Layers, title: "Drain Tile & Membrane", description: "Water collected at the footing and led to a sealed sump" },
    { icon: BatteryCharging, title: "Battery Backup", description: "A second pump that keeps running when the storm cuts the power" },
    { icon: Shield, title: "Written Warranty", description: "On the installed system, from one company" },
  ],
  "flood-control": [
    { icon: Search, title: "Sewer Camera First", description: "Recorded video of the main line before we recommend anything" },
    { icon: ArrowUpFromLine, title: "Overhead Sewer", description: "Basement drains lifted above the street sewer" },
    { icon: Wrench, title: "Backwater Valves", description: "A one-way valve where an overhead conversion isn't needed" },
    { icon: FileCheck, title: "Permitted Work", description: "Licensed plumbing crews, permit and inspection included" },
  ],
  "foundation-repair": [
    { icon: Search, title: "Measured, Not Guessed", description: "Every crack and any bowing measured and photographed" },
    { icon: Droplets, title: "Crack Injection", description: "Leaking cracks sealed from the inside, usually in a day" },
    { icon: Layers, title: "Wall Bracing", description: "Carbon fiber straps or steel where the wall is moving" },
    { icon: Shield, title: "Written Warranty", description: "On every sealed crack" },
  ],
  "radon-mitigation": [
    { icon: Gauge, title: "Test First", description: "A short-term test in the lowest lived-in level" },
    { icon: Fan, title: "Sub-Slab System", description: "Vent pipe and quiet fan that pull radon from under the slab" },
    { icon: Layers, title: "Sealed Sump & Cracks", description: "Airtight lid that still works with your sump pump" },
    { icon: FileCheck, title: "Retest to Prove It", description: "Every install is tested again afterwards" },
  ],
  "sewer-lining": [
    { icon: Search, title: "Camera Inspection", description: "Video of the whole line, with problems located by distance" },
    { icon: Wrench, title: "Roots Cleared", description: "Roots and scale cut back before lining" },
    { icon: Layers, title: "Cured-in-Place Liner", description: "A new pipe inside the old one, cracks and joints sealed" },
    { icon: Shield, title: "No Torn-Up Yard", description: "Little or no digging through lawn or driveway" },
  ],
};

export function TradeLander({ trade }: { trade: Trade }) {
  const features = FEATURES[trade.slug] ?? FEATURES["pump-out"];
  const protection = trade.family === "protection";

  return (
    <ServicePageFrame
      breadcrumbs={
        protection
          ? [
              { label: "Basement protection", url: "/basement-protection" },
              { label: trade.name, url: `/work/${trade.slug}` },
            ]
          : [
              { label: "Services", url: "/work" },
              { label: trade.name, url: `/work/${trade.slug}` },
            ]
      }
      pill={trade.pill}
      heroLead={trade.heroLead}
      heroAccent={trade.heroAccent}
      lede={trade.promise}
      cta={trade.cta}
      image={trade.image}
      imageAlt={trade.alt}
      landingPage={trade.slug}
      beforeAfter={
        protection
          ? {
              pairs: PROTECTION_PAIRS,
              firstId: beforeAfterFirstId(trade.slug),
              heading: "Fix it once. Keep the basement dry.",
              sub: "Drag the slider to see the fix: the cause found, the system installed, the basement dry through the next storm.",
            }
          : { pairs: RESTORATION_PAIRS, firstId: beforeAfterFirstId(trade.slug) }
      }
      {...(protection
        ? {
            formTitle: "Book a basement inspection",
            formSubtitle: "We find the cause, then give you a written plan and quote before any work starts",
            submitLabel: "Request an Inspection",
            ctaTitle: "Keep Your Basement Dry for Good",
            ctaCopy: "One company from inspection to warranty",
            faqItems: PROTECTION_QUESTIONS,
            faqSubtitle: "Shield basement protection, serving Chicago and the North Shore.",
          }
        : {})}
    >
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-ink">
              {protection ? "Fixed at the Cause" : "Professional Restoration Services"}
            </h2>
            <p className="text-lg text-ink-soft">{trade.blurb}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="page-card p-6">
                  <div className="text-accent mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-ink-soft">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {trade.offerings ? (
        <section className="py-20 bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-ink">Our Services</h2>
              <p className="text-lg text-ink-soft">
                {protection
                  ? "What goes into the job, done by licensed crews"
                  : "Complete water damage restoration solutions"}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {trade.offerings.map((type) => (
                <div
                  key={type.title}
                  className="bg-white p-8 rounded-[var(--radius)] hover:shadow-lg transition-shadow duration-300"
                >
                  <h3 className="text-2xl font-bold mb-4 text-ink">{type.title}</h3>
                  <ul className="space-y-3">
                    {type.points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                        <span className="text-ink-soft">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20 bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-ink">How this job runs</h2>
              <p className="text-lg text-ink-soft">Our process from first extraction through finish</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trade.steps.map((step, index) => (
                <div
                  key={step}
                  className="relative bg-white p-6 rounded-[var(--radius)] hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="text-6xl font-bold text-accent/10 absolute -top-4 right-4">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 relative z-10">Step 0{index + 1}</h3>
                  <p className="text-ink-soft relative z-10">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-ink">{trade.whyTitle}</h2>
              <p className="text-lg text-ink-soft mb-6 leading-relaxed">{trade.promise}</p>
              <ul className="space-y-4">
                {trade.whyPoints.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-ink-soft font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[500px]">
              <Image
                src={trade.whyImage || SERVICE_PHOTO.drying}
                alt={trade.alt}
                fill
                className="object-cover rounded-[var(--radius)]"
              />
            </div>
          </div>
        </div>
      </section>
    </ServicePageFrame>
  );
}
