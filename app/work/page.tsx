import { SERVICE_PHOTO, ServicePageFrame } from "@/components/service-page-frame";
import { ServicesIndex } from "@/components/services-index";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Water damage restoration services",
  description:
    "Shield Chicago services: pump-out, structural dry-out, basement flooding, sewage backups, burst pipes, ceiling leaks, commercial water damage, floors and walls, plus basement waterproofing, overhead sewers, foundation repair, radon mitigation and sewer lining.",
};

export default function WorkIndex() {
  return (
    <ServicePageFrame
      breadcrumbs={[{ label: "Services", url: "/work" }]}
      pill="Chicago's 24/7 Emergency Flood Response"
      heroLead="Water Damage"
      heroAccent="Restoration Services"
      lede="Extraction, structural drying, floors, walls, kitchens and baths, then the fixes that stop the next flood: overhead sewers, waterproofing, foundation cracks and radon."
      cta="Get Emergency Service"
      image={SERVICE_PHOTO.extraction}
      imageAlt="Emergency water extraction on a Chicago property"
      landingPage="work"
    >
      <section className="py-8 bg-[#f5f5f5]">
        <ServicesIndex />
      </section>
    </ServicePageFrame>
  );
}
