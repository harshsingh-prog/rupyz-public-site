import { Container, SectionHeading } from "@/components/ui";
import { proofStats } from "@/lib/homepage-data";

export function ProofBar() {
  return (
    <section
      className="section-tint border-y border-brand-100 py-14"
      aria-labelledby="proof-title"
    >
      <Container>
        <SectionHeading
          title="Trusted by 250+ consumer brands across India"
          titleId="proof-title"
          className="mb-10"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {proofStats.map((stat) => (
            <article
              key={stat.label}
              className="card-rupyz rounded-2xl p-5"
            >
              <p className="text-2xl font-bold text-brand-700 sm:text-xl lg:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-body">{stat.label}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
