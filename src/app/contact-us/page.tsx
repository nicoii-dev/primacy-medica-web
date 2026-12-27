import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InquiryForm } from "@/components/inquiry-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ScrollToTop } from "@/components/scroll-to-top";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Prepare a dialysis slot inquiry message for a Primacy Medica branch. Choose a branch, treatment type, and preferred schedule note, then copy, email, or open Facebook.",
  alternates: {
    canonical: "/contact-us/",
  },
  openGraph: {
    title: "Contact us",
    description:
      "Prepare a dialysis slot inquiry message for a Primacy Medica branch, then copy, email, or open Facebook.",
    url: "/contact-us/",
    type: "website",
  },
};

export default function ContactUsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <ScrollToTop />
      <ScrollReveal />

      <Link
        href="/#top"
        className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-3xl space-y-4">
        <Badge variant="soft" className="w-fit">
          Contact us
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Contact us about a dialysis slot
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Use this helper to prepare a message for your chosen {clinic.name} branch. It does not submit or store your information.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <InquiryForm />

        <div className="space-y-6">
          <Card data-reveal>
            <CardHeader>
              <CardTitle className="text-2xl">How this works</CardTitle>
              <CardDescription>Simple, no-account inquiry preparation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base leading-relaxed text-muted-foreground">
              <p>1. Choose the branch you want to contact.</p>
              <p>2. Select the treatment type: Hemodialysis or HDF.</p>
              <p>3. Add a preferred schedule note, such as preferred days or time of day.</p>
              <p>4. Copy the message, open an email to the selected branch, or open Facebook to send it.</p>
              <p>
                Need branch addresses or phone numbers first?{" "}
                <Link href="/#branches" className="font-medium text-primary hover:underline">
                  See all branches
                </Link>
                .
              </p>
            </CardContent>
          </Card>

          <Card data-reveal className="border-amber-200 bg-amber-50/60">
            <CardHeader>
              <CardTitle className="text-amber-950">Privacy notice</CardTitle>
              <CardDescription className="text-amber-900/80">
                Please keep your message general.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base leading-relaxed text-amber-950">
              <p>Do not enter lab results, PhilHealth ID numbers, or other sensitive medical record details in this form.</p>
              <p>This page does not submit data to a server and does not store medical records or IDs.</p>
              <p>For personal medical concerns, contact the branch directly.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
