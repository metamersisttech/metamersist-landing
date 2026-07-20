import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { footer } from "../content";
import type { Project, ProjectAccent } from "../projects";

const accentStyles: Record<
  ProjectAccent,
  { text: string; softBg: string; chip: string; numberBg: string }
> = {
  orange: {
    text: "text-orange",
    softBg: "bg-orange-light",
    chip: "bg-orange-light text-orange",
    numberBg: "bg-orange",
  },
  pink: {
    text: "text-pink-600",
    softBg: "bg-pink",
    chip: "bg-pink text-pink-600",
    numberBg: "bg-pink-600",
  },
  purple: {
    text: "text-purple",
    softBg: "bg-purple-light",
    chip: "bg-purple-light text-purple",
    numberBg: "bg-purple",
  },
  teal: {
    text: "text-teal",
    softBg: "bg-teal-light",
    chip: "bg-teal-light text-teal",
    numberBg: "bg-teal",
  },
};

const statusStyles = {
  live: "bg-green-100 text-green-700",
  development: "bg-amber-100 text-amber-700",
};

export function ProjectPage({ project }: { project: Project }) {
  const accent = accentStyles[project.accent];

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
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${statusStyles[project.status]}`}
              >
                <span className="w-2 h-2 rounded-full bg-current" />
                {project.statusLabel}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.15] mb-8">
              {project.headline.before}{" "}
              <span className={accent.text}>{project.headline.accent}</span>
            </h1>

            <p className="text-text-muted text-lg sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-10">
              {project.tagline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${footer.contact.email}?subject=${encodeURIComponent(`${project.name} — Enquiry`)}`}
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
          <div className={`${accent.softBg} rounded-3xl p-4 sm:p-6 lg:p-8`}>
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
                    className="bg-white/70 rounded-2xl px-6 py-5 text-center"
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
            <p className={`font-semibold text-xl mb-4 ${accent.text}`}>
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
                  className="bg-gray-50 rounded-3xl p-8 hover:bg-gray-100 transition-colors"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${accent.softBg} flex items-center justify-center mb-5`}
                  >
                    <Icon className={`w-6 h-6 ${accent.text}`} strokeWidth={1.75} />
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
            <p className={`font-semibold text-xl mb-4 ${accent.text}`}>
              {project.stepsBadge}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-12">
              {project.stepsTitle}
            </h2>

            <div className="space-y-8">
              {project.steps.map((step, index) => (
                <div key={step.title} className="flex gap-5">
                  <div
                    className={`w-10 h-10 rounded-full ${accent.numberBg} text-white flex items-center justify-center font-bold text-lg flex-shrink-0`}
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
                    className="px-4 py-2 rounded-full bg-foreground/5 text-sm font-medium"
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
              <p className={`font-semibold text-xl mb-4 ${accent.text}`}>
                On the roadmap
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {project.roadmap.map((item) => (
                  <div key={item.label} className="bg-gray-50 rounded-3xl p-8">
                    <span className="inline-block px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded-full mb-4">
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
          <div className={`${accent.softBg} rounded-3xl px-6 py-16 sm:py-20 text-center`}>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {project.cta.heading}
            </h2>
            <p className="text-foreground/70 text-lg font-medium mb-8 max-w-xl mx-auto">
              {project.cta.sub}
            </p>
            <a
              href={`mailto:${footer.contact.email}?subject=${encodeURIComponent(`${project.name} — Enquiry`)}`}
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
