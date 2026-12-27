import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InquiryForm } from "@/components/inquiry-form";
import { branches, clinic } from "@/data/clinic";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Inquire",
  description:
    "Prepare a dialysis slot inquiry message for a Primacy Medica branch. Choose a branch, treatment type, and preferred schedule note, then copy, email, or open Facebook.",
  alternates: {
    canonical: "/inquire/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": branches.map((branch) => ({
    "@type": "MedicalClinic",
    "@id": `https://${clinic.domain}/branches/${branch.slug}/#clinic`,
    name: `${clinic.name} - ${branch.name}`,
    description: clinic.status,
    url: `https://${clinic.domain}/branches/${branch.slug}/`,
    telephone: branch.phone,
    email: branch.email,
    medicalSpecialty: "Dialysis",
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: branch.locality,
      addressRegion: branch.region,
      postalCode: branch.postalCode,
      addressCountry: "PH",
    },
    sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
    areaServed: clinic.areaServed,
  })),
};

export default function InquirePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="max-w-3xl space-y-4">
        <Badge variant="soft" className="w-fit">Slot inquiry helper</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Inquire about a dialysis slot
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Use this helper to prepare a message for your chosen {clinic.name} branch. It does not submit or store your information.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <InquiryForm />

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>How this works</CardTitle>
              <CardDescription>Simple, no-account inquiry preparation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base leading-relaxed text-muted-foreground">
              <p>1. Choose the branch you want to contact.</p>
              <p>2. Select the treatment type: Hemodialysis or HDF.</p>
              <p>3. Add a preferred schedule note, such as preferred days or time of day.</p>
              <p>4. Copy the message, open an email to the selected branch, or open Facebook to send it.</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/60">
            <CardHeader>
              <CardTitle className="text-amber-950">Privacy notice</CardTitle>
              <CardDescription className="text-amber-900/80">
                Please keep your message general.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base leading-relaxed text-amber-950">
              <p>Do not enter lab results, PhilHealth ID numbers, or other sensitive medical record details in this form.</p>
              <p>This page does not submit data to a server and does not store medical records or IDs.</p>
              <p>For personal medical concerns, contact the branch directly.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
