import { CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { clinic, services, treatments } from "@/data/clinic";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div data-reveal className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
        <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Core Dialysis & Clinical Services
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Dialysis and supporting clinical services provided with {clinic.equipment} and ultrapure water treatment. For treatment suitability and scheduling, please confirm with your chosen branch.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} data-reveal className="h-full">
            <CardHeader>
              <CardTitle className="flex items-start gap-2 text-xl">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{service.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div data-reveal className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Treatment options</p>
          <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Compare hemodialysis and HDF
          </h3>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We offer standard hemodialysis and HDF dialysis. Our clinics use {clinic.equipment}. For treatment suitability and scheduling, please confirm with your chosen branch.
          </p>
          <div className="rounded-xl border border-teal-100 bg-teal-50/40 p-5">
            <p className="font-semibold text-foreground">Equipment</p>
            <p className="mt-2 text-base text-muted-foreground">{clinic.equipment} with DF filters</p>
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
  );
}
