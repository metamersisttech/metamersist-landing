import type { ReactNode } from "react";

/**
 * The seven-step method — WEBSITE_BLUEPRINT_V1.md §6 §04.
 *
 * The blueprint calls for a horizontal seven-step flow with a visible return
 * arrow from 07 back to 01, "because the loop is the argument". It is built
 * from real semantic markup (an ordered list) rather than an SVG, so it is
 * readable by assistive technology, reflows on small screens, and stays
 * legible in both themes. The return arrow is drawn as an explicit rule.
 *
 * Reusable on /about.
 */

export interface MethodStep {
  number: string;
  title: string;
  body: ReactNode;
}

export function MethodLoop({
  steps,
  className = "",
}: {
  steps: MethodStep[];
  className?: string;
}) {
  return (
    <div className={className}>
      <ol className="border-t border-rule">
        {steps.map((step) => (
          <li
            key={step.number}
            className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-rule py-7 sm:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[5rem_16rem_minmax(0,1fr)] lg:py-8"
          >
            <span
              aria-hidden="true"
              className="font-mono text-sm tabular-nums text-ink-faint"
            >
              {step.number}
            </span>
            <h3 className="text-lg font-semibold tracking-tight text-ink text-balance">
              {step.title}
            </h3>
            <p className="text-base leading-[1.7] text-ink-secondary sm:col-start-2 lg:col-start-3">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      {/* The loop. Step 07 returns to step 01 — that return is the argument. */}
      <div
        className="mt-6 flex items-center gap-4 text-accent"
        aria-hidden="true"
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em]">
          &larr; back to 01
        </span>
        <span className="h-px flex-1 bg-accent/35" />
      </div>
      <p className="mt-3 max-w-measure text-sm text-ink-muted">
        The seventh step returns to the first. The sequence is a loop, not a
        line.
      </p>
    </div>
  );
}
