import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { GroundedRetrievalDiagram } from "../components/GroundedRetrievalDiagram";
import {
  ButtonLink,
  Eyebrow,
  OutlineLink,
  Prose,
  Section,
  SectionHeading,
  StageChip,
  TextLink,
} from "../components/ui";
import { capabilities, type CapabilityStage } from "../site";

/**
 * /technology — WEBSITE_BLUEPRINT_V1.md §12.
 *
 * Seven blocks: intro, the core architecture diagram (reused from the
 * homepage), the capability matrix by stage, the decisions and trade-offs,
 * the explicit negatives, the capability-to-product mapping, and the close.
 *
 * The distinguishing feature of this page is candour about its own limits.
 * Permanently absent: any inference-latency figure, any model count, any GPU
 * claim, and any statement that MetaMersist operates inference infrastructure.
 */

export const metadata: Metadata = {
  title: "How we build",
  description:
    "Retrieval before generation, with citations. Personal data stripped before the model call. Attendance verified by QR instead of location. The architecture behind MetaMersist's products — and an honest account of what we don't run yet.",
  openGraph: {
    title: "How MetaMersist builds",
    description:
      "Retrieve before you generate, and cite it. Strip personal data before the model call. Verify with a QR scan instead of a location. Plus an honest account of what we don't run yet.",
    type: "website",
    url: "/technology",
  },
};

/** The matrix is grouped by stage, in descending order of what actually runs. */
const STAGE_ORDER: CapabilityStage[] = [
  "Production",
  "In Development",
  "Research",
  "Planned",
];

const STAGE_INTRO: Record<CapabilityStage, string> = {
  Production: "Running today, in a product people use.",
  "In Development":
    "Actively being built. Not available to anyone outside the team.",
  Research: "A question we're investigating. It may never become a product.",
  Planned: "Intended, not started. Not described in the present tense anywhere.",
};

/** Longer versions of the four decisions in homepage §06. */
const TRADE_OFFS = [
  {
    number: "01",
    title: "Retrieve before you generate — and cite what you used",
    body: "A model asked a legal question will answer it, whether or not it has grounds to. The alternative is to make the answer checkable: search the corpus first, constrain the draft to what came back, and show the sources alongside it. That costs a retrieval step and some latency, and it narrows what the system is willing to say. Both of those are the point. An advocate does not need a tool that is confident; they need one whose output they can verify in the time it takes to read a citation.",
  },
  {
    number: "02",
    title: "Run the reasoning as explicit stages, not one call",
    body: "Query rewrite, retrieval, synthesis, citation. Each stage is separately inspectable, separately measurable and separately replaceable. A single opaque call can only ever be swapped out whole, and when it degrades you learn nothing about why. The cost is more moving parts; the return is that improvement is possible at all.",
  },
  {
    number: "03",
    title: "Strip what is sensitive before it leaves our server",
    body: "Personal identifiers in case facts are replaced with placeholder tokens on our server before anything reaches a model. Dictated audio is deleted once it has been transcribed. Court documents read by QR are not stored as images. Flayr confirms attendance with a QR scan at the venue rather than by reading a location — the harder implementation, chosen because a capability that is not built cannot leak, cannot be subpoenaed and cannot be quietly repurposed later.",
  },
  {
    number: "04",
    title: "Make technology justify itself",
    body: "Every component adds cost, failure modes and surface area, and the user pays for all three. Shivaar has no model in it. The problem there was access to a market and to price information, which needed a marketplace — adding a model would have added expense the farmer carries for our benefit. Where a model changes the outcome we use one, and we say which product that is.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />

      <main id="main" className="flex-1">
        {/* ---------------------------------------------------------------
            T1 — Intro.
            --------------------------------------------------------------- */}
        <Section
          measure="full"
          className="pt-16 pb-20 sm:pt-24 lg:pt-32 lg:pb-28"
          labelledBy="technology-hero"
        >
          <Eyebrow>Technology &middot; What runs, and what doesn&rsquo;t</Eyebrow>
          <h1
            id="technology-hero"
            className="mt-6 max-w-[19ch] text-4xl font-semibold tracking-tight text-ink text-balance sm:text-display-md lg:text-display-lg"
          >
            Technology has to justify itself here.
          </h1>

          <div className="mt-10 max-w-measure space-y-6">
            <Prose>
              This page describes what our products are actually built from, at
              the level of detail an engineer would want, and labels every
              capability with the stage it is genuinely at.
            </Prose>
            <Prose>
              It includes the negatives. We do not operate GPU infrastructure.
              We have not fine-tuned a model. We publish no latency figure. Those
              gaps are on this page for the same reason the architecture is: a
              technical claim is only worth anything next to the ones we
              didn&rsquo;t make.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            T2 — The core architecture. Diagram reused from the homepage.
            --------------------------------------------------------------- */}
        <Section
          id="architecture"
          bordered
          className="py-16 lg:py-24"
          labelledBy="architecture-heading"
        >
          <Eyebrow>The core architecture</Eyebrow>
          <SectionHeading id="architecture-heading" className="mt-5">
            Grounded retrieval, with the redaction boundary drawn
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            This is the sequence behind LegalNib, and the substrate now being
            reused to build AgriInsights. The most important line in it is the
            one on the left: personal identifiers are replaced with placeholder
            tokens on our server, before anything crosses to a model.
          </Prose>

          <GroundedRetrievalDiagram className="mt-14" />
        </Section>

        {/* ---------------------------------------------------------------
            T3 — Capability matrix, grouped by stage.
            --------------------------------------------------------------- */}
        <Section
          id="capabilities"
          bordered
          className="py-16 lg:py-24"
          labelledBy="capabilities-heading"
        >
          <Eyebrow>Capability matrix</Eyebrow>
          <SectionHeading id="capabilities-heading" className="mt-5">
            Every capability, and the stage it is really at
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            Each entry says what it is, why it matters and where it is used.
            Nothing appears here that isn&rsquo;t in one of our products or
            explicitly marked as not yet built.
          </Prose>

          <div className="mt-16 space-y-16">
            {STAGE_ORDER.map((stage) => {
              const group = capabilities.filter((c) => c.stage === stage);
              if (group.length === 0) return null;
              const headingId = `stage-${stage.replace(/\s+/g, "-").toLowerCase()}`;

              return (
                <section key={stage} aria-labelledby={headingId}>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3
                      id={headingId}
                      className="text-xl font-semibold tracking-tight text-ink"
                    >
                      {stage}
                    </h3>
                    <p className="text-sm text-ink-muted">
                      {STAGE_INTRO[stage]}
                    </p>
                  </div>

                  <ul className="mt-6 border-t border-rule">
                    {group.map((capability) => (
                      <li
                        key={capability.name}
                        className="grid gap-x-16 gap-y-4 border-b border-rule py-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]"
                      >
                        <div>
                          <h4 className="text-base font-semibold tracking-tight text-ink text-balance">
                            {capability.name}
                          </h4>
                          <StageChip stage={capability.stage} className="mt-3" />
                        </div>

                        <div className="max-w-measure space-y-3">
                          <p className="text-base leading-[1.7] text-ink-secondary">
                            {capability.what}
                          </p>
                          <p className="text-base leading-[1.7] text-ink-secondary">
                            {capability.why}
                          </p>
                          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
                            Used in
                            <span className="ml-2 font-sans text-xs normal-case tracking-normal text-ink-secondary">
                              {capability.where}
                            </span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            T4 — Decisions and trade-offs.
            --------------------------------------------------------------- */}
        <Section
          id="decisions"
          bordered
          className="py-16 lg:py-24"
          labelledBy="decisions-heading"
        >
          <Eyebrow>Decisions and trade-offs</Eyebrow>
          <SectionHeading id="decisions-heading" className="mt-5">
            Four choices, and what each one cost
          </SectionHeading>

          <ol className="mt-14 border-t border-rule">
            {TRADE_OFFS.map((decision) => (
              <li
                key={decision.number}
                className="grid gap-x-8 gap-y-3 border-b border-rule py-8 sm:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[5rem_18rem_minmax(0,1fr)] lg:gap-16 lg:py-10"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm tabular-nums text-ink-faint"
                >
                  {decision.number}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-ink text-balance">
                  {decision.title}
                </h3>
                <Prose className="sm:col-start-2 lg:col-start-3">
                  {decision.body}
                </Prose>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------------------------------------------------------------
            T5 — What we don't run. The explicit negatives.
            --------------------------------------------------------------- */}
        <Section
          id="what-we-dont-run"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="negatives-heading"
        >
          <Eyebrow>What we don&rsquo;t run</Eyebrow>
          <SectionHeading id="negatives-heading" className="mt-5">
            The claims we are not making
          </SectionHeading>

          <div className="mt-10 space-y-6 border-l-2 border-rule-strong pl-6">
            <Prose>
              It&rsquo;s worth being explicit, because a lot of this is claimed
              loosely across our industry.
            </Prose>
            <Prose>
              We do not operate GPU infrastructure. LegalNib&rsquo;s generation
              runs on a hosted model API today. Self-hosted inference is
              something we intend to do; it is not something we do.
            </Prose>
            <Prose>
              We have not fine-tuned a model. A legal-domain-adapted model is
              planned and not started.
            </Prose>
            <Prose>
              We publish no inference-latency figure, because we have not
              measured one in a way we&rsquo;d be willing to defend.
            </Prose>
            <Prose>We do not train on customer data.</Prose>
            <Prose>
              When any of these change, this section changes. Not before.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            T6 — Where each capability is used. Capability → product.
            --------------------------------------------------------------- */}
        <Section
          id="where-used"
          bordered
          className="py-16 lg:py-24"
          labelledBy="where-used-heading"
        >
          <Eyebrow>Capability to product</Eyebrow>
          <SectionHeading id="where-used-heading" className="mt-5">
            Where each of these actually lands
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            The same view as above, compressed — because the reuse is the
            argument for these products belonging to one company.
          </Prose>

          {/* Wide content scrolls inside its own container, never the page. */}
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">
                Each capability, the stage it is at, and the products it is used
                in.
              </caption>
              <thead>
                <tr className="border-b border-rule-strong">
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.6875rem] font-normal uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Capability
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-6 font-mono text-[0.6875rem] font-normal uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Stage
                  </th>
                  <th
                    scope="col"
                    className="py-3 font-mono text-[0.6875rem] font-normal uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Used in
                  </th>
                </tr>
              </thead>
              <tbody>
                {capabilities.map((capability) => (
                  <tr key={capability.name} className="border-b border-rule">
                    <th
                      scope="row"
                      className="py-4 pr-6 align-top text-sm font-medium text-ink"
                    >
                      {capability.name}
                    </th>
                    <td className="py-4 pr-6 align-top">
                      <StageChip stage={capability.stage} />
                    </td>
                    <td className="py-4 align-top text-sm leading-relaxed text-ink-secondary">
                      {capability.where}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-10">
            <TextLink href="/products">See the products themselves</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            T7 — Close.
            --------------------------------------------------------------- */}
        <Section
          id="close"
          bordered
          className="py-16 lg:py-24"
          labelledBy="technology-close-heading"
        >
          <SectionHeading id="technology-close-heading">
            If the architecture is the part you care about
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            We&rsquo;re happy to go deeper than a web page allows — on the
            retrieval pipeline, the redaction boundary, or why a given product
            deliberately has no model in it. A real person reads it.
          </Prose>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/products">See what we&rsquo;ve built</ButtonLink>
            <OutlineLink href="/contact">Start a conversation</OutlineLink>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
