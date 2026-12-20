import { Container } from "@/components/ui";
import { outcomes } from "@/lib/homepage-data";

export function RealOutcomes() {
  return (
    <section
      id="outcomes"
      className="bg-brand-700 py-16 lg:py-24"
      aria-labelledby="outcomes-title"
    >
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-accent-400">
            Results
          </p>
          <h2
            id="outcomes-title"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight"
          >
            Real Outcomes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-100">
            Measurable impact across coverage, orders, and collections for FMCG
            brands on Rupyz.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {outcomes.map((outcome) => (
            <article
              key={outcome.label}
              className="rounded-xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <p className="text-2xl font-bold text-white lg:text-xl xl:text-2xl">
                {outcome.value}
              </p>
              <p className="mt-2 text-sm font-medium text-brand-100">
                {outcome.label}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
