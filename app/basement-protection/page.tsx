import { ServicePageFrame } from "@/components/service-page-frame";
import { PROTECTION_PAIRS } from "@/lib/before-after";
import { FIRM } from "@/lib/firm";
import { PROTECTION_QUESTIONS } from "@/lib/questions";
import { PROTECTION_TRADES } from "@/lib/trades";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Basement flood protection in Chicago",
  description:
    "Stop your Chicago basement flooding again: overhead sewers, backwater valves, waterproofing, foundation crack repair, radon mitigation and sewer lining. One company from inspection to warranty.",
  alternates: { canonical: "/basement-protection" },
};

/** What the water did, what that means, and the fix that stops it. */
const causes = [
  {
    sign: "It came up the floor drain",
    cause: "The combined sewer surcharged in the storm and pushed back into the house.",
    fix: "Overhead sewer or backwater valve",
    href: "/work/flood-control",
  },
  {
    sign: "It came in where the wall meets the floor",
    cause: "Groundwater pressure after heavy rain, with nowhere to drain.",
    fix: "Interior drain tile and a sealed sump",
    href: "/work/waterproofing",
  },
  {
    sign: "It ran down a crack in the wall",
    cause: "A foundation crack that opens up when the soil is wet.",
    fix: "Crack injection and wall bracing",
    href: "/work/foundation-repair",
  },
  {
    sign: "The sump pump couldn't keep up",
    cause: "The pump failed, was too small, or the power went out mid-storm.",
    fix: "New pump with a battery backup",
    href: "/work/waterproofing",
  },
];

const process = [
  "Inspection: sewer camera, moisture readings, walls, sump and grading",
  "A written plan and quote that names the cause, before any work starts",
  "Licensed crews install it, with permits where the city requires them",
  "Flood-tested, warrantied, and checked again every year if you want",
];

const yearlyCheck = [
  "Sump and battery backup pump tested under water",
  "Backwater valve opened and cleaned",
  "Ejector pit and alarm checked",
  "Radon gauge read and logged",
];

export default function BasementProtectionPage() {
  return (
    <ServicePageFrame
      breadcrumbs={[{ label: "Basement protection", url: "/basement-protection" }]}
      pill="Chicago Basement Protection"
      heroLead="Flooded once?"
      heroAccent="Stop the next one."
      lede="Chicago's sewers back up in every big storm. We find out why your basement took water, then fix the cause: overhead sewers, backwater valves, drain tile, foundation cracks and radon. One company, one warranty."
      cta="Book a Basement Inspection"
      image="/images/before-after/flood-control-after.jpg"
      imageAlt="Chicago basement after an overhead sewer conversion"
      landingPage="basement-protection"
      beforeAfter={{
        pairs: PROTECTION_PAIRS,
        firstId: "flood-control",
        heading: "Fix it once. Keep the basement dry.",
        sub: "Drag the slider to see the fix: the cause found, the system installed, the basement dry through the next storm.",
      }}
      formTitle="Book a basement inspection"
      formSubtitle="We find the cause, then give you a written plan and quote before any work starts"
      submitLabel="Request an Inspection"
      ctaTitle="Keep Your Basement Dry for Good"
      ctaCopy="One company from inspection to warranty"
      faqItems={PROTECTION_QUESTIONS}
      faqSubtitle="Shield basement protection, serving Chicago and the North Shore."
    >
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-ink">Why did it flood?</h2>
            <p className="text-lg text-ink-soft">
              Where the water came in tells us what failed. Each cause has its own fix.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {causes.map((item) => (
              <Link key={item.sign} href={item.href} className="page-card p-6 group flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-ink">{item.sign}</h3>
                <p className="text-ink-soft mb-6">{item.cause}</p>
                <p className="mt-auto flex items-center gap-2 font-semibold text-accent">
                  {item.fix}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-ink">What we install</h2>
            <p className="text-lg text-ink-soft">
              Licensed crews for each trade, run by Shield from inspection to warranty.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROTECTION_TRADES.map((trade) => (
              <Link
                key={trade.slug}
                href={`/work/${trade.slug}`}
                className="page-card group overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={trade.image}
                    alt={trade.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-2 text-ink group-hover:text-accent transition-colors">
                    {trade.name}
                  </h3>
                  <p className="text-ink-soft mb-4">{trade.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1 text-accent font-semibold">
                    {trade.cta}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-ink text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-white/60 mb-4">
            Village rebates
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Some suburbs pay up to $7,500 toward an overhead sewer.
          </h2>
          <p className="text-lg text-white/80">
            Glenview and Mount Prospect refund half the cost, up to $7,500. Ask us and we will check
            your village&apos;s program before you commit.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-ink">How it works</h2>
            <p className="text-lg text-ink-soft">From the first look to the yearly check</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div
                key={step}
                className="relative bg-[#f5f5f5] p-6 rounded-[var(--radius)] hover:shadow-lg transition-shadow duration-300"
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

      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-ink">A yearly basement check</h2>
            <p className="text-lg text-ink-soft mb-6 leading-relaxed">
              Pumps and valves fail quietly and you find out in the storm. Once your system is in, we
              can come back every year before the spring rains.
            </p>
            <ul className="space-y-4">
              {yearlyCheck.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-none" />
                  <span className="text-ink-soft font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-[var(--radius)] p-8">
            <h3 className="text-2xl font-bold mb-3 text-ink">Basement wet right now?</h3>
            <p className="text-ink-soft mb-6">
              Shield is a 24/7 water damage company first. We pump it out and dry it today, then fix
              why it flooded.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={FIRM.phoneTel} className="button button-primary">
                <Phone className="w-5 h-5" />
                <span>Call {FIRM.phoneDisplay}</span>
              </a>
              <Link href="/work/basement-flooding" className="button button-outline">
                Basement flood cleanup
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ServicePageFrame>
  );
}
