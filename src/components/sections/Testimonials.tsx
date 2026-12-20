import { Container, SectionHeading } from "@/components/ui";
import { testimonials } from "@/lib/homepage-data";

export function Testimonials() {
  return (
    <section
      className="section-tint py-16 lg:py-24"
      aria-labelledby="testimonials-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Customer Success"
          title="Trusted by brands that grow with Rupyz"
          titleId="testimonials-title"
          className="mb-12"
        />
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.company}
              className="card-rupyz rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50 to-brand-100 text-sm font-bold text-brand-700"
                  role="img"
                  aria-label={`${testimonial.company} logo`}
                >
                  {testimonial.company.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    {testimonial.company}
                  </h3>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <blockquote className="mt-5 border-l-4 border-brand-700 pl-4">
                <p className="text-base leading-relaxed text-body">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-3 text-sm font-medium text-slate-500">
                  — {testimonial.author}
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
