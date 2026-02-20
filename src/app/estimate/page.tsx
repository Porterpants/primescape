import { Container } from "@/components/container";
import { EstimateForm } from "@/components/estimate-form";

export const metadata = {
  title: "Get an Estimate",
};

export default function EstimatePage() {
  return (
    <Container className="py-12 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
        <div className="space-y-3">
          <h1 className="font-serif text-4xl text-[var(--c-evergreen)]">
            Get an Estimate
          </h1>
          <p className="max-w-2xl text-sm text-black/70">
            This version doesn’t show automated pricing yet — it’s a clean,
            business-ready intake flow that captures the details needed for a
            fast follow‑up.
          </p>

          <div className="mt-6 grid gap-3 rounded-3xl border border-black/10 bg-[var(--c-limestone)] p-6 text-sm text-black/70">
            <div className="font-medium text-black">What happens next</div>
            <ul className="grid gap-2">
              <li className="flex gap-2">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                We confirm scope and whether a site visit is needed.
              </li>
              <li className="flex gap-2">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                We send a written proposal with timeline and terms.
              </li>
              <li className="flex gap-2">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--c-copper)]" />
                Install includes before/after photos and cleanup standards.
              </li>
            </ul>
          </div>
        </div>

        <div>
          <EstimateForm />
        </div>
      </div>
    </Container>
  );
}
