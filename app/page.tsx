import Link from "next/link";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { MethodLoop, type MethodStep } from "./components/MethodLoop";
import { GroundedRetrievalDiagram } from "./components/GroundedRetrievalDiagram";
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
} from "./components/ui";
import {
  AWAITING_CONFIRMATION,
  AWAITING_DESCRIPTION,
  contact,
  inDevelopmentProduct,
  isPlaceholder,
  people,
  products,
  sharedCapabilities,
} from "./site";

/**
 * MetaMersist homepage.
 *
 * All copy is transcribed verbatim from WEBSITE_BLUEPRINT_V1.md §6, which is
 * the approved source of truth. Ten sections, in the order §4.1 fixes.
 *
 * Explicitly and permanently absent (§7.3, §18.6): the rotating hero word
 * carousel, the fabricated dashboard mockup, the four-metric hero row
 * (6+ / 2.4K+ / <500ms / 100%), any "GPU inference active" indicator, the
 * "Expert Team — 15+ years" card, the emoji-in-heading FeatureIntro, and any
 * claim that enterprises are running on MetaMersist infrastructure.
 */

const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "Find the friction",
    body: "We start where people have already built a workaround. A farmer who calls three people before quoting a price, an advocate who keeps a personal folder of judgements, a group that maintains a second chat just to organise the first — every workaround is a marker for a system that isn’t doing its job. Workarounds are more reliable signals than complaints, because people build them silently.",
  },
  {
    number: "02",
    title: "Understand the real problem",
    body: "The stated problem is rarely the actual one. “Farmers need better prices” is a wish. “Farmers can’t see what comparable livestock sold for, so they accept the first credible number they hear” is a problem — and it points at something buildable. We do not move until the problem is stated in a form that names the missing information.",
  },
  {
    number: "03",
    title: "Find the information gap",
    body: "Then the specific question: what does this person need to know that they don’t, and who does know it? The answer determines everything downstream. If the information exists but is held by an intermediary, that is a marketplace problem. If it exists but is expensive to traverse, that is a retrieval problem. If it exists across the group but was never assembled, that is a coordination problem. Three of our products; three different answers to the same question.",
  },
  {
    number: "04",
    title: "Apply technology only where it changes the outcome",
    body: "This is the step most likely to be skipped, and the one we care most about. Shivaar removes an intermediary — that required a marketplace and location-aware discovery, not a model, so we didn’t build one. LegalNib has to traverse a corpus too large to read and be answerable for what it returns — that genuinely requires retrieval and multi-step agents, so that is what it runs. Technology used where it isn’t needed is a cost the user pays for the builder’s benefit.",
  },
  {
    number: "05",
    title: "Build it properly the first time",
    body: "The constraints get designed in, not bolted on. Personal identifiers are stripped server-side before anything reaches a model. Attendance is verified with a QR scan because the alternative was tracking people’s location. Contact details stay private until a seller decides otherwise. These were architectural decisions taken before launch, because retrofitting them later is how they end up as a policy page instead of a property of the system.",
  },
  {
    number: "06",
    title: "Learn from real use",
    body: "A product isn’t finished when it ships; it is finally legible. Shivaar is live across Maharashtra, Flayr in Pune and Mumbai. What real users do with a product — and what they refuse to do with it — is information no amount of planning produces.",
  },
  {
    number: "07",
    title: "Improve continuously, and stay honest about the stage",
    body: "Every capability we have is at some stage: shipped, in development, or still a research question. We label them that way here and everywhere else. Describing a roadmap item in the present tense buys a few seconds of impressiveness and costs all of the credibility it borrowed.",
  },
];

const BUILD_DECISIONS = [
  {
    number: "01",
    title: "Retrieve first, then generate — and cite it",
    stage: "Production" as const,
    body: "A model asked a legal question will produce a confident answer whether or not it has grounds for one. That is unusable where being wrong has consequences. LegalNib retrieves the relevant statutes and judgements from the Indian legal corpus first, drafts from what it retrieved, and cites the sources — so the advocate can check the reasoning rather than trust it. The citation isn’t a feature we added. It’s the reason the output is worth anything.",
  },
  {
    number: "02",
    title: "Run reasoning as steps you can see",
    stage: "Production" as const,
    body: "A real question isn’t one call to a model. LegalNib runs an explicit sequence — rewrite the query, retrieve against it, synthesise an answer, attribute the sources — as separate stages using LangGraph agents. Explicit stages can be inspected, measured and fixed. A single opaque call can only be replaced.",
  },
  {
    number: "03",
    title: "Strip the sensitive data before the model sees it",
    stage: "Production" as const,
    body: "Phone numbers, email addresses and identity numbers in case facts are replaced with placeholder tokens on our server, before any model call. Dictated audio is deleted after transcription. Scanned court QR codes pull the case data without storing the image. None of this is visible to the user, which is rather the point — it is a property of the system, not a promise in a policy.",
  },
  {
    number: "04",
    title: "Build for the worst conditions, not the best",
    stage: "Production" as const,
    body: "These products are used on inexpensive Android phones, on weak connections, by people with no patience for a bad interface — and in the case of Shivaar, in a language that is not English. Designing for that as the default rather than the edge case is a constraint that improves everything upstream of it.",
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />

      <main id="main" className="flex-1">
        {/* ---------------------------------------------------------------
            01 — Hero. Typography only. No mockup, no metrics, no carousel.
            --------------------------------------------------------------- */}
        <Section
          measure="full"
          className="pt-20 pb-24 sm:pt-28 lg:pt-36 lg:pb-36"
          labelledBy="hero-heading"
        >
          <Eyebrow>Technology venture &middot; Three products live &middot; India</Eyebrow>
          <h1
            id="hero-heading"
            className="mt-6 max-w-[18ch] text-4xl font-semibold tracking-tight text-ink text-balance sm:text-display-md lg:text-display-lg xl:text-display-xl"
          >
            The information you need already exists. It just doesn’t reach you.
          </h1>
          <p className="mt-8 max-w-measure text-lg leading-[1.65] text-ink-secondary text-pretty lg:text-xl">
            MetaMersist is a technology venture. We look for systems where the
            price, the precedent or the plan someone needs is known to somebody
            — but never arrives where the decision gets made — and we build what
            closes the gap.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/products">See what we’ve built</ButtonLink>
            <OutlineLink href="#method">How we work</OutlineLink>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            02 — What MetaMersist Is
            --------------------------------------------------------------- */}
        <Section
          id="what-we-are"
          bordered
          className="py-20 lg:py-28"
          labelledBy="what-we-are-heading"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Eyebrow>02 &middot; What MetaMersist is</Eyebrow>
              <SectionHeading id="what-we-are-heading" className="mt-5">
                A price the farmer can see. A precedent the advocate can cite. A
                plan that actually happens.
              </SectionHeading>
            </div>

            <div className="max-w-measure space-y-6">
              <Prose>
                Those are three of the things we’ve built. They look unrelated.
                They aren’t.
              </Prose>
              <Prose>
                In each case, the information needed to make a good decision
                already existed — the market price, the case law, the fact that
                four friends were all free on Saturday. In each case it was
                stuck: behind a broker who had it and wasn’t going to share it,
                behind a corpus so large that reaching it was itself the
                expense, behind a group chat where an idea has to survive nine
                other messages to become a plan.
              </Prose>
              <Prose>
                MetaMersist is a technology venture that finds systems like
                these and builds the thing that unlocks them. Sometimes that
                means a marketplace. Sometimes a retrieval system with
                citations. Sometimes it means removing a step rather than adding
                a feature.
              </Prose>
              <Prose>
                We are a small, founder-backed company based in India. We build
                our own products, ship them into real markets, and change them
                based on what happens there. Shivaar, LegalNib and Flayr are
                what that has produced so far. They are not the limit of what it
                produces.
              </Prose>
              <p className="pt-2">
                <TextLink href="#problem">The problems we look for</TextLink>
              </p>
            </div>
          </div>

          {/* Three quiet columns. Hairline rules, no cards, no icons, no
              per-product accent colours — distinguished by content. */}
          <ul className="mt-16 grid gap-px border-t border-rule sm:grid-cols-3">
            {products.map((product) => (
              <li
                key={product.name}
                className="border-b border-rule py-7 sm:border-b-0 sm:border-r sm:pr-6 sm:last:border-r-0"
              >
                <h3 className="text-base font-semibold tracking-tight text-ink">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {product.descriptor}
                </p>
                <StageChip stage={product.stage} className="mt-4" />
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------------------------------------------------------------
            03 — The Problem We Keep Finding. Long-form reading column.
            --------------------------------------------------------------- */}
        <Section
          id="problem"
          bordered
          measure="reading"
          className="py-20 lg:py-28"
          labelledBy="problem-heading"
        >
          <Eyebrow>03 &middot; The problem we keep finding</Eyebrow>
          <SectionHeading id="problem-heading" className="mt-5">
            The same failure, in very different places
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              Once you start looking for it, the pattern is hard to stop seeing.
            </Prose>
            <Prose className="run-in-lead">
              <strong>Someone is standing between you and what you need.</strong>{" "}
              A broker knows what livestock sold for last week in the next
              district. The farmer selling this week does not. The gap between
              those two facts is the broker’s margin, and it comes out of the
              farmer’s income. The intermediary isn’t providing information —
              they’re providing <em>access</em> to information, and charging for
              the difference.
            </Prose>
            <Prose className="run-in-lead">
              <strong>What you need is public, but unreachable.</strong> India’s
              statutes and judgements are open records. Anyone may read them.
              But reading them usefully means knowing which of them matter, and
              that knowledge is what an advocate spends years acquiring and a
              client spends money renting. The corpus isn’t locked. The
              traversal is expensive, and the expense is the barrier.
            </Prose>
            <Prose className="run-in-lead">
              <strong>The work is scattered across too many places.</strong> A
              decision that needs three sources — the field, the season, the
              market — requires you to visit three places, in three formats, and
              hold the answer in your head. Most people, reasonably, don’t.
              Fragmentation doesn’t block a decision outright. It just makes the
              good decision more expensive than the adequate one, so the
              adequate one wins.
            </Prose>
            <Prose className="run-in-lead">
              <strong>The process is older than the tools.</strong> Systems keep
              the shape they had when they were designed — paper-era steps,
              phone-era intermediaries, desktop-era assumptions — long after the
              constraint that produced that shape is gone. Nobody chose the
              friction. It simply outlived its reason.
            </Prose>
            <Prose className="run-in-lead">
              <strong>And so a plan dies quietly.</strong> Not because anyone
              changed their mind, but because coordinating it — who is in,
              where, who books, who pays — took more effort than the evening was
              worth at that moment.
            </Prose>
            <Prose>
              None of this is exotic. It is ordinary, and it is expensive, and
              it is largely fixable. That is the whole reason MetaMersist
              exists.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            04 — The MetaMersist Method
            --------------------------------------------------------------- */}
        <Section
          id="method"
          bordered
          className="py-20 lg:py-28"
          labelledBy="method-heading"
        >
          <Eyebrow>04 &middot; The MetaMersist method</Eyebrow>
          <SectionHeading id="method-heading" className="mt-5 max-w-[22ch]">
            How we get from a broken system to a working product
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            Seven steps. We’ve run them three times. The domains had nothing in
            common; the sequence didn’t change.
          </Prose>

          <MethodLoop steps={METHOD_STEPS} className="mt-14" />

          <Prose className="mt-12 max-w-measure">
            That’s the method. Three different industries, one sequence — which
            is why these products belong to one company rather than three.
          </Prose>
          <p className="mt-6">
            <TextLink href="#products">See what the method produced</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            05 — What We've Built. Tiered honestly by stage.
            --------------------------------------------------------------- */}
        <Section
          id="products"
          bordered
          className="py-20 lg:py-28"
          labelledBy="products-heading"
        >
          <Eyebrow>05 &middot; What we’ve built</Eyebrow>
          <SectionHeading id="products-heading" className="mt-5">
            Three products live. One in development.
          </SectionHeading>
          <Prose className="mt-6 max-w-measure">
            Four applications of the same method, in four systems that have
            nothing else in common. Each one is labelled with where it actually
            is.
          </Prose>

          {/* Tier 1 — Production. Full-width bands, hairline rules. */}
          <ul className="mt-14 border-t border-rule">
            {products.map((product) => (
              <li
                key={product.name}
                className="grid gap-4 border-b border-rule py-9 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16 lg:py-12"
              >
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {product.name}
                    <span className="block text-base font-normal text-ink-muted">
                      {product.tagline}
                    </span>
                  </h3>
                  <StageChip
                    stage={product.stage}
                    detail={product.stageDetail}
                    className="mt-4"
                  />
                </div>
                <div className="max-w-measure">
                  <Prose>{product.body}</Prose>
                  <p className="mt-5">
                    <TextLink href={product.href}>{product.name}</TextLink>
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Tier 2 — In Development. Visually subordinate on purpose: the
              demotion is the honesty. Smaller type, reduced contrast, below a
              visible divider. */}
          <div className="mt-14 border-t border-rule-strong pt-10">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
              <div>
                <h3 className="text-base font-semibold tracking-tight text-ink-muted">
                  {inDevelopmentProduct.name}
                  <span className="block text-sm font-normal text-ink-faint">
                    {inDevelopmentProduct.tagline}
                  </span>
                </h3>
                <StageChip
                  stage={inDevelopmentProduct.stage}
                  detail={inDevelopmentProduct.stageDetail}
                  className="mt-4"
                />
              </div>
              <div className="max-w-measure">
                <p className="text-sm leading-[1.75] text-ink-muted">
                  {inDevelopmentProduct.body}
                </p>
                <p className="mt-5">
                  <Link
                    href={inDevelopmentProduct.href}
                    className="text-sm font-medium text-ink-muted underline decoration-ink-faint underline-offset-4 transition-colors hover:text-ink"
                  >
                    {inDevelopmentProduct.name} &rarr;
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <Prose className="mt-14 max-w-measure">
            Different industries, same shape: find what’s trapped, work out
            what’s trapping it, build the thing that lets it through.
          </Prose>
          <p className="mt-6">
            <TextLink href="/products">All products, in detail</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            06 — How We Build
            --------------------------------------------------------------- */}
        <Section
          id="how-we-build"
          bordered
          className="py-20 lg:py-28"
          labelledBy="how-we-build-heading"
        >
          <Eyebrow>06 &middot; How we build</Eyebrow>
          <SectionHeading id="how-we-build-heading" className="mt-5">
            Four decisions we made early, and why
          </SectionHeading>

          <ol className="mt-14 border-t border-rule">
            {BUILD_DECISIONS.map((decision) => (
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
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink text-balance">
                    {decision.title}
                  </h3>
                  <StageChip stage={decision.stage} className="mt-3" />
                </div>
                <Prose className="sm:col-start-2 lg:col-start-3">
                  {decision.body}
                </Prose>
              </li>
            ))}
          </ol>

          <GroundedRetrievalDiagram className="mt-16" />

          {/* The section that makes the rest believable: our own gaps. */}
          <div className="mt-16 max-w-measure border-l-2 border-rule-strong pl-6">
            <h3 className="text-base font-semibold tracking-tight text-ink">
              What we don’t have yet
            </h3>
            <p className="mt-3 text-base leading-[1.75] text-ink-secondary">
              Computer-vision health screening and price forecasting for Shivaar
              are <strong className="font-medium text-ink">In Development</strong>.
              Multi-source agronomic advisory is{" "}
              <strong className="font-medium text-ink">In Development</strong>.
              Self-hosted inference and a domain-adapted legal model are{" "}
              <strong className="font-medium text-ink">Planned</strong> — today
              LegalNib runs on a hosted model API. We run no GPU infrastructure
              of our own. We’ll update this section when that changes, not
              before.
            </p>
          </div>

          <p className="mt-10">
            <TextLink href="/technology">The full technology picture</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            07 — How We Think About Building. Typography only.
            No shields, no padlocks, no badge graphics.
            --------------------------------------------------------------- */}
        <Section
          id="responsible"
          bordered
          measure="reading"
          className="py-20 lg:py-28"
          labelledBy="responsible-heading"
        >
          <Eyebrow>07 &middot; How we think about building</Eyebrow>
          <SectionHeading id="responsible-heading" className="mt-5">
            We think carefully about how this should be built
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              Most of the decisions that determine whether a product treats
              people well are made long before anyone writes a privacy policy.
              They’re made when someone chooses what to collect, what to store,
              and what to send where.
            </Prose>
            <Prose className="run-in-lead">
              <strong>
                The safest data is the data that was never collected.
              </strong>{" "}
              Flayr verifies that you turned up by scanning a QR code at the
              venue. It could have used your location — that’s the obvious
              implementation, and it would have been easier. It doesn’t, and
              there is no GPS tracking anywhere in the app. A capability you
              don’t build cannot leak, cannot be subpoenaed, and cannot be
              quietly repurposed later.
            </Prose>
            <Prose className="run-in-lead">
              <strong>
                Sensitive details shouldn’t travel further than they need to.
              </strong>{" "}
              In LegalNib, personal identifiers in case facts are replaced with
              placeholder tokens on our server before anything is sent to a
              model. Dictated audio is deleted once it’s transcribed. Court
              documents scanned by QR aren’t stored as images.
            </Prose>
            <Prose className="run-in-lead">
              <strong>People should control their own exposure.</strong> On
              Shivaar, a seller’s contact details are not visible to other users
              until the seller decides to share them. Being discoverable and
              being reachable are different things, and the user gets to choose
              when one becomes the other.
            </Prose>
            <Prose className="run-in-lead">
              <strong>An answer should be checkable.</strong> Everything
              LegalNib drafts is grounded in retrieved sources and cites them.
              That constrains what the system can say — it can’t confidently
              invent a precedent that isn’t in the corpus — and that constraint
              is the feature.
            </Prose>
            <Prose>
              We don’t claim these decisions are difficult. We claim they were
              made deliberately, before launch, when they were still cheap to
              make.
            </Prose>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            08 — The Person Behind It
            --------------------------------------------------------------- */}
        <Section
          id="people"
          bordered
          className="py-20 lg:py-28"
          labelledBy="people-heading"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Eyebrow>08 &middot; The people behind it</Eyebrow>
              <SectionHeading id="people-heading" className="mt-5">
                The experience behind the engineering
              </SectionHeading>
            </div>
            <div className="max-w-measure space-y-6">
              <Prose>
                MetaMersist is built by two people: a founder and a co-founder.
                Between them, the experience spans years building and
                architecting software inside large enterprise environments —
                enterprise architecture, product strategy, applied AI and
                machine learning, financial technology, and data platforms.
                Environments where a wrong answer isn’t a bug, it’s a liability.
              </Prose>
              <Prose>
                It shows in how these products are built. Retrieve before you
                generate. Design the privacy in rather than write it down
                afterwards. Use technology where it changes the outcome and
                leave it out where it doesn’t.
              </Prose>
              <Prose>
                MetaMersist is the move from solving these problems inside
                someone else’s systems to building their own.
              </Prose>
            </div>
          </div>

          {/* Four people, four portraits, all at an identical fixed 4:5 ratio
              and identical size — no hierarchy implied by portrait size.
              Real photographs do not exist yet; PortraitFrame reserves the
              exact final ratio so no re-layout is needed when they arrive. */}
          <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((person) => {
              const nameConfirmed = !isPlaceholder(person.name);
              return (
                <li key={person.role}>
                  <PortraitFrame />
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                    {nameConfirmed ? (
                      person.name
                    ) : (
                      <span className="text-ink-faint italic">
                        {AWAITING_CONFIRMATION}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
                    {person.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {person.capability ?? (
                      <span className="text-ink-faint italic">
                        {AWAITING_DESCRIPTION}
                      </span>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>

          {/* Shared capability list. Environments and disciplines, never
              employers; no years-of-experience figure. */}
          <ul className="mt-14 flex flex-wrap gap-x-3 gap-y-2 border-t border-rule pt-8">
            {sharedCapabilities.map((capability) => (
              <li
                key={capability}
                className="rounded-full border border-rule px-3 py-1 text-xs text-ink-muted"
              >
                {capability}
              </li>
            ))}
          </ul>

          <p className="mt-10">
            <TextLink href="/about#founders">Read more</TextLink>
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            09 — Where This Goes. Statement section: expansive type.
            --------------------------------------------------------------- */}
        <Section
          id="where-this-goes"
          bordered
          measure="full"
          className="py-20 lg:py-32"
          labelledBy="future-heading"
        >
          <Eyebrow>09 &middot; Where this goes</Eyebrow>
          <SectionHeading
            id="future-heading"
            className="mt-5 max-w-[16ch] lg:text-display-md"
          >
            The point isn’t the products
          </SectionHeading>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-14">
            <p className="text-lg leading-[1.6] text-ink-secondary text-pretty lg:text-xl">
              If MetaMersist works, the interesting output isn’t Shivaar,
              LegalNib or Flayr. It’s the ability to keep finding systems like
              the ones they fixed, and to keep building against them faster and
              better than the last time.
            </p>
            <div className="space-y-6">
              <p className="text-base leading-[1.75] text-ink-secondary">
                That capability compounds in three directions.{" "}
                <strong className="font-medium text-ink">More domains</strong>,
                because the pattern isn’t specific to any industry — we found it
                in livestock trade, legal practice and Saturday night, and we
                weren’t looking hard.{" "}
                <strong className="font-medium text-ink">
                  Deeper technology
                </strong>
                , because retrieval, agents and the privacy architecture behind
                LegalNib are already being reused in what comes next rather than
                rebuilt; that reuse is what makes each product cheaper than the
                one before it.{" "}
                <strong className="font-medium text-ink">
                  Higher standards
                </strong>
                , because the products that matter most are the ones used by
                people with the least room for a system to fail them, and that
                raises the bar rather than lowering it.
              </p>
              <p className="text-base leading-[1.75] text-ink-secondary">
                We’re early. Three products are live, one is being built, and
                there is a great deal we haven’t proven yet. We would rather say
                that plainly than publish a roadmap we’d have to defend later.
              </p>
            </div>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            10 — Close. Two links, generous whitespace, no card grid.
            --------------------------------------------------------------- */}
        <Section
          id="close"
          bordered
          className="py-20 lg:py-28"
          labelledBy="close-heading"
        >
          <Eyebrow>10 &middot; Close</Eyebrow>
          <SectionHeading id="close-heading" className="mt-5">
            Two ways to go further
          </SectionHeading>

          <div className="mt-8 max-w-measure space-y-6">
            <Prose>
              If you want to see the work, the product pages have the detail —
              what each one does, how it’s built, and exactly what stage it’s
              at.
            </Prose>
            <Prose>
              If you’re building something in a system like these, working on a
              problem you think fits, or wondering whether this applies to
              yours, write to us. A real person reads it.
            </Prose>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/products">See what we’ve built</ButtonLink>
            <OutlineLink href="/contact">Start a conversation</OutlineLink>
          </div>

          <p className="mt-8 text-sm text-ink-muted">
            <a
              href={`mailto:${contact.email}`}
              className="underline decoration-rule-strong underline-offset-4 transition-colors hover:text-ink"
            >
              {contact.email}
            </a>
            <span aria-hidden="true" className="px-2 text-ink-faint">
              &middot;
            </span>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="underline decoration-rule-strong underline-offset-4 transition-colors hover:text-ink"
            >
              {contact.phone}
            </a>
          </p>
        </Section>
      </main>

      <Footer />
    </>
  );
}
