import { CheckIcon, XIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui";
import { comparisonFeatures } from "@/lib/homepage-data";

export function WhyRupyz() {
  return (
    <section
      id="why-rupyz"
      className="bg-white py-16 lg:py-24"
      aria-labelledby="why-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Comparison"
          title="Why Rupyz"
          description="See how Rupyz compares to legacy SFA and DMS tools that stop at reporting."
          titleId="why-title"
          className="mb-12"
        />

        <div className="overflow-x-auto rounded-xl border border-brand-100 shadow-[0_10px_30px_rgba(50,46,128,0.08)]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Feature comparison between Rupyz and legacy tools
            </caption>
            <thead>
              <tr className="border-b border-brand-100 bg-brand-50">
                <th
                  scope="col"
                  className="px-6 py-4 text-sm font-semibold text-ink"
                >
                  Feature
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-center text-sm font-semibold text-brand-700"
                >
                  Rupyz
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 text-center text-sm font-semibold text-slate-500"
                >
                  Legacy Tools
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((feature, index) => (
                <tr
                  key={feature}
                  className={index % 2 === 0 ? "bg-white" : "bg-brand-50/40"}
                >
                  <th
                    scope="row"
                    className="px-6 py-4 text-sm font-medium text-ink"
                  >
                    {feature}
                  </th>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center rounded-full bg-success/15 p-1 text-success">
                      <CheckIcon className="h-5 w-5" />
                      <span className="sr-only">Included in Rupyz</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center rounded-full bg-slate-100 p-1 text-slate-400">
                      <XIcon className="h-5 w-5" />
                      <span className="sr-only">Not included in legacy tools</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
