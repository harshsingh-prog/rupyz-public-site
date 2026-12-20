import { Button, Container, PlaceholderImage } from "@/components/ui";
import { siteConfig } from "@/lib/homepage-data";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-white pt-12 pb-16 lg:pt-20 lg:pb-24"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100 via-brand-50 to-white"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
              The GrowthOS for FMCG Brands
            </p>
            <h1
              id="hero-title"
              className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              AI-Powered SFA, DMS &amp;{" "}
              <span className="text-accent-500">WhatsApp Ordering</span> for FMCG
              Brands in India
            </h1>
            <p className="mt-4 text-xl font-medium text-brand-700">
              The GrowthOS that doesn&apos;t just track your sales — it helps you
              grow them.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">
              Rupyz is an AI-native GrowthOS for FMCG and consumer brands in
              India. It brings Sales Force Automation, Distributor Management,
              order management on WhatsApp &amp; Tally, AI order calling and
              outlet discovery into one platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={siteConfig.demoUrl}>Book a Demo</Button>
              <Button href={siteConfig.aiCallUrl} variant="outline">
                Hear our AI call a retailer
              </Button>
            </div>
          </div>
          <PlaceholderImage
            label="Rupyz platform dashboard preview"
            className="w-full"
            aspectRatio="video"
          />
        </div>
      </Container>
    </section>
  );
}
