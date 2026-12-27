import Image from "next/image";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import { clinic, branches } from "@/data/clinic";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/#branches", label: "Branches" },
  { href: "/philhealth-and-first-visit", label: "PhilHealth & First Visit" },
  { href: "/inquire", label: "Inquire" },
];

export function SiteHeader() {
  const primaryPhone = branches[0];

  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-border/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold text-foreground">
          <span className="relative block h-14 w-14 overflow-hidden rounded-full border border-teal-100 bg-white shadow-sm sm:h-16 sm:w-16">
            <Image
              src="/images/logo.jpg"
              alt={`${clinic.name} logo`}
              fill
              sizes="64px"
              className="object-cover"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block text-lg sm:text-xl">Primacy Medica</span>
            <span className="block text-sm font-medium text-muted-foreground sm:text-base">Dialysis Center</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="outline">
            <a href={`tel:${primaryPhone.phoneTel}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call a branch
            </a>
          </Button>
          <Button asChild>
            <Link href="/inquire">Inquire</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetHeader className="pr-10">
                <SheetTitle>{clinic.name}</SheetTitle>
                <SheetDescription>
                  DOH-licensed and PhilHealth-accredited dialysis care in Cagayan de Oro City and Misamis Oriental.
                </SheetDescription>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center rounded-md px-3 text-base font-medium text-foreground hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                <p className="text-base font-medium text-muted-foreground">Quick branch contacts</p>
                {branches.map((branch) => (
                  <a
                    key={branch.slug}
                    href={`tel:${branch.phoneTel}`}
                    className="flex min-h-11 items-center justify-between rounded-md border border-border px-3 text-base hover:bg-accent"
                  >
                    <span className="font-medium text-foreground">{branch.shortName}</span>
                    <span className="text-muted-foreground">{branch.phone}</span>
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
