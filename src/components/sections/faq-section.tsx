import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/clinic";

export function FaqSection() {
  return (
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
  );
}
