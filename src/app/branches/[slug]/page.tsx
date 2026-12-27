import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarClock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Branch contact details</CardTitle>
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
              <Button asChild size="lg">
                <a href={`tel:${branch.phoneTel}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call branch
                </a>
              </Button>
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

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Map</CardTitle>
              <CardDescription>Location reference for {branch.name}.</CardDescription>
            </CardHeader>
            <CardContent>
              {branch.mapEmbedUrl ? (
                <div className="overflow-hidden rounded-lg border border-border">
                  <iframe
                    title={`${branch.name} map`}
                    src={branch.mapEmbedUrl}
                    className="h-72 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="flex min-h-72 flex-col justify-center rounded-lg border border-dashed border-border bg-muted/40 p-6 text-center">
                  <MapPin className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
                  <p className="mt-4 font-medium text-foreground">Map embed to be added</p>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    An official map embed will be added once confirmed by Primacy Medica. Please contact the branch for directions.
                  </p>
                  <p className="mt-4 text-base text-muted-foreground">{getFullAddress(branch)}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-teal-100 bg-teal-50/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                Before your visit
              </CardTitle>
              <CardDescription>
                A few helpful reminders for new and transferring patients.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base text-muted-foreground">
              <p>Standard hemodialysis is covered under the PhilHealth package with no enrollment fee.</p>
              <p>HDF dialysis is available for a low additional fee.</p>
              <p>Bring your relevant documents and confirm the branch schedule before traveling.</p>
              <Button asChild variant="outline" className="mt-2 w-full sm:w-auto">
                <Link href="/philhealth-and-first-visit">See first-visit checklist</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
