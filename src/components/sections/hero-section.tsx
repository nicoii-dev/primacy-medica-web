import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { clinic } from "@/data/clinic";

export function HeroSection() {
  return (
    <section
      id="top"
      className="scroll-mt-24 overflow-hidden border-b border-border bg-gradient-to-b from-teal-50/70 via-white to-background"
    >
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
              <Link href="/contact-us">
                Contact us about a slot
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <a href="#branches">Find a branch</a>
            </Button>
          </div>

          <div className="animate-fade-up anim-delay-500 grid gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sage transition-all duration-300 hover:-translate-y-1 hover:shadow-sage-lg">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                PhilHealth-accredited
              </div>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Standard hemodialysis covered under the PhilHealth package.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sage transition-all duration-300 hover:-translate-y-1 hover:shadow-sage-lg">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                B. Braun Dialog+
              </div>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Dialysis treatments provided using B. Braun Dialog+ machines.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white/85 p-4 shadow-sage transition-all duration-300 hover:-translate-y-1 hover:shadow-sage-lg">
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
          <Card className="overflow-hidden border-teal-100 bg-white shadow-sage-lg">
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
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-teal-100 bg-white shadow-sage">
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
  );
}
