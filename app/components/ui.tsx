/**
 * Shared, reusable primitives for the MetaMersist site.
 *
 * Deliberately small and unopinionated so /about, /products, /technology and
 * /contact can build on exactly the same visual system as the homepage.
 * Everything here is a server component — no state, no effects.
 */

import Link from "next/link";
import type { ReactNode } from "react";
import type { CapabilityStage } from "../site";

/* ------------------------------------------------------------------ layout */

type Measure = "reading" | "wide" | "full";

const measureClass: Record<Measure, string> = {
  /** Narrow reading column (~640px) for long-form sections. */
  reading: "max-w-measure",
  /** Structured sections: diagrams, bands, grids. */
  wide: "max-w-wide",
  /** Statement sections that should feel expansive. */
  full: "max-w-[85rem]",
};

/**
 * A page section. `id` is used by the in-page anchors the blueprint specifies
 * (/#method, /#products, /#problem).
 */
export function Section({
  id,
  children,
  measure = "wide",
  className = "",
  bordered = false,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  measure?: Measure;
  className?: string;
  /** Draw a hairline rule along the top edge. */
  bordered?: boolean;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={[
        "px-6 sm:px-8",
        bordered ? "border-t border-rule" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={`mx-auto w-full ${measureClass[measure]}`}>{children}</div>
    </section>
  );
}

/* -------------------------------------------------------------- typography */

/**
 * Small uppercase meta line above a heading. Rendered as a paragraph, not a
 * heading, so it never enters the document outline.
 */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-muted ${className}`}
    >
      {children}
    </p>
  );
}

/** Standard section heading. Large, tight, left-aligned. */
export function SectionHeading({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`text-3xl sm:text-4xl lg:text-display-sm font-semibold tracking-tight text-ink text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

/** Body paragraph at reading size. */
export function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-base sm:text-[1.0625rem] leading-[1.75] text-ink-secondary ${className}`}
    >
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------- links */

/** The primary action. Solid, but restrained — no gradient, no shadow. */
export function ButtonLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-colors duration-200 hover:bg-accent-hover ${className}`}
    >
      {children}
    </Link>
  );
}

/** The quiet secondary action. Outline only. */
export function OutlineLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-sm border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-surface ${className}`}
    >
      {children}
    </Link>
  );
}

/**
 * Inline text link with a persistent underline offset — used everywhere the
 * blueprint says "soft, inline text link — not a button".
 */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors duration-200 hover:decoration-accent ${className}`}
    >
      {children}
      <span aria-hidden="true">&rarr;</span>
    </Link>
  );
}

/* ------------------------------------------------------------- stage chips */

/**
 * Honest stage label. Every product and capability on the site carries one
 * (blueprint binding rule 4). Production reads as normal weight; the other two
 * are visually quieter, because the demotion is the honesty.
 */
export function StageChip({
  stage,
  detail,
  className = "",
}: {
  stage: CapabilityStage;
  detail?: string;
  className?: string;
}) {
  const tone =
    stage === "Production"
      ? "border-accent/40 text-accent"
      : "border-rule-strong text-ink-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] ${tone} ${className}`}
    >
      {stage}
      {detail ? (
        <>
          <span aria-hidden="true" className="opacity-50">
            &middot;
          </span>
          <span className="normal-case tracking-normal">{detail}</span>
        </>
      ) : null}
    </span>
  );
}

/* -------------------------------------------------------- portrait framing */

/**
 * A portrait slot at a fixed 4:5 aspect ratio.
 *
 * Real photographs do not exist yet. Rather than a circular avatar or a
 * stretched stand-in, this renders a plain neutral frame at exactly the final
 * ratio, so dropping the real image in later requires no re-layout at all.
 * See the photo brief in WEBSITE_BLUEPRINT_V1.md §9.2 — same background,
 * framing and light for all four people.
 */
export function PortraitFrame({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      // aspect-[4/5] is the contract with the eventual photograph.
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-rule bg-surface ${className}`}
      role="img"
      aria-label="Portrait photograph to follow"
    >
      {/* A single hairline mark, centred. No icon, no silhouette, no initials. */}
      <div className="absolute inset-0 flex items-end justify-start p-4">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink-faint">
          Portrait to follow
        </span>
      </div>
    </div>
  );
}
