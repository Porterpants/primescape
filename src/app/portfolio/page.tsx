import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { BeforeAfter } from "@/components/before-after";
import { caseStudies } from "@/lib/content";

export const metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <Container className="py-12 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-serif text-4xl text-[var(--c-evergreen)]">
            Portfolio
          </h1>
          <p className="max-w-2xl text-sm text-black/70">
            Proof of craft. Replace the placeholders with real before/after
            photos for your project submission.
          </p>
        </div>
        <Button href="/estimate">Get an Estimate</Button>
      </div>

      <div className="mt-10 grid gap-10">
        {caseStudies.map((c) => (
          <section key={c.title} className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-[var(--c-limestone)] px-3 py-1 text-xs text-black/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="font-serif text-2xl text-[var(--c-evergreen)]">
                {c.title}
              </h2>
              <div className="text-sm text-black/60">{c.location}</div>
              <ul className="mt-4 grid gap-2 text-sm text-black/75">
                {c.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button variant="secondary" href="/estimate">
                  Price a project like this
                </Button>
              </div>
            </div>

            <BeforeAfter
              before={{ src: c.before.image, alt: c.before.label }}
              after={{ src: c.after.image, alt: c.after.label }}
            />
          </section>
        ))}
      </div>
    </Container>
  );
}
