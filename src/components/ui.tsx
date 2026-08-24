import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`eyebrow ${tone === "dark" ? "text-gold-soft" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`display mt-3 text-3xl sm:text-4xl ${
          tone === "dark" ? "text-cream" : ""
        }`}
      >
        {title}
      </h2>
      <div className={`rule-diamond mt-5 ${centered ? "" : "max-w-[8rem]"}`}>
        <span className="h-2 w-2 rotate-45 bg-gold" />
      </div>
      {intro && (
        <p
          className={`mt-5 text-[1.02rem] leading-relaxed ${
            tone === "dark" ? "text-cream/80" : "text-body"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "gold" | "ghostLight";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.82rem] font-bold uppercase tracking-[0.11em] transition-colors";
  const styles = {
    solid: "bg-navy text-cream hover:bg-navy-deep",
    outline: "border-2 border-navy text-navy hover:bg-navy hover:text-cream",
    gold: "bg-gold-bright text-navy-ink hover:bg-gold",
    ghostLight: "border-2 border-cream/40 text-cream hover:bg-cream hover:text-navy",
  }[variant];

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={`${base} ${styles} ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Light masthead for every subpage — a dark plate on every page is what makes
 *  a site feel heavy, so subpages get cream and a gold rule instead. */
export function SubpageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-rule bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full bg-gold-pale/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display mt-3 text-4xl sm:text-5xl">{title}</h1>
        <div className="rule-diamond mt-6">
          <span className="h-2 w-2 rotate-45 bg-gold" />
        </div>
        {intro && (
          <p className="mx-auto mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-body">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
