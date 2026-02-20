import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { services } from "@/lib/content";

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <Container className="py-12 sm:py-14">
      <div className="space-y-3">
        <h1 className="font-serif text-4xl text-[var(--c-evergreen)]">Services</h1>
        <p className="max-w-2xl text-sm text-black/70">
          PrimeScape Utah is built for homeowners who want a premium finish and
          business-level execution: clear scope, documented standards, and a
          schedule you can plan around.
        </p>
      </div>

      <div className="mt-10 grid gap-4">
        {services.map((s) => (
          <section
            key={s.slug}
            className="rounded-3xl border border-black/10 bg-white p-7"
          >
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
              <div>
                <h2 className="font-serif text-2xl text-[var(--c-evergreen)]">
                  {s.name}
                </h2>
                <p className="mt-2 text-sm text-black/70">{s.summary}</p>

                <ul className="mt-5 grid gap-2 text-sm text-black/75 sm:grid-cols-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 md:flex-col md:items-end">
                <Button href="/estimate" className="px-6">
                  Get Estimate
                </Button>
                <Button variant="secondary" href="/contact" className="px-6">
                  Ask a question
                </Button>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-black/10 bg-[var(--c-limestone)] p-7">
        <div className="grid gap-4 md:grid-cols-2 md:items-center">
          <div>
            <div className="font-serif text-2xl text-[var(--c-evergreen)]">
              Not sure what you need?
            </div>
            <div className="mt-1 text-sm text-black/70">
              Send photos and we’ll recommend the cleanest path to your goal.
            </div>
          </div>
          <div className="md:justify-self-end">
            <Button href="/estimate" className="px-6">
              Start an Estimate
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
