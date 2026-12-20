import {
  ChartIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  SparklesIcon
} from "@/components/ui/Icons";
import { Button, Container, SectionHeading } from "@/components/ui";
import { aiFeatures, siteConfig } from "@/lib/homepage-data";

const icons = [
  PhoneIcon,
  MapPinIcon,
  SparklesIcon,
  ShieldIcon,
  ChartIcon,
  SparklesIcon
];

export function AiThatSells() {
  return (
    <section
      id="ai-that-sells"
      className="section-tint py-16 lg:py-24"
      aria-labelledby="ai-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Rupyz AI"
          title="AI that sells. Not AI that just tells."
          titleId="ai-title"
          className="mb-12"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((feature, index) => {
            const Icon = icons[index] ?? SparklesIcon;
            return (
              <article
                key={feature.title}
                className="card-rupyz rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex rounded-lg bg-brand-700 p-3 text-white">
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
        <div className="mt-10 text-center">
          <Button href={siteConfig.demoUrl}>See Rupyz AI in Action</Button>
        </div>
      </Container>
    </section>
  );
}
