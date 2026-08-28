import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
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
import {
  capabilities,
  inDevelopmentProduct,
  productDetail,
  products,
  stageLegend,
  type ProductSummary,
} from "../site";

/**
 * /products — WEBSITE_BLUEPRINT_V1.md §11.
 *
 * Eight blocks: intro (§8.8 narrative), stage legend (§11.3), Production
 * entries at full weight, In Development visibly subordinate, Research and
 * Planned as named questions, the shared foundation (§11.5), and a close.
 *
 * Every product is rendered through the same seven-field format (§8.1) so the
 * consistency of shape is what makes four unrelated domains read as one
 * company. No user counts, no launch dates, no app-store links — the blueprint
 * records every one of those as unconfirmed.
 */

export const metadata: Metadata = {
  title: "Products",
  description:
    "Shivaar, LegalNib and Flayr are live; AgriInsights is in development. Four products, four systems where information was trapped, one method — with the stage of each stated plainly.",
  openGraph: {
    title: "What MetaMersist has built",
    description:
      "Shivaar, LegalNib and Flayr are live. AgriInsights is in development. Four systems where information was trapped, one method.",
    type: "website",
    url: "/products",
  },
};

/** Research and Planned entries, pulled from the capability matrix (§12.3). */
const researchCapabilities = capabilities.filter((c) => c.stage === "Research");
const plannedCapabilities = capabilities.filter((c) => c.stage === "Planned");

/** The seven-field body, shared by every tier so the shape never varies. */
function ProductFields({
  product,
  muted = false,
}: {
  product: ProductSummary;
  /** In Development renders quieter — the demotion is the content decision. */
  muted?: boolean;
}) {
  const detail = productDetail[product.name];
  const bodyClass = muted
    ? "text-sm leading-[1.75] text-ink-muted"
    : "text-base sm:text-[1.0625rem] leading-[1.75] text-ink-secondary";
  const labelClass = muted
    ? "font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-faint"
    : "font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted";

  const fields = [
    { label: "The problem", body: detail.problem },
    { label: "What's being changed", body: detail.change },
    { label: "Where technology fits", body: detail.technology },
  ];

  return (
    <div className="max-w-measure space-y-8">
      {fields.map((field) => (
        <div key={field.label}>
          <p className={labelClass}>{field.label}</p>
          <p className={`mt-2 ${bodyClass}`}>{field.body}</p>
        </div>
      ))}

      <div>
        <p className={labelClass}>Evidence</p>
        <ul className={`mt-2 space-y-2 ${bodyClass}`}>
          {detail.evidence.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-ink-faint">
                &mdash;
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className={labelClass}>What&rsquo;s next</p>
        <ul className="mt-3 space-y-3">
          {detail.next.map((item) => (
            <li key={item.label} className="flex flex-wrap items-center gap-3">
              <span className={bodyClass}>{item.label}</span>
              <StageChip stage={item.stage} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />

      <main id="main" className="flex-1">
        {/* ---------------------------------------------------------------
            P1 — Page intro. The §8.8 narrative: why these belong together.
            --------------------------------------------------------------- */}
        <Section
          measure="full"
          className="pt-16 pb-20 sm:pt-24 lg:pt-32 lg:pb-28"
          labelledBy="products-hero"
        >
          <Eyebrow>Products &middot; Three live, one in development</Eyebrow>
          <h1
            id="products-hero"
            className="mt-6 max-w-[20ch] text-4xl font-semibold tracking-tight text-ink text-balance sm:text-display-md lg:text-display-lg"
          >
            Four industries. The same problem underneath.
          </h1>

          <div className="mt-10 max-w-measure space-y-6">
            <Prose>
              The honest version of this is not that we planned a portfolio.
              It&rsquo;s that the same problem kept appearing.
            </Prose>
            <Prose>
              Shivaar started with a farmer who couldn&rsquo;t see the price a
              broker could. LegalNib started with a corpus that anyone may read
              and almost nobody can traverse. Flayr started with a group of
              people who all wanted the same evening and couldn&rsquo;t assemble
              it. Livestock, law and Saturday night have nothing in common —
              except that in all three, the information required for a good
              decision existed and didn&rsquo;t arrive.
            </Prose>
            <Prose>
              Once you&rsquo;ve built against that shape once, you recognise it
              faster. And the second and third time, you build it more cheaply —
              which is the second reason these belong together. The retrieval
              pipeline, the agent sequence and the redaction architecture behind
              LegalNib are the same components now being used to build
              AgriInsights. Not a similar approach: the same substrate, pointed
              at a different domain.
            </Prose>
            <Prose>
              That&rsquo;s what makes MetaMersist a company rather than a set of
              apps. The products are different because the systems are
              different. What&rsquo;s underneath them, and how they get chosen,
              isn&rsquo;t.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            P2 — Stage legend. Before any product appears.
            --------------------------------------------------------------- */}
        <Section
          id="how-to-read"
          bordered
          className="py-16 lg:py-24"
          labelledBy="legend-heading"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Eyebrow>How to read this page</Eyebrow>
              <SectionHeading id="legend-heading" className="mt-5">
                Five labels, used literally
              </SectionHeading>
            </div>

            <div className="max-w-measure">
              <dl className="border-t border-rule">
                {stageLegend.map((entry) => (
                  <div
                    key={entry.label}
                    className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[10rem_minmax(0,1fr)]"
                  >
                    <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink">
                      {entry.label}
                    </dt>
                    <dd className="text-base leading-[1.7] text-ink-secondary">
                      {entry.meaning}
                      {entry.note ? (
                        <em className="block text-ink-faint not-italic">
                          {entry.note}
                        </em>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>

              <Prose className="mt-8">
                We label things this way because the alternative — describing a
                plan in the present tense — is the most common way a technology
                company spends credibility it hasn&rsquo;t earned.
              </Prose>
            </div>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            P3 — Production. Full width, full contrast.
            --------------------------------------------------------------- */}
        <Section
          id="production"
          bordered
          className="py-16 lg:py-24"
          labelledBy="production-heading"
        >
          <Eyebrow>Production</Eyebrow>
          <SectionHeading id="production-heading" className="mt-5">
            Shipped, and in use today
          </SectionHeading>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {products.map((product) => (
              <article
                key={product.name}
                aria-labelledby={`product-${product.href}`}
                className="grid gap-8 border-t border-rule pt-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16"
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <StageChip
                    stage={product.stage}
                    detail={product.stageDetail}
                  />
                  <h3
                    id={`product-${product.href}`}
                    className="mt-5 text-2xl font-semibold tracking-tight text-ink lg:text-3xl"
                  >
                    {product.name}
                  </h3>
                  <p className="mt-3 text-base leading-[1.7] text-ink-secondary">
                    {product.descriptor}.
                  </p>
                  <p className="mt-6">
                    <TextLink href={product.href}>
                      About {product.name}
                    </TextLink>
                  </p>
                </div>

                <ProductFields product={product} />
              </article>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            P4 — In Development. Visibly subordinate, by content decision.
            --------------------------------------------------------------- */}
        <Section
          id="in-development"
          bordered
          className="py-16 lg:py-24"
          labelledBy="in-development-heading"
        >
          <Eyebrow>In development</Eyebrow>
          <SectionHeading
            id="in-development-heading"
            className="mt-5 text-2xl sm:text-3xl lg:text-3xl"
          >
            Being built. Not available.
          </SectionHeading>
          <p className="mt-5 max-w-measure text-sm leading-[1.75] text-ink-muted">
            Nothing described below works today. It sits at reduced weight for
            that reason.
          </p>

          <article
            aria-labelledby="agriinsights-heading"
            className="mt-12 grid gap-8 border-t border-rule-strong pt-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16"
          >
            <div>
              <StageChip
                stage={inDevelopmentProduct.stage}
                detail={inDevelopmentProduct.stageDetail}
              />
              <h3
                id="agriinsights-heading"
                className="mt-5 text-xl font-semibold tracking-tight text-ink-muted"
              >
                {inDevelopmentProduct.name}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-ink-muted">
                {inDevelopmentProduct.descriptor}.
              </p>
              <p className="mt-6">
                <a
                  href={inDevelopmentProduct.href}
                  className="text-sm font-medium text-ink-muted underline decoration-ink-faint underline-offset-4 transition-colors hover:text-ink"
                >
                  What we&rsquo;re building &rarr;
                </a>
              </p>
            </div>

            <ProductFields product={inDevelopmentProduct} muted />
          </article>
        </Section>

        {/* ---------------------------------------------------------------
            P5 / P6 — Research and Planned. Named questions, no product names.
            --------------------------------------------------------------- */}
        <Section
          id="research-and-planned"
          bordered
          className="py-16 lg:py-24"
          labelledBy="research-heading"
        >
          <Eyebrow>Research and planned</Eyebrow>
          <SectionHeading id="research-heading" className="mt-5">
            Questions we&rsquo;re holding open
          </SectionHeading>
          <p className="mt-5 max-w-measure text-sm leading-[1.75] text-ink-muted">
            Neither of these groups is a product, and neither may be described
            in the present tense.
          </p>

          <dl className="mt-12 border-t border-rule">
            {[...researchCapabilities, ...plannedCapabilities].map(
              (capability) => (
                <div
                  key={capability.name}
                  className="grid gap-x-16 gap-y-3 border-b border-rule py-7 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
                >
                  <dt>
                    <span className="text-base font-medium text-ink-muted">
                      {capability.name}
                    </span>
                    <StageChip
                      stage={capability.stage}
                      className="ml-3 align-middle"
                    />
                  </dt>
                  <dd className="max-w-measure text-sm leading-[1.75] text-ink-muted">
                    {capability.why}
                  </dd>
                </div>
              ),
            )}
          </dl>
        </Section>

        {/* ---------------------------------------------------------------
            P7 — The shared foundation.
            --------------------------------------------------------------- */}
        <Section
          id="foundation"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="foundation-heading"
        >
          <Eyebrow>The shared foundation</Eyebrow>
          <SectionHeading id="foundation-heading" className="mt-5">
            What runs underneath
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              Three of these products look nothing like each other. Underneath,
              more is shared than the surfaces suggest.
            </Prose>
            <Prose>
              The retrieval pipeline, the four-stage agent sequence and the
              server-side redaction layer built for LegalNib are the same
              components being used to build AgriInsights — a completely
              different domain, the same substrate. The privacy posture is
              shared by construction rather than by policy: minimise what&rsquo;s
              collected, strip what&rsquo;s sensitive before it travels, keep
              the user in control of their own exposure. And the delivery
              assumptions are the same everywhere: an inexpensive phone, a weak
              connection, and a user who owes us no patience.
            </Prose>
            <Prose>
              That&rsquo;s the part that compounds. Each product is cheaper than
              the one before it.
            </Prose>
          </div>

          <p className="mt-8">
            <TextLink href="/technology">How we build</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            P8 — Close.
            --------------------------------------------------------------- */}
        <Section
          id="close"
          bordered
          className="py-16 lg:py-24"
          labelledBy="products-close-heading"
        >
          <SectionHeading id="products-close-heading">
            Working on a problem that fits this pattern?
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            If something in your own system is trapped the way these were, write
            to us. A real person reads it.
          </Prose>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <OutlineLink href="/technology">How we build</OutlineLink>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
