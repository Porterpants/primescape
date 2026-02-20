import Image from "next/image";
import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { services, caseStudies } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_400px_at_10%_0%,color-mix(in_oklab,var(--c-sage),white_70%),transparent),radial-gradient(700px_350px_at_90%_10%,color-mix(in_oklab,var(--c-copper),white_70%),transparent)]" />
        <Container className="py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs text-black/70">
                <span className="size-2 rounded-full bg-[var(--c-sage)]" />
                Premium landscaping · Water‑wise by default
              </div>

              <h1 className="font-serif text-4xl leading-[1.05] text-[var(--c-evergreen)] sm:text-5xl">
                Design-forward landscapes.
                <br />
                Built clean.
              </h1>

              <p className="max-w-xl text-base text-black/70 sm:text-lg">
                PrimeScape Utah delivers high-end outdoor upgrades with the kind
                of process businesses expect: fast response times, clear scope,
                photo documentation, and tight scheduling.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/estimate" className="px-6">
                  Get an Estimate
                </Button>
                <Button variant="secondary" href="/portfolio" className="px-6">
                  View Portfolio
                </Button>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-black/70">
                <div>
                  <div className="font-semibold text-black">4.9★</div>
                  <div className="text-xs">Average rating</div>
                </div>
                <div>
                  <div className="font-semibold text-black">Licensed & Insured</div>
                  <div className="text-xs">Professional crews</div>
                </div>
                <div>
                  <div className="font-semibold text-black">Before/After Proof</div>
                  <div className="text-xs">Documented standards</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-[color-mix(in_oklab,var(--c-evergreen),white_88%)] blur-2xl" />
              <div className="overflow-hidden rounded-3xl border border-black/10 bg-white">
                <Image
                  src={caseStudies[0].after.image}
                  alt="PrimeScape Utah featured project"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--c-limestone)]">
        <Container className="py-14">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-[var(--c-evergreen)]">
                Services
              </h2>
              <p className="text-sm text-black/70">
                Built for homeowners who want premium results without chaos.
              </p>
            </div>
            <Button variant="ghost" href="/services" className="hidden sm:inline-flex">
              Explore all →
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {services.slice(0, 4).map((s) => (
              <div
                key={s.slug}
                className="rounded-2xl border border-black/10 bg-white p-6"
              >
                <div className="mb-2 font-serif text-xl text-[var(--c-evergreen)]">
                  {s.name}
                </div>
                <p className="text-sm text-black/70">{s.summary}</p>
                <ul className="mt-4 grid gap-2 text-sm text-black/70">
                  {s.bullets.slice(0, 3).map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Button variant="secondary" href="/services" className="w-full">
              Explore Services
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl text-[var(--c-evergreen)]">
                How it works
              </h2>
              <p className="text-sm text-black/70">
                Premium experience means predictable execution.
              </p>
            </div>
            <ol className="grid gap-4">
              {[
                {
                  title: "Submit your request",
                  text: "Use the estimator to tell us what you want. Photos help.",
                },
                {
                  title: "We confirm scope",
                  text: "We follow up quickly to lock scope, timeline, and site details.",
                },
                {
                  title: "Install with documentation",
                  text: "Crews follow a checklist: before photos, quality checks, after photos.",
                },
              ].map((s, idx) => (
                <li
                  key={s.title}
                  className="rounded-2xl border border-black/10 bg-[var(--c-limestone)] p-6"
                >
                  <div className="mb-1 text-xs text-black/50">Step {idx + 1}</div>
                  <div className="font-medium text-black">{s.title}</div>
                  <div className="mt-1 text-sm text-black/70">{s.text}</div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 rounded-3xl border border-black/10 bg-[var(--c-evergreen)] p-8 text-[var(--c-limestone)]">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div>
                <div className="font-serif text-2xl">Ready to price your yard?</div>
                <div className="mt-2 text-sm text-white/80">
                  No login. No pressure. Just a clean request we can respond to.
                </div>
              </div>
              <div className="flex gap-3 md:justify-end">
                <Button href="/estimate" className="bg-[var(--c-copper)] text-white hover:bg-[color-mix(in_oklab,var(--c-copper),black_10%)]">
                  Start Estimate
                </Button>
                <Button variant="secondary" href="/contact">
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
