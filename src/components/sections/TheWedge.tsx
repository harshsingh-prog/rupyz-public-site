import { BoltIcon, ChartIcon, SparklesIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui";
import { wedgeFeatures } from "@/lib/homepage-data";

const icons = [SparklesIcon, BoltIcon, ChartIcon];

export function TheWedge() {
  return (
    <section className="bg-white py-16 lg:py-24" aria-labelledby="wedge-title">
      <Container>
        <SectionHeading
          title="Rupyz doesn't just give you dashboards — it helps you take the right action on every insight."
          titleId="wedge-title"
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {wedgeFeatures.map((feature, index) => {
            const Icon = icons[index] ?? SparklesIcon;
            return (
              <article
                key={feature.title}
                className="card-rupyz rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex rounded-lg bg-brand-50 p-3 text-brand-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
