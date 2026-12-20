import { Container } from "@/components/ui";
import { footerLinks, siteConfig } from "@/lib/homepage-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-2xl font-extrabold tracking-tight text-white">
              Rupyz
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-100/80">
              AI-native GrowthOS for FMCG and consumer brands in India. SFA, DMS,
              WhatsApp ordering, and AI that helps you grow — not just track.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-100/75 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-100/75 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-brand-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Rupyz. All rights reserved.</p>
          <p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="transition-colors hover:text-accent-400"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
