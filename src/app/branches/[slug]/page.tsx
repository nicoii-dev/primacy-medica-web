import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarClock, CheckCircle2, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollToTop } from "@/components/scroll-to-top";
import { branches, clinic, getBranchBySlug, getFullAddress } from "@/data/clinic";
import { serializeJsonLd } from "@/lib/json-ld";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return branches.map((branch) => ({ slug: branch.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    return {
      title: "Branch not found",
    };
  }

  const title = `${branch.name} Branch`;
  const description = `Contact ${clinic.name} ${branch.name} branch at ${getFullAddress(branch)}. Phone: ${branch.phone}. Email: ${branch.email}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/branches/${branch.slug}/`,
    },
    openGraph: {
      title: `${title} | ${clinic.name}`,
      description,
      url: `/branches/${branch.slug}/`,
      type: "website",
    },
  };
}

export default async function BranchPage({ params }: Props) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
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
    parentOrganization: {
      "@type": "Organization",
      name: clinic.name,
      url: `https://${clinic.domain}/`,
      sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
    },
    sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
    areaServed: clinic.areaServed,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <ScrollToTop />

      <div className="space-y-6">
        <Link
          href="/#branches"
          className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all branches
        </Link>

        <div className="space-y-4">
          <Badge variant="soft" className="w-fit">
            {clinic.name}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {branch.name} Branch
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Contact the {branch.name} branch for dialysis inquiries, schedule confirmation, and first-visit guidance. {clinic.status}.
          </p>
        </div>
      </div>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-2xl">Branch contact details</CardTitle>
            <CardDescription>
              Please confirm schedule, slot availability, and requirements directly with the branch before visiting.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium text-foreground">Address</p>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">{getFullAddress(branch)}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium text-foreground">Phone</p>
                <a
                  href={`tel:${branch.phoneTel}`}
                  className="mt-1 inline-flex min-h-11 items-center text-base text-muted-foreground hover:text-primary"
                >
                  {branch.phone}
                </a>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium text-foreground">Email</p>
                <a
                  href={`mailto:${branch.email}`}
                  className="mt-1 inline-flex min-h-11 items-center break-all text-base text-muted-foreground hover:text-primary"
                >
                  {branch.email}
                </a>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <CalendarClock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium text-foreground">Shift schedule</p>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">{branch.shiftSchedule}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${branch.email}`}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email branch
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={clinic.facebookUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Facebook
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="flex h-full flex-col border-teal-100 bg-teal-50/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <ShieldCheck className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              Before your visit
            </CardTitle>
            <CardDescription>
              A few helpful reminders for new and transferring patients.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-6 text-base text-muted-foreground">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>Standard hemodialysis is covered under the PhilHealth package with no enrollment fee.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>HDF dialysis is available for a low additional fee.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>Bring your relevant documents and confirm the branch schedule before traveling.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>Slot availability and directions should be confirmed directly with the {branch.shortName} branch.</span>
              </li>
            </ul>
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link href="/#philhealth-and-first-visit">See first-visit checklist</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <CardTitle className="text-2xl">Explore {branch.name} on the map</CardTitle>
            <CardDescription>
              Approximate area shown. Please confirm the exact clinic pin and directions with the branch before visiting.
            </CardDescription>
          </div>
          <Button asChild variant="outline">
            <a href={branch.mapLinkUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open in OpenStreetMap
            </a>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-border bg-slate-100">
            <iframe
              title={`${branch.name} location on OpenStreetMap`}
              src={branch.mapEmbedUrl}
              className="h-[460px] w-full sm:h-[560px] lg:h-[640px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">OpenStreetMap contributors</a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
