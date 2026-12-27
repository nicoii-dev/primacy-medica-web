import type { Metadata } from "next";

import { BranchesSection } from "@/components/sections/branches-section";
import { FacilitySection } from "@/components/sections/facility-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FirstVisitSection } from "@/components/sections/first-visit-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PhilhealthCoverageSection } from "@/components/sections/philhealth-coverage-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { homeJsonLd } from "@/data/clinic";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Dialysis care in Cagayan de Oro & Misamis Oriental",
  description:
    "Primacy Medica Dialysis Center offers standard hemodialysis and HDF dialysis in Cagayan de Oro City and Misamis Oriental. DOH-licensed, PhilHealth-accredited, with B. Braun Dialog+ machines.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <ScrollReveal />
      <HeroSection />
      <FacilitySection />
      <BranchesSection />
      <ServicesSection />
      <PhilhealthCoverageSection />
      <FirstVisitSection />
      <FaqSection />
    </>
  );
}
