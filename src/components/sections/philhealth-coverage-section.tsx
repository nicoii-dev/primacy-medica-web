import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { philhealthQuickGuide } from "@/data/clinic";

export function PhilhealthCoverageSection() {
  return (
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
              <a href="#philhealth-and-first-visit">View PhilHealth & first-visit guide</a>
            </Button>
          </div>

          <Card data-reveal className="bg-white">
            <CardHeader>
              <CardTitle className="text-2xl">Quick guide</CardTitle>
              <CardDescription>Simple points to know before contacting a branch.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {philhealthQuickGuide.map((item) => (
                <div key={item.title} className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="mt-1 text-base text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
