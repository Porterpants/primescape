import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  variant?: Variant;
  href?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

const styles: Record<Variant, string> = {
  primary:
    "bg-[var(--c-evergreen)] text-[var(--c-limestone)] hover:bg-[color-mix(in_oklab,var(--c-evergreen),black_8%)]",
  secondary:
    "bg-[var(--c-limestone)] text-[var(--c-evergreen)] border border-black/10 hover:bg-white",
  ghost:
    "bg-transparent text-[var(--c-evergreen)] hover:bg-black/5",
};

export function Button({
  variant = "primary",
  className,
  href,
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-copper)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

  if (href) {
    return (
      <Link
        href={href}
        className={cn(base, styles[variant], className)}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    );
  }

  return (
    <button
      className={cn(base, styles[variant], className)}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  );
}
