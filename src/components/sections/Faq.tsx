import { Accordion } from "@/components/ui/Accordion";
import { Container, SectionHeading } from "@/components/ui";
import { faqs } from "@/lib/homepage-data";

export function Faq() {
  return (
    <section
      id="faq"
      className="section-tint py-16 lg:py-24"
      aria-labelledby="faq-title"
    >
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          titleId="faq-title"
          className="mb-10"
        />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
