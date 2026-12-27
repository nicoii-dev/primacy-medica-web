import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { branches, clinic, getFullAddress } from "@/data/clinic";

export function BranchesSection() {
  return (
    <section id="branches" className="scroll-mt-24 border-y border-border bg-slate-50/70">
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
              className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-sage-lg"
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
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/branches/${branch.slug}`}>View details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
