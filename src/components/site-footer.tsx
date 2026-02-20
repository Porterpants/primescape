import Link from "next/link";
import { brand } from "@/lib/brand";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-[var(--c-limestone)]">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="font-serif text-lg text-[var(--c-evergreen)]">
              {brand.name}
            </div>
            <p className="text-sm text-black/70">
              Business-ready landscaping: clean proposals, clean installs, and a
              process you can trust.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="font-medium text-black/80">Explore</div>
            <div className="grid gap-1">
              <Link className="text-black/70 hover:text-black" href="/services">
                Services
              </Link>
              <Link className="text-black/70 hover:text-black" href="/portfolio">
                Portfolio
              </Link>
              <Link className="text-black/70 hover:text-black" href="/estimate">
                Get an Estimate
              </Link>
              <Link className="text-black/70 hover:text-black" href="/contact">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="font-medium text-black/80">Contact</div>
            <div className="text-black/70">{brand.serviceArea}</div>
            <div className="text-black/70">{brand.phone}</div>
            <div className="text-black/70">{brand.email}</div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-black/60 md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </div>
          <div>Built for a business-ready student project.</div>
        </div>
      </Container>
    </footer>
  );
}
