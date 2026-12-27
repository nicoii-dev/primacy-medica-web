import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText, HeartPulse, Info, PhoneCall } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { PrintButton } from "@/components/print-button";
import { branches, clinic } from "@/data/clinic";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "PhilHealth & First Visit",
  description:
    "Plain-language guide to PhilHealth coverage and a printable preparation checklist for new and transferring dialysis patients at Primacy Medica Dialysis Center.",
  alternates: {
    canonical: "/philhealth-and-first-visit/",
  },
};

const checklistSections = [
  {
    title: "Before you contact the branch",
    items: [
      "Choose the branch most convenient for you (Agusan-Puerto, Uptown, or Initao).",
      "Prepare a short note about your preferred schedule and whether you need hemodialysis or HDF dialysis.",
      "Have a list of questions ready, such as slot availability and what documents to bring.",
      "If you are transferring, note your current dialysis schedule and branch details.",
    ],
  },
  {
    title: "Documents and details to confirm",
    items: [
      "Ask the branch which PhilHealth documents or member details are needed for your visit.",
      "Bring any doctor’s referral, prescription, or treatment instructions you already have.",
      "Bring a valid personal ID and any clinic documents requested by the branch.",
      "Confirm if there are branch-specific requirements for new or transferring patients.",
    ],
  },
  {
    title: "On the day of your visit",
    items: [
      "Arrive early enough to confirm your slot and complete any paperwork.",
      "Bring your personal essentials for treatment as advised by the clinic.",
      "Confirm your next schedule before leaving, if applicable.",
      "Ask the staff if anything is unclear—clinic staff can guide you on the next steps.",
    ],
  },
];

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

export default function PhilHealthAndFirstVisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="max-w-3xl space-y-4">
        <Badge variant="soft" className="w-fit">Patient guide</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          PhilHealth & first visit guide
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          A plain-language overview to help new and transferring dialysis patients prepare. This is general guidance—please confirm details with your chosen {clinic.name} branch before visiting.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-teal-100 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-primary" aria-hidden="true" />
              PhilHealth coverage overview
            </CardTitle>
            <CardDescription>
              Based on the verified information provided by Primacy Medica.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-base text-muted-foreground">
            <div className="rounded-lg bg-teal-50 p-4 text-teal-950">
              <p className="font-semibold text-foreground">Standard hemodialysis</p>
              <p className="mt-1 leading-relaxed">
                Standard hemodialysis is covered under the PhilHealth package with no enrollment fee.
              </p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <p className="font-semibold text-foreground">HDF dialysis</p>
              <p className="mt-1 leading-relaxed">
                HDF dialysis is available for a low additional fee.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="leading-relaxed">
                {clinic.status}. For questions about your personal PhilHealth coverage, documents, or scheduling, contact the branch directly.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PhoneCall className="h-5 w-5 text-primary" aria-hidden="true" />
              Contact a branch to confirm
            </CardTitle>
            <CardDescription>
              Schedules and requirements should be confirmed before you travel.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {branches.map((branch) => (
              <div key={branch.slug} className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">{branch.name}</p>
                <p className="mt-1 text-base text-muted-foreground">{branch.address}, {branch.cityLine}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-base">
                  <a href={`tel:${branch.phoneTel}`} className="inline-flex min-h-11 items-center font-medium text-primary hover:underline">
                    {branch.phone}
                  </a>
                  <a href={`mailto:${branch.email}`} className="inline-flex min-h-11 items-center font-medium text-primary hover:underline break-all">
                    {branch.email}
                  </a>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-base font-semibold uppercase tracking-[0.16em] text-primary">Printable checklist</p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">First-visit preparation checklist</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Use this checklist to prepare before contacting or visiting a branch. It is general guidance for new and transferring dialysis patients and does not replace clinic instructions.
            </p>
          </div>
          <div className="no-print flex flex-col gap-3 sm:flex-row">
            <PrintButton />
            <Button asChild variant="outline">
              <Link href="/inquire">Prepare an inquiry message</Link>
            </Button>
          </div>
        </div>

        <div className="print-card mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-base leading-relaxed text-amber-950">
          <p className="font-semibold">Important note</p>
          <p className="mt-1">
            Please confirm required documents, PhilHealth details, schedule, and availability with your chosen branch before visiting. Do not send lab results or PhilHealth ID numbers through public messaging channels.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {checklistSections.map((section) => (
            <Card key={section.title} className="print-card h-full">
              <CardHeader>
                <CardTitle className="flex items-start gap-2 text-xl">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{section.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {section.items.map((item) => {
                  const id = `${section.title}-${item}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  return (
                    <div key={item} className="flex items-start gap-3">
                      <Checkbox id={id} aria-label={item} className="mt-1" />
                      <label htmlFor={id} className="text-base leading-relaxed text-muted-foreground">
                        {item}
                      </label>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-10" />

        <div className="rounded-xl border border-border bg-slate-50 p-6">
          <h3 className="text-xl font-semibold text-foreground">Need help choosing a branch?</h3>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Use the inquiry page to select a branch and draft a message you can copy, email, or send through Facebook. The inquiry helper does not submit or store medical records.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/inquire">Go to inquiry helper</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/#branches">See branch contacts</Link>
            </Button>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-base text-muted-foreground">
          <p className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Standard hemodialysis: covered under the PhilHealth package with no enrollment fee.</span>
          </p>
          <p className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>HDF dialysis: available for a low additional fee.</span>
          </p>
          <p className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Equipment used: {clinic.equipment}.</span>
          </p>
        </div>
      </section>
    </div>
  );
}
