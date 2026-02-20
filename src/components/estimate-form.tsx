"use client";

import { useMemo, useState } from "react";
import { services } from "@/lib/content";
import { Button } from "@/components/button";

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  serviceSlugs: string[];
  budgetBand: string;
  timeline: string;
  details: string;
};

const budgetBands = [
  "Not sure yet",
  "$500–$2,000",
  "$2,000–$7,500",
  "$7,500–$20,000",
  "$20,000+",
];

const timelines = [
  "ASAP",
  "Next 2–4 weeks",
  "Next 1–3 months",
  "3–6 months",
  "Just researching",
];

export function EstimateForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    address: "",
    serviceSlugs: [],
    budgetBand: budgetBands[0],
    timeline: timelines[1],
    details: "",
  });

  const canSubmit = useMemo(() => {
    return (
      form.name.trim().length > 1 &&
      (form.phone.trim().length > 6 || form.email.trim().includes("@")) &&
      form.address.trim().length > 5 &&
      form.serviceSlugs.length > 0
    );
  }, [form]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setError(null);

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => "Submission failed");
      setStatus("error");
      setError(msg);
      return;
    }

    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-8">
        <div className="font-serif text-2xl text-[var(--c-evergreen)]">
          Request received.
        </div>
        <p className="mt-2 text-sm text-black/70">
          We’ll review and follow up with next steps. If you included photos and
          measurements, turnaround is faster.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href="/portfolio" variant="secondary">
            View portfolio
          </Button>
          <Button href="/contact">Contact</Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5">
        <div>
          <div className="text-sm font-medium text-black">What do you need?</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {services.map((s) => {
              const checked = form.serviceSlugs.includes(s.slug);
              return (
                <label
                  key={s.slug}
                  className={
                    "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition " +
                    (checked
                      ? "border-[var(--c-evergreen)] bg-[color-mix(in_oklab,var(--c-evergreen),white_92%)]"
                      : "border-black/10 bg-white hover:bg-black/[0.02]")
                  }
                >
                  <input
                    type="checkbox"
                    className="mt-1 accent-[var(--c-copper)]"
                    checked={checked}
                    onChange={(e) => {
                      setForm((f) => ({
                        ...f,
                        serviceSlugs: e.target.checked
                          ? [...f.serviceSlugs, s.slug]
                          : f.serviceSlugs.filter((x) => x !== s.slug),
                      }));
                    }}
                  />
                  <div>
                    <div className="text-sm font-medium text-black">{s.name}</div>
                    <div className="mt-1 text-xs text-black/60">{s.summary}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Full name"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            placeholder="Porter P."
            required
          />
          <Field
            label="Address"
            value={form.address}
            onChange={(v) => setForm((f) => ({ ...f, address: v }))}
            placeholder="123 W Main St, St. George"
            required
          />
          <Field
            label="Phone (preferred)"
            value={form.phone}
            onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
            placeholder="(435) 555-0123"
          />
          <Field
            label="Email"
            value={form.email}
            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
            placeholder="you@example.com"
            type="email"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Budget (optional)"
            value={form.budgetBand}
            onChange={(v) => setForm((f) => ({ ...f, budgetBand: v }))}
            options={budgetBands}
          />
          <Select
            label="Timeline"
            value={form.timeline}
            onChange={(v) => setForm((f) => ({ ...f, timeline: v }))}
            options={timelines}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-black">Details</label>
          <textarea
            value={form.details}
            onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
            rows={5}
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-[var(--c-copper)] focus:ring-2"
            placeholder="Tell us what you want changed, any issues, access notes, HOA rules, etc."
          />
          <div className="mt-2 text-xs text-black/50">
            Tip: paste links to photos (Google Photos, iCloud) if you have them.
          </div>
        </div>

        {status === "error" && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error ?? "Submission failed"}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-black/60">
            Submitting sends your request to our internal intake spreadsheet.
          </div>
          <Button type="submit" disabled={!canSubmit || status === "submitting"}>
            {status === "submitting" ? "Submitting…" : "Submit request"}
          </Button>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-black">
        {label}
        {required ? <span className="text-[var(--c-copper)]"> *</span> : null}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={type ?? "text"}
        required={required}
        className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-[var(--c-copper)] focus:ring-2"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-sm font-medium text-black">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none ring-[var(--c-copper)] focus:ring-2"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
