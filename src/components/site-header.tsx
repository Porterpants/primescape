import Link from "next/link";
import { brand } from "@/lib/brand";
import { Container } from "@/components/container";
import { Button } from "@/components/button";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/estimate", label: "Get an Estimate" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[color-mix(in_oklab,var(--c-limestone),white_55%)] backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-[var(--c-evergreen)] text-[var(--c-limestone)]">
            <span className="font-serif text-lg">P</span>
          </div>
          <div className="leading-tight">
            <div className="font-serif text-base text-[var(--c-evergreen)]">
              {brand.name}
            </div>
            <div className="text-xs text-black/60">Premium landscaping, built clean.</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.slice(0, 3).map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="text-sm text-black/70 hover:text-black"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="secondary" href="/contact" className="hidden sm:inline-flex">
            Call / Text
          </Button>
          <Button href="/estimate">Get an Estimate</Button>
        </div>
      </Container>
    </header>
  );
}
