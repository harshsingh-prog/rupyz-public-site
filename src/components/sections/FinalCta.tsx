import { Button, Container } from "@/components/ui";
import { siteConfig } from "@/lib/homepage-data";

export function FinalCta() {
  return (
    <section className="bg-white py-16 lg:py-24" aria-labelledby="final-cta-title">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-brand-800 bg-gradient-to-br from-brand-700 to-brand-900 px-6 py-12 text-center shadow-[0_24px_60px_rgba(50,46,128,0.28)] sm:px-12 sm:py-16">
          <h2
            id="final-cta-title"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            See what your sales team — and your AI — could do for you.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-100">
            Book a 30-minute demo and we&apos;ll run a free Coverage Audit on one
            of your cities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={siteConfig.demoUrl} variant="accent">
              Book a Demo
            </Button>
            <Button href={siteConfig.aiCallUrl} variant="outlineLight">
              Hear the AI Call a Retailer
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
