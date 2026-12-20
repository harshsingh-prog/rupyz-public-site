import { Container, SectionHeading } from "@/components/ui";
import { integrations } from "@/lib/homepage-data";

export function Integrations() {
  return (
    <section
      id="integrations"
      className="section-tint py-16 lg:py-24"
      aria-labelledby="integrations-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Connect"
          title="Integrations"
          description="Rupyz connects with the tools your finance, ops, and sales teams already use."
          titleId="integrations-title"
          className="mb-12"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {integrations.map((name) => (
            <article
              key={name}
              className="card-rupyz flex flex-col items-center justify-center rounded-2xl p-6"
            >
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700"
                aria-hidden="true"
              >
                {name.slice(0, 2).toUpperCase()}
              </div>
              <p className="text-center text-sm font-semibold text-ink">
                {name}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
