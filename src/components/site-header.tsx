"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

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
  { href: "/#top", section: "top", label: "Home" },
  { href: "/#branches", section: "branches", label: "Branches" },
  { href: "/#services", section: "services", label: "Services" },
  {
    href: "/#philhealth-and-first-visit",
    section: "philhealth-and-first-visit",
    label: "PhilHealth & First Visit",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.section))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-90px 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    section: string
  ) {
    if (pathname === "/") {
      const element = document.getElementById(section);
      if (element) {
        event.preventDefault();
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
        setActiveSection(section);
      }
    }
  }

  function isActive(section: string) {
    if (pathname !== "/") {
      return section === "branches" && pathname.startsWith("/branches");
    }
    return activeSection === section;
  }

  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-sage-border/70 bg-white/95 shadow-sage backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/#top" className="flex min-h-11 items-center gap-3 font-semibold text-foreground">
          <span className="relative block h-14 w-14 overflow-hidden rounded-full border border-sage-border bg-white shadow-sage sm:h-16 sm:w-16">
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
            <span className="block text-sm font-medium text-sage-foreground sm:text-base">Dialysis Center</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActive(item.section);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href, item.section)}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center px-0.5 text-base transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-sage after:transition-transform after:duration-200 ${
                  active
                    ? "font-semibold text-sage-foreground after:scale-x-100"
                    : "font-medium text-muted-foreground after:scale-x-0 hover:text-sage-foreground hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <Button asChild>
            <Link href="/contact-us">Contact us</Link>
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
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const active = isActive(item.section);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        onClick={(event) => handleNavClick(event, item.href, item.section)}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex min-h-11 items-center border-l-2 pl-3 text-base transition-colors ${
                          active
                            ? "border-sage font-semibold text-sage-foreground"
                            : "border-transparent font-medium text-foreground hover:border-sage hover:text-sage-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>
              <div className="mt-8 space-y-3">
                <p className="text-base font-medium text-muted-foreground">Quick branch contacts</p>
                {branches.map((branch) => (
                  <a
                    key={branch.slug}
                    href={`tel:${branch.phoneTel}`}
                    className="flex min-h-11 items-center justify-between rounded-md border border-sage-border bg-white px-3 text-base shadow-sage transition-colors hover:bg-sage-soft hover:text-sage-foreground"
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
