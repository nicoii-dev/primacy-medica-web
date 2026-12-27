import Image from "next/image";

import { clinic, facilityImages } from "@/data/clinic";

export function FacilitySection() {
  return (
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
            className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sage transition-all duration-300 hover:-translate-y-1.5 hover:shadow-sage-lg"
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
  );
}
