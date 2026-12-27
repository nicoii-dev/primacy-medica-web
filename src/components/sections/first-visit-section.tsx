import Link from "next/link";
import { CheckCircle2, FileText, HeartPulse, Info, PhoneCall } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { branches, checklistSections, clinic } from "@/data/clinic";

export function FirstVisitSection() {
  return (
    <section id="philhealth-and-first-visit" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div data-reveal className="max-w-3xl space-y-4">
        <Badge variant="soft" className="w-fit">Patient guide</Badge>
        <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          PhilHealth & first visit guide
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
          A plain-language overview to help new and transferring dialysis patients prepare. This is general guidance—please confirm details with your chosen {clinic.name} branch before visiting.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card data-reveal className="border-teal-100 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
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

        <Card data-reveal>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-foreground">{branch.name}</p>
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
                  >
                    View branch & map
                  </Link>
                </div>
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

      <div className="mt-12" data-reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-base font-semibold uppercase tracking-[0.16em] text-primary">Printable checklist</p>
            <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">First-visit preparation checklist</h3>
            <p className="text-base leading-relaxed text-muted-foreground">
              Use this checklist to prepare before contacting or visiting a branch. It is general guidance for new and transferring dialysis patients and does not replace clinic instructions.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/contact-us">Contact us</Link>
          </Button>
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
          <h4 className="text-xl font-semibold text-foreground">Need help choosing a branch?</h4>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Use the inquiry helper below to select a branch and draft a message you can copy, email, or send through Facebook. The inquiry helper does not submit or store medical records.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/contact-us">Contact us</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="#branches">See branch contacts</a>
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
      </div>
    </section>
  );
}
