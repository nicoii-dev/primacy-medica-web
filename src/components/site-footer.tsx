import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";

import { branches, clinic } from "@/data/clinic";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-border bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="relative block h-20 w-20 overflow-hidden rounded-full border border-teal-100 bg-white shadow-sage">
                <Image
                  src="/images/logo.jpg"
                  alt={`${clinic.name} logo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="text-lg font-semibold text-foreground">{clinic.name}</p>
                <p className="mt-1 text-base text-muted-foreground">Dialysis care in CDO & Misamis Oriental</p>
              </div>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              {clinic.status}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={clinic.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-sage-border bg-white px-4 text-base font-medium text-foreground shadow-sage transition-colors hover:border-sage hover:bg-sage-soft hover:text-sage-foreground"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
              <a
                href={clinic.healthspaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-sage-border bg-white px-4 text-base font-medium text-foreground shadow-sage transition-colors hover:border-sage hover:bg-sage-soft hover:text-sage-foreground"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                HealthSpace listing
              </a>
            </div>
            <p className="text-base text-muted-foreground">
              Official page: <span className="font-medium text-foreground">{clinic.facebookUrl}</span>
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <div key={branch.slug} className="space-y-3">
                <div>
                  <p className="font-semibold text-foreground">{branch.name}</p>
                  <p className="mt-1 flex items-start gap-2 text-base leading-relaxed text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {branch.address}, {branch.cityLine}
                    </span>
                  </p>
                </div>
                <div className="space-y-2 text-base">
                  <a href={`tel:${branch.phoneTel}`} className="flex min-h-11 items-center gap-2 text-foreground hover:text-primary">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {branch.phone}
                  </a>
                  <a href={`mailto:${branch.email}`} className="flex min-h-11 items-center gap-2 text-foreground hover:text-primary break-all">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {branch.email}
                  </a>
                  <Link href={`/branches/${branch.slug}`} className="inline-flex min-h-11 items-center font-medium text-primary hover:underline">
                    View branch page
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-base text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
          <p className="max-w-2xl">
            Details shown on this website should be confirmed directly with the clinic, including schedules, availability, and requirements.
          </p>
        </div>
      </div>
    </footer>
  );
}
