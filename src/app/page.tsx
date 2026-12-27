import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/scroll-reveal";
import { branches, clinic, faqs, treatments, getFullAddress } from "@/data/clinic";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Dialysis care in Cagayan de Oro & Misamis Oriental",
  description:
    "Primacy Medica Dialysis Center offers standard hemodialysis and HDF dialysis in Cagayan de Oro City and Misamis Oriental. DOH-licensed, PhilHealth-accredited, with B. Braun Dialog+ machines.",
  alternates: {
    canonical: "/",
  },
};

const facilityImages = [
  {
    src: "/images/facility_2.jpg",
    alt: "Primacy Medica dialysis facility interior with dialysis chairs and equipment",
    title: "Comfortable treatment area",
    description: "A clean, calm space designed for patient comfort during dialysis sessions.",
  },
  {
    src: "/images/facility_3.jpg",
    alt: "Primacy Medica dialysis machines and care area",
    title: "B. Braun Dialog+ machines",
    description: "Dialysis care supported by B. Braun Dialog+ machines in a monitored setting.",
  },
  {
    src: "/images/facility_4.jpg",
    alt: "Primacy Medica clinic facility area",
    title: "Welcoming clinic environment",
    description: "A freestanding clinic environment serving patients in CDO and Misamis Oriental.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `https://${clinic.domain}/#organization`,
      name: clinic.name,
      url: `https://${clinic.domain}/`,
      sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
      email: "pmdc.initao@primacymedica.com",
    },
    ...branches.map((branch) => ({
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
      parentOrganization: {
        "@id": `https://${clinic.domain}/#organization`,
      },
      sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
      areaServed: clinic.areaServed,
    })),
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ScrollReveal />

      <section className="overflow-hidden border-b border-border bg-gradient-to-b from-teal-50/70 via-white to-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div className="space-y-6">
            <Badge variant="soft" className="animate-fade-up w-fit">
              DOH-licensed • PhilHealth-accredited
            </Badge>
            <div className="space-y-5">
              <p className="animate-fade-up anim-delay-100 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Cagayan de Oro City & Misamis Oriental
              </p>
              <h1 className="animate-fade-up anim-delay-200 max-w-4xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.02]">
                Dialysis care you can reach, with support you can understand.
              </h1>
              <p className="animate-fade-up anim-delay-300 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {clinic.name} provides standard hemodialysis and HDF dialysis in
                freestanding clinics serving Cagayan de Oro City and Misamis Oriental.
                Find the branch nearest you and contact them directly.
              </p>
            </div>

            <div className="animate-fade-up anim-delay-400 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="text-base">
                <Link href="/inquire">
                  Inquire about a slot
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <a href="#branches">Find a branch</a>
              </Button>
            </div>

            <div className="animate-fade-up anim-delay-500 grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                  PhilHealth-accredited
                </div>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  Standard hemodialysis covered under the PhilHealth package.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                  B. Braun Dialog+
                </div>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  Dialysis treatments provided using B. Braun Dialog+ machines.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                  3 locations
                </div>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  Agusan-Puerto, Uptown (Upper Carmen), and Initao.
                </p>
              </div>
            </div>
          </div>

          <div className="animate-scale-in anim-delay-200 relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-teal-100/50 blur-2xl" />
            <Card className="overflow-hidden border-teal-100 bg-white shadow-lg">
              <div className="relative aspect-[4/5] w-full bg-slate-100 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/facility_1.jpg"
                  alt="Primacy Medica dialysis facility with treatment chairs and B. Braun dialysis machines"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-100">Our facility</p>
                  <p className="mt-2 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
                    A calm, clean space for dialysis care.
                  </p>
                </div>
              </div>
              <CardContent className="grid gap-4 bg-white p-5 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-teal-100 bg-white shadow-sm">
                  <Image
                    src="/images/logo.jpg"
                    alt={`${clinic.name} logo`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">{clinic.name}</p>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    DOH-licensed and PhilHealth-accredited care in Cagayan de Oro City and Misamis Oriental.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div data-reveal className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our facility</p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            A closer look at our dialysis center
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            See the care environment at Primacy Medica. Our clinics use {clinic.equipment} and are built to support safe, comfortable dialysis treatment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {facilityImages.map((image) => (
            <article
              key={image.src}
              data-reveal
              className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xl font-semibold text-foreground">{image.title}</p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{image.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="branches" className="border-y border-border bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div data-reveal className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our branches</p>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Three locations serving CDO and Misamis Oriental
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Choose the branch most convenient for you. Each location can help with inquiries, schedule confirmation, and first-visit guidance.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {branches.map((branch) => (
              <Card
                key={branch.slug}
                data-reveal
                className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <CardHeader>
                  <CardTitle className="text-2xl">{branch.name}</CardTitle>
                  <CardDescription>
                    <span className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{getFullAddress(branch)}</span>
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <a href={`tel:${branch.phoneTel}`} className="flex min-h-11 items-center gap-3 text-base text-foreground hover:text-primary">
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    {branch.phone}
                  </a>
                  <a href={`mailto:${branch.email}`} className="flex min-h-11 items-center gap-3 text-base text-foreground hover:text-primary break-all">
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{branch.email}</span>
                  </a>
                  <a
                    href={clinic.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-3 text-base text-foreground hover:text-primary"
                  >
                    <ExternalLink className="h-4 w-4 text-primary" aria-hidden="true" />
                    Facebook page
                  </a>
                  <div className="flex items-start gap-3 rounded-md bg-muted/70 p-3 text-base text-muted-foreground">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{branch.shiftSchedule}</span>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="w-full">
                    <a href={`tel:${branch.phoneTel}`}>Call branch</a>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/branches/${branch.slug}`}>View details</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div data-reveal className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Treatments</p>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Dialysis services with clear options
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
              We offer standard hemodialysis and HDF dialysis. Our clinics use B. Braun Dialog+ machines. For treatment suitability and scheduling, please confirm with your chosen branch.
            </p>
            <div className="rounded-xl border border-teal-100 bg-teal-50/40 p-5">
              <p className="font-semibold text-foreground">Equipment</p>
              <p className="mt-2 text-base text-muted-foreground">{clinic.equipment}</p>
            </div>
          </div>

          <Tabs defaultValue="hemodialysis" data-reveal className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="hemodialysis">Hemodialysis</TabsTrigger>
              <TabsTrigger value="hdf">HDF dialysis</TabsTrigger>
            </TabsList>
            {treatments.map((treatment) => (
              <TabsContent key={treatment.id} value={treatment.id}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{treatment.name}</CardTitle>
                    <CardDescription>{treatment.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-teal-50 p-4 text-base text-teal-950">
                      <p className="font-semibold">PhilHealth note</p>
                      <p className="mt-1 leading-relaxed">{treatment.philhealthNote}</p>
                    </div>
                    <ul className="space-y-3">
                      {treatment.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-base text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="border-y border-border bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">PhilHealth coverage</p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Support for PhilHealth members
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Standard hemodialysis is covered under the PhilHealth package with no enrollment fee. HDF dialysis is available for a low additional fee.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Coverage details and requirements can change. Please confirm your personal requirements with your chosen branch before your visit.
              </p>
              <Button asChild variant="outline">
                <Link href="/philhealth-and-first-visit">View PhilHealth & first-visit guide</Link>
              </Button>
            </div>

            <Card data-reveal className="bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Quick guide</CardTitle>
                <CardDescription>Simple points to know before contacting a branch.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">Standard hemodialysis</p>
                  <p className="mt-1 text-base text-muted-foreground">Covered under the PhilHealth package with no enrollment fee.</p>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">HDF dialysis</p>
                  <p className="mt-1 text-base text-muted-foreground">Available for a low additional fee.</p>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">Before you visit</p>
                  <p className="mt-1 text-base text-muted-foreground">Contact the branch to confirm schedule, slot availability, and the documents you should bring.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <div data-reveal className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Frequently asked questions</p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Answers to common questions</h2>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            General information to help you get started. For personal or urgent concerns, please contact a branch directly.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          data-reveal
          className="mt-10 rounded-xl border border-border bg-white px-6"
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
