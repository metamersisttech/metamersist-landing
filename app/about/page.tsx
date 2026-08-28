import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { MethodLoop, type MethodStep } from "../components/MethodLoop";
import {
  ButtonLink,
  Eyebrow,
  OutlineLink,
  PortraitFrame,
  Prose,
  Section,
  SectionHeading,
  StageChip,
  TextLink,
} from "../components/ui";
import {
  AWAITING_CONFIRMATION,
  AWAITING_DESCRIPTION,
  inDevelopmentProduct,
  isPlaceholder,
  people,
  principles,
  products,
  sharedCapabilities,
} from "../site";

/**
 * /about — WEBSITE_BLUEPRINT_V1.md §10.
 *
 * Rule §10.1: the homepage states, /about explains. Nothing here repeats the
 * homepage verbatim; each block gives the reasoning the homepage compresses.
 *
 * The method loop is the same component the homepage uses, with each step
 * carrying a worked example instead of the general statement (§10.2 A5).
 *
 * Founder material is held to the §9.1 volume limit and the §9.1 rules: no
 * employer, no title held elsewhere, no "ex-", no award, degree, certification
 * or years figure. Names for the founder and co-founder are unconfirmed and are
 * rendered as an explicit placeholder rather than guessed.
 */

export const metadata: Metadata = {
  title: "About",
  description:
    "MetaMersist identifies systems where the information, expertise or access people need is trapped — and builds technology that unlocks it. Our method, our principles, and the experience behind the engineering.",
  openGraph: {
    title: "About MetaMersist",
    description:
      "A problem-led technology venture. Our method, our principles, and the experience behind the engineering.",
    type: "website",
    url: "/about",
  },
};

/**
 * The same seven steps as the homepage, but each stated through the product it
 * was actually run on — the /about version is the worked example (§10.2 A5).
 */
const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "Find the friction",
    body: "Worked example: a farmer who rings three people before quoting a price is not being thorough, he is compensating for a market he cannot see. That phone call is the workaround, and the workaround is the marker. We look for those before we look for ideas, because people build them silently and never file them as complaints.",
  },
  {
    number: "02",
    title: "Understand the real problem",
    body: "Worked example: the problem in legal drafting is not writing. Advocates write well. The expensive part is knowing which of thousands of judgements decide this matter — traversal, not composition. Getting that distinction wrong would have produced a writing assistant, which is a product nobody needed.",
  },
  {
    number: "03",
    title: "Decide whether technology belongs here at all",
    body: "Worked example: Shivaar has no model in it. The farmer needed a market and a visible price, and a marketplace delivers both. A model would have added cost, failure modes and an explanation the user never asked for. This step is the one that most often removes work rather than adding it.",
  },
  {
    number: "04",
    title: "Design for the hardest case first",
    body: "Worked example: an inexpensive Android phone, an unreliable connection, and an interface in a language that is not English. Treating that as the default rather than the edge case constrains every decision upstream of it — and the constraint improves the product for everyone else too.",
  },
  {
    number: "05",
    title: "Build the constraints in while they are cheap",
    body: "Worked example: Flayr verifies attendance with a QR scan at the venue instead of reading a location. That decision cost a harder implementation and nothing else, because it was made before launch. The same decision taken a year later is a migration, and usually becomes a policy document instead.",
  },
  {
    number: "06",
    title: "Ship it into a real market and watch",
    body: "Worked example: three products are live — in Maharashtra, in Indian courts, and in Pune and Mumbai. What a market does with a product is the only reliable information about whether the second step was right. Everything before this is a hypothesis.",
  },
  {
    number: "07",
    title: "Take what transferred, and start again",
    body: "Worked example: the retrieval pipeline, the agent sequence and the redaction layer built for LegalNib are the components AgriInsights is being built from. That is why the seventh step returns to the first: each pass through the loop makes the next one cheaper.",
  },
];

export default function AboutPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />

      <main id="main" className="flex-1">
        {/* ---------------------------------------------------------------
            A1 — What MetaMersist is. The one place the thesis is stated.
            --------------------------------------------------------------- */}
        <Section
          measure="full"
          className="pt-16 pb-20 sm:pt-24 lg:pt-32 lg:pb-28"
          labelledBy="about-hero"
        >
          <Eyebrow>About &middot; A problem-led technology venture</Eyebrow>
          <h1
            id="about-hero"
            className="mt-6 max-w-[20ch] text-4xl font-semibold tracking-tight text-ink text-balance sm:text-display-md lg:text-display-lg"
          >
            What we are
          </h1>

          <div className="mt-10 max-w-measure space-y-6">
            <Prose>
              MetaMersist is a problem-led technology venture. We identify
              systems where decision-critical information, expertise or access is
              trapped — behind friction, behind an intermediary, or behind
              complexity — and we build technology that unlocks it.
            </Prose>
            <Prose>
              That sentence is the whole company. Everything else is an
              application of it.
            </Prose>
            <Prose>
              We are small, founder-backed, based in India, and we build our own
              products rather than build to order for others. Three are live. One
              is in development. The industries they sit in are unrelated, which
              is a feature of the approach rather than a lack of focus: the thing
              we specialise in isn&rsquo;t an industry, it&rsquo;s a shape of
              problem.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            A2 — Why it exists.
            --------------------------------------------------------------- */}
        <Section
          id="why"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="why-heading"
        >
          <Eyebrow>Why this company exists</Eyebrow>
          <SectionHeading id="why-heading" className="mt-5">
            The pattern wasn&rsquo;t discovered. It was noticed repeatedly.
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              Spend enough time inside large systems and you watch good decisions
              fail for a reason that has nothing to do with the decision. The
              person who had to choose didn&rsquo;t have what they needed.
              Somebody had it. It was two systems away, or in a format they
              couldn&rsquo;t use, or held by someone whose interest was in not
              sharing it. The analysis wasn&rsquo;t wrong; the inputs never
              arrived.
            </Prose>
            <Prose>
              That is not an enterprise phenomenon. It is the same thing
              happening to a farmer taking a broker&rsquo;s word for the price,
              an advocate spending an evening searching for the judgement that
              decides a matter, and four friends who all wanted the same Saturday
              and never assembled it.
            </Prose>
            <Prose>
              The technology needed to close most of these gaps is not exotic and
              is not new. It is mostly pointed at the markets that are easiest to
              serve. MetaMersist exists to point it at the others.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            A3 — The founders. Capability only; no employer, title or years.
            The homepage links here as /about#founders.
            --------------------------------------------------------------- */}
        <Section
          id="founders"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="founders-heading"
        >
          <Eyebrow>The founders</Eyebrow>
          <SectionHeading id="founders-heading" className="mt-5">
            Why we build this way
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              Before MetaMersist, both of us built software inside large
              enterprise environments. Not startups — the other kind: systems
              with a long life, many dependencies, real consequences when they
              are wrong, and a great many people who need to agree before
              anything changes.
            </Prose>
            <Prose>
              That work spanned enterprise architecture, product strategy,
              applied AI and machine learning, financial technology, data
              platforms, and building for regulated and high-trust environments.
              What it teaches is less about technology than about systems. Three
              things in particular.
            </Prose>
            <Prose className="run-in-lead">
              <strong>Most problems are not technology problems.</strong> They
              are problems of who knows what, and when. In a large organisation
              you watch decisions go wrong not because the analysis was poor but
              because the information needed to make it sat two systems away from
              the person making it. That is the same failure MetaMersist now
              builds against, at a different scale.
            </Prose>
            <Prose className="run-in-lead">
              <strong>
                Correctness is not optional in some environments, and pretending
                otherwise is expensive.
              </strong>{" "}
              Where being wrong has consequences, a confident wrong answer is
              worse than no answer, because it gets acted on. That is precisely
              the situation an advocate is in when a drafting tool cites a
              precedent — which is why LegalNib retrieves before it generates and
              cites what it used. That is not a feature borrowed from a
              competitor. It is a habit formed somewhere the alternative
              wasn&rsquo;t survivable.
            </Prose>
            <Prose className="run-in-lead">
              <strong>
                Constraints designed in are cheap; constraints added later are
                not.
              </strong>{" "}
              Privacy, auditability and data minimisation are architectural
              decisions with a short window. Taken before launch they cost almost
              nothing. Taken after, they become a policy document explaining why
              the system does something it shouldn&rsquo;t. Everything MetaMersist
              has shipped reflects that timing — redaction before the model call,
              QR check-in instead of location, contact details private by default.
            </Prose>
            <Prose>
              MetaMersist is what happens when you stop solving these problems
              inside someone else&rsquo;s systems and start building your own.
              The products are different from one another. The engineering
              discipline behind them is the same one, applied deliberately, by
              both of us.
            </Prose>
          </div>

          <blockquote className="mt-12 border-l-2 border-accent/40 pl-6">
            <p className="text-xl leading-[1.5] text-ink text-pretty lg:text-2xl">
              &ldquo;Most hard problems aren&rsquo;t hard because the technology
              is missing. They&rsquo;re hard because nobody has done the work of
              understanding the system well enough to know where technology
              actually belongs.&rdquo;
            </p>
          </blockquote>
        </Section>

        {/* ---------------------------------------------------------------
            Team — a flat, equal-weight roster (§9.8). Four portraits at an
            identical fixed 4:5 ratio and identical size; nobody's is bigger.
            Real photographs do not exist yet, so PortraitFrame reserves the
            exact final ratio and no re-layout is needed when they arrive.
            --------------------------------------------------------------- */}
        <Section
          id="team"
          bordered
          className="py-16 lg:py-24"
          labelledBy="team-heading"
        >
          <Eyebrow>Who&rsquo;s behind this</Eyebrow>
          <SectionHeading id="team-heading" className="mt-5">
            Four people
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            A founder and a co-founder, a youth innovation lead, and a legal
            advisor. Listed at equal weight, because that is what they are.
          </Prose>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:gap-x-10">
            {people.map((person) => {
              const nameConfirmed = !isPlaceholder(person.name);
              return (
                <li key={person.role} className="max-w-[26rem]">
                  <PortraitFrame />
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    {nameConfirmed ? (
                      person.name
                    ) : (
                      <span className="italic text-ink-faint">
                        {AWAITING_CONFIRMATION}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
                    {person.role}
                  </p>
                  <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
                    {person.capability ?? (
                      <span className="italic text-ink-faint">
                        {AWAITING_DESCRIPTION}
                      </span>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>

          {/* Capabilities, not employers. No years figure anywhere. */}
          <ul className="mt-16 flex flex-wrap gap-x-3 gap-y-2 border-t border-rule pt-8">
            {sharedCapabilities.map((capability) => (
              <li
                key={capability}
                className="rounded-full border border-rule px-3 py-1 text-xs text-ink-muted"
              >
                {capability}
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------------------------------------------------------------
            A4 — How we think.
            --------------------------------------------------------------- */}
        <Section
          id="beliefs"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="beliefs-heading"
        >
          <Eyebrow>How we think</Eyebrow>
          <SectionHeading id="beliefs-heading" className="mt-5">
            What we believe about building
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose className="run-in-lead">
              <strong>Start with the system, not the software.</strong> The
              interesting question is never &ldquo;what could we build
              here&rdquo; — it&rsquo;s what specifically is going wrong, for
              whom, and what do they not know. Software is the last step, not the
              first.
            </Prose>
            <Prose className="run-in-lead">
              <strong>Technology should have to justify itself.</strong> Every
              technical component adds cost, failure modes and surface area, and
              the user pays for all three. If a marketplace solves the problem,
              ship a marketplace. Shivaar has no model in it, and it works.
            </Prose>
            <Prose className="run-in-lead">
              <strong>A confident wrong answer is worse than no answer.</strong>{" "}
              Where being wrong has consequences, the output has to be checkable.
              That is why LegalNib retrieves before it generates and cites what it
              used.
            </Prose>
            <Prose className="run-in-lead">
              <strong>The safest data is the data you never collected.</strong>{" "}
              Data minimisation is a design decision with an expiry date — taken
              before launch, it&rsquo;s free. Flayr uses a QR scan instead of
              location because that decision was made while it was still cheap.
            </Prose>
            <Prose className="run-in-lead">
              <strong>Build for the hardest case first.</strong> An inexpensive
              phone, a weak connection, a language that isn&rsquo;t English, a
              user with no patience for a bad interface. Designing for that as
              the default improves everything upstream of it.
            </Prose>
            <Prose className="run-in-lead">
              <strong>Say what stage things are at.</strong> Every capability is
              Production, In Development, Research or Planned, and we label it.
              Describing a plan in the present tense borrows credibility we then
              have to repay.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            A5 — The method, with a worked example per step.
            --------------------------------------------------------------- */}
        <Section
          id="method"
          bordered
          className="py-16 lg:py-24"
          labelledBy="about-method-heading"
        >
          <Eyebrow>The method</Eyebrow>
          <SectionHeading id="about-method-heading" className="mt-5">
            How a problem becomes a product
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            The same seven steps the homepage names, each shown through the
            product it was actually run on.
          </Prose>

          <MethodLoop steps={METHOD_STEPS} className="mt-14" />
        </Section>

        {/* ---------------------------------------------------------------
            A6 / A7 — What we've built, and how. Deliberately thin: both have
            their own page and this one should not compete with them.
            --------------------------------------------------------------- */}
        <Section
          id="built"
          bordered
          className="py-16 lg:py-24"
          labelledBy="built-heading"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Eyebrow>What exists today</Eyebrow>
              <SectionHeading id="built-heading" className="mt-5">
                Three live, one in development
              </SectionHeading>
            </div>

            <div className="max-w-measure">
              <ul className="border-t border-rule">
                {[...products, inDevelopmentProduct].map((product) => (
                  <li
                    key={product.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule py-5"
                  >
                    <span className="text-base font-medium text-ink">
                      {product.name}
                      <span className="ml-3 text-sm font-normal text-ink-muted">
                        {product.descriptor}
                      </span>
                    </span>
                    <StageChip
                      stage={product.stage}
                      detail={product.stageDetail}
                    />
                  </li>
                ))}
              </ul>

              <Prose className="mt-8">
                The detail — what each one does, what it&rsquo;s built from and
                exactly what stage it&rsquo;s at — is on the products page. The
                architecture underneath all of them, including what we
                don&rsquo;t run, is on the technology page.
              </Prose>

              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href="/products">All products</TextLink>
                <TextLink href="/technology">How we build</TextLink>
              </div>
            </div>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            A8 — Principles. The most quotable block on the site; kept short.
            --------------------------------------------------------------- */}
        <Section
          id="principles"
          bordered
          className="py-16 lg:py-24"
          labelledBy="principles-heading"
        >
          <Eyebrow>Principles</Eyebrow>
          <SectionHeading id="principles-heading" className="mt-5">
            The rules we hold ourselves to
          </SectionHeading>

          <ol className="mt-14 grid gap-px border-t border-rule sm:grid-cols-2">
            {principles.map((principle, index) => (
              <li
                key={principle}
                className="flex gap-6 border-b border-rule py-7 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm tabular-nums text-ink-faint"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-lg leading-[1.5] text-ink text-balance">
                  {principle}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------------------------------------------------------------
            A9 — Where this goes.
            --------------------------------------------------------------- */}
        <Section
          id="where-this-goes"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="about-future-heading"
        >
          <Eyebrow>Where this goes</Eyebrow>
          <SectionHeading id="about-future-heading" className="mt-5">
            The point isn&rsquo;t the products
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              If MetaMersist works, the interesting output isn&rsquo;t Shivaar,
              LegalNib or Flayr. It&rsquo;s the ability to keep finding systems
              like the ones they fixed, and to keep building against them faster
              and better than the last time.
            </Prose>
            <Prose>
              We&rsquo;re early. Three products are live, one is being built, and
              there is a great deal we haven&rsquo;t proven yet. We would rather
              say that plainly than publish a roadmap we&rsquo;d have to defend
              later.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            A10 — Get in touch.
            --------------------------------------------------------------- */}
        <Section
          id="close"
          bordered
          className="py-16 lg:py-24"
          labelledBy="about-close-heading"
        >
          <SectionHeading id="about-close-heading">
            Get in touch
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            If you&rsquo;re working on a problem you think fits this pattern, or
            you want the detail behind any of it, write to us. A real person
            reads it.
          </Prose>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <OutlineLink href="/products">See what we&rsquo;ve built</OutlineLink>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
