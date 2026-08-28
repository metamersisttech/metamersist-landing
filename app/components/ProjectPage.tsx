import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { contact } from "../site";
import type { Project } from "../projects";

/**
 * Neutral palette (WEBSITE_BLUEPRINT_V1.md §7.3).
 *
 * These pages previously carried a per-product accent colour — orange for
 * Shivaar, pink for Flayr, purple for LegalNib, teal for AgriInsights. The
 * blueprint removes per-product accents: four palettes on one site read as four
 * companies, and the colour was doing identity work that the content should do.
 * Every product page now uses the one site accent and the shared ink/rule
 * tokens, so the deprecated per-product colour variables could be deleted from
 * globals.css entirely.
 */
const surface = {
  text: "text-accent",
  softBg: "bg-surface",
  numberBg: "bg-accent",
};

/**
 * Stage is communicated by the label, not by a colour. Production and In
 * Development are distinguished by contrast — the quieter treatment on
 * In Development is the honesty, per the blueprint's stage rules.
 */
const statusStyles = {
  live: "border-accent/40 text-accent",
  development: "border-rule-strong text-ink-muted",
};

export function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-12 md:pt-36 pb-12">
          <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
            <div className="mb-6">
              <Link
                href="/#solutions"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                All products
              </Link>
            </div>

            <div className="mb-8 flex justify-center">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${statusStyles[project.status]}`}
              >
                <span className="w-2 h-2 rounded-full bg-current" />
                {project.statusLabel}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.15] mb-8">
              {project.headline.before}{" "}
              <span className={surface.text}>{project.headline.accent}</span>
            </h1>

            <p className="text-text-muted text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-10">
              {project.tagline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(`${project.name} — Enquiry`)}`}
                className="inline-flex items-center justify-center rounded-full bg-sky px-6 py-3 text-lg font-medium text-white transition-all duration-300 hover:bg-sky-light active:scale-[0.98]"
              >
                Get in Touch
              </a>
              <Link
                href="/#solutions"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-lg font-semibold text-sky bg-sky/10 transition-all duration-300 hover:bg-sky/20"
              >
                Explore All Products
              </Link>
            </div>
          </div>
        </section>

        {/* Image banner */}
        <section className="mx-auto w-full max-w-[95%] mb-16 lg:mb-24">
          <div className={`${surface.softBg} rounded-3xl p-4 sm:p-6 lg:p-8`}>
            <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="95vw"
                className="object-cover"
                priority
              />
            </div>

            {project.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 sm:mt-6">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-rule bg-canvas px-6 py-5 text-center"
                  >
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-text-muted text-sm font-medium mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Features */}
        <section className="py-8 lg:py-12 px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className={`font-semibold text-xl mb-4 ${surface.text}`}>
              {project.featuresBadge}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {project.featuresTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-rule bg-surface p-8 transition-colors hover:bg-surface-strong"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${surface.softBg} flex items-center justify-center mb-5`}
                  >
                    <Icon className={`w-6 h-6 ${surface.text}`} strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className={`font-semibold text-xl mb-4 ${surface.text}`}>
              {project.stepsBadge}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-12">
              {project.stepsTitle}
            </h2>

            <div className="space-y-8">
              {project.steps.map((step, index) => (
                <div key={step.title} className="flex gap-5">
                  <div
                    className={`w-10 h-10 rounded-full ${surface.numberBg} text-white flex items-center justify-center font-bold text-lg flex-shrink-0`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                    <p className="text-text-muted text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div className="mt-14">
              <p className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">
                Built with
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-rule px-4 py-2 text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        {project.roadmap && (
          <section className="py-8 lg:py-12 px-4 sm:px-6 max-w-5xl mx-auto">
            <div className="max-w-3xl mx-auto">
              <p className={`font-semibold text-xl mb-4 ${surface.text}`}>
                On the roadmap
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {project.roadmap.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-rule bg-surface p-8">
                    <span className="mb-4 inline-block rounded-full border border-rule-strong px-2 py-0.5 text-xs font-medium text-ink-muted">
                      Coming soon
                    </span>
                    <h3 className="text-xl font-bold mb-2">{item.label}</h3>
                    <p className="text-text-muted leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
          <div className={`${surface.softBg} rounded-3xl px-6 py-16 sm:py-20 text-center`}>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {project.cta.heading}
            </h2>
            <p className="text-foreground/70 text-lg font-medium mb-8 max-w-xl mx-auto">
              {project.cta.sub}
            </p>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent(`${project.name} — Enquiry`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-lg font-medium text-background transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
