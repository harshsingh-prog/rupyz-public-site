import { Container, SectionHeading } from "@/components/ui";
import { industries } from "@/lib/homepage-data";

export function WhoItsFor() {
  return (
    <section
      id="industries"
      className="bg-white py-16 lg:py-24"
      aria-labelledby="industries-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Who It's For"
          description="Built for consumer brands and their distribution networks across India."
          titleId="industries-title"
          className="mb-12"
        />
        <ul className="flex flex-wrap justify-center gap-3">
          {industries.map((industry) => (
            <li key={industry}>
              <span className="inline-flex rounded-full border border-brand-100 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700">
                {industry}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
