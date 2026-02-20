import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { brand } from "@/lib/brand";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-3">
          <h1 className="font-serif text-4xl text-[var(--c-evergreen)]">Contact</h1>
          <p className="max-w-xl text-sm text-black/70">
            Prefer text? No problem. For the fastest turnaround, use the estimate
            intake so we get the details in one shot.
          </p>

          <div className="mt-6 grid gap-3 rounded-3xl border border-black/10 bg-white p-7 text-sm">
            <div>
              <div className="text-xs text-black/50">Service area</div>
              <div className="font-medium text-black">{brand.serviceArea}</div>
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-black/50">Phone</div>
              <div className="font-medium text-black">{brand.phone}</div>
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-black/50">Email</div>
              <div className="font-medium text-black">{brand.email}</div>
            </div>

            <div className="pt-3">
              <Button href="/estimate" className="w-full">
                Get an Estimate
              </Button>
              <div className="mt-2 text-xs text-black/50">
                This is a student project site — contact details are placeholders.
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-black/10 bg-[var(--c-limestone)] p-7">
          <div className="font-serif text-2xl text-[var(--c-evergreen)]">
            Service Area
          </div>
          <p className="mt-2 text-sm text-black/70">
            For a professional, scalable look, show a clear coverage boundary.
            For your project, replace this with a real map embed.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white">
            <iframe
              title="Service area map"
              className="h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.9788942723595!2d-113.584131!3d37.104153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80ca44d15b0c7a4f%3A0x4b5c2f642a0c2d1!2sSt.%20George%2C%20UT!5e0!3m2!1sen!2sus!4v0"
            />
          </div>

          <div className="mt-4 text-xs text-black/50">
            Note: embed uses a generic St. George map for demo purposes.
          </div>
        </div>
      </div>
    </Container>
  );
}
