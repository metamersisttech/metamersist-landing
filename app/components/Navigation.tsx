"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { navigation } from "../site";

/**
 * Site navigation — WEBSITE_BLUEPRINT_V1.md §15.1.
 *
 * Three destinations (Products · Technology · About) and one quiet action
 * (Contact). "Get Started", "Book a Demo" and "Sign In" are retired: each
 * promised something that does not exist.
 */
export function Navigation() {
  const [open, setOpen] = useState(false);

  // Lock background scroll while the mobile panel is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-wide items-center justify-between gap-6 px-6 py-4 sm:px-8"
      >
        <Link href="/" className="shrink-0 rounded-sm" aria-label="MetaMersist — home">
          <Logo />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-ink-secondary transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={navigation.action.href}
            className="inline-flex items-center rounded-sm border border-rule-strong px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-surface"
          >
            {navigation.action.label}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 rounded-sm p-2 text-ink transition-colors duration-200 hover:bg-surface md:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${
                open ? "top-2 rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-px w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${
                open ? "top-2 -rotate-45" : "top-3.5"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-rule bg-canvas md:hidden"
      >
        <ul className="mx-auto flex max-w-wide flex-col px-6 py-2 sm:px-8">
          {navigation.links.map((link) => (
            <li key={link.href} className="border-b border-rule last:border-b-0">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-4 text-lg font-medium text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-wide px-6 pb-6 sm:px-8">
          <Link
            href={navigation.action.href}
            onClick={() => setOpen(false)}
            className="inline-flex w-full items-center justify-center rounded-sm border border-rule-strong px-4 py-3 text-sm font-medium text-ink"
          >
            {navigation.action.label}
          </Link>
        </div>
      </div>
    </header>
  );
}
