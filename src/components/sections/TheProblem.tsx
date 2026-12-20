import { AlertIcon } from "@/components/ui/Icons";
import { Container, SectionHeading } from "@/components/ui";
import { problems } from "@/lib/homepage-data";

export function TheProblem() {
  return (
    <section className="bg-white py-16 lg:py-24" aria-labelledby="problem-title">
      <Container>
        <SectionHeading
          title="Running FMCG distribution on disconnected tools is quietly costing you growth."
          titleId="problem-title"
          className="mb-12"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <li
              key={problem.title}
              className="flex gap-4 rounded-xl border border-red-100 bg-red-50/50 p-5"
            >
              <div className="shrink-0 rounded-lg bg-red-100 p-2 text-red-600">
                <AlertIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink">{problem.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  {problem.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
