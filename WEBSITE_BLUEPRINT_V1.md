# META MERSIST — WEBSITE BLUEPRINT V1

**Stage:** 2 — Content & Information-Architecture Blueprint
**Prepared:** 2026-08-28
**Predecessor:** `STRATEGIC_REVIEW.md` (Stage 1) — read alongside this document; where the two differ on facts, Stage 1's repo audit is authoritative.
**Scope:** Positioning freeze, communication hierarchy, homepage blueprint, hero options, finished draft copy, product ecosystem write-ups, founder positioning, technology framing, page-level IA for About/Products/Technology/Founder/Insights, navigation, SEO, OpenGraph, keep/rewrite/remove matrix, verification register, sitemap.
**Constraint honoured:** **No code was modified in producing this document.** No `.tsx`, `.ts`, `.css`, asset, routing or metadata file in this repo was touched. This document is the only artefact produced.

**Binding content rules applied throughout:**
1. No employer, client or organisation name from the founder's work history appears anywhere — current or past.
2. No invented achievement, title, award, customer, revenue, partnership, credential, user count or usage statistic appears anywhere.
3. Anything not verifiable from this repo or `docs/nvidia-inception-pitch-deck.md` is written literally as **[FOUNDER CONFIRMATION REQUIRED]**.
4. Every product and technology claim carries an explicit stage label: **Production / Beta / In Development / Research / Planned**.
5. Hype vocabulary is excluded unless a concrete, checkable fact justifies the word.

**Naming note (added post-review, 2026-08-28):** the founder has confirmed the product's public name is **LegalNib**, not LegalMind. This document has been updated throughout to use LegalNib as the display name. The live repo's actual routes, filenames and component code still say `legalmind` (`/legalmind`, `app/legalmind/`, `LegalMindPage`, etc.) — those paths are left as-is in this document's URL examples because they reflect the current, real repo, not a proposed IA. Renaming the routes/files themselves is a code change and belongs to implementation, not this content stage. **[FOUNDER CONFIRMATION REQUIRED]** on the intended final URL slug (`/legalnib` vs. keeping `/legalmind` for existing links/SEO).

---

# 1. Strategic North Star

## 1.1 The frozen statement

> **MetaMersist is a problem-led, founder-backed technology venture that identifies systems where decision-critical information, expertise or access is trapped behind friction, intermediaries or complexity — and builds technology that unlocks it.**

This is **frozen**. It is not re-litigated in this document and should not be re-litigated in implementation. Stage 1 evaluated four positioning options and scored this one (Option D) at 60/70 against the next-best at 40/70. The decision is made.

## 1.2 What the statement commits us to

| The statement says | Which obliges the site to |
|---|---|
| *problem-led* | State the problem before the product, on every page, every time |
| *founder-backed* | Put a real, capability-framed founder section on the site — and keep it subordinate to the company |
| *technology venture* | Read as a company, not a studio, a portfolio, or a person |
| *systems where information is trapped* | Show, per product, precisely what was trapped and what unlocked it |
| *friction, intermediaries or complexity* | Give each product one of these three as its named antagonist |
| *builds technology that unlocks it* | Technology is instrumental. It is never the subject of the sentence |

## 1.3 What the statement forbids

- Defining the company by its current verticals (agriculture, legal, social). A fifth product in logistics, health records or education must require **zero** repositioning.
- Letting "AI" be the subject of any sentence describing what MetaMersist does.
- Presenting Shivaar, LegalNib and Flayr as the definition or the limit of the company. They are **evidence of a method**.
- Any section that does not answer exactly one visitor question.

## 1.4 The communication arc (frozen)

```
Experience → Insight → Problem → Technology → Product → Evidence → Vision
```

Read as a sentence: *Years inside systems where correctness mattered (Experience) produced a way of seeing (Insight) that keeps finding the same failure (Problem); technology is applied where it changes the outcome (Technology); the result is shipped software (Product); here is what is actually true today (Evidence); and here is where this goes (Vision).*

Every long-form surface on the site — homepage, About, Founder, each product page — runs this arc in this order, at different depths. That repetition is what makes a multi-product company read as one company.

## 1.5 The eleven failure modes this blueprint is written against

IT services company · outsourcing shop · freelancer portfolio · agriculture-only company · random app collection · AI-hype site · generic startup template · consulting brochure · NGO · personal résumé site · buzzword-filled site.

Any copy in this document that drifts toward one of these has failed and must be rewritten before implementation.

## 1.6 The content-quality test (applied to every line of copy in this document)

Before any sentence is published it must pass all eight:

1. **True** — verifiable from the repo, the deck, or a founder confirmation on record.
2. **Specific** — names a thing, not a category.
3. **Understandable** — a non-technical reader gets the gist in one pass.
4. **Useful** — the reader can do something with it or decide something because of it.
5. **Differentiated** — a competitor could not paste it onto their own site unchanged.
6. **Defensible** — survives "how do you know that?"
7. **Sounds like a serious technology company** — not a brochure, not a pitch, not a résumé.
8. **Avoids unnecessary hype** — passes the substitution rule: delete "AI", "intelligent", "smart", "platform"; if the sentence still parses, it was a real sentence.

Copy in §6, §8, §9 and §10 has been drafted, tested against these eight, and rewritten where it failed. §6.9 records the failures caught and the rewrites made, so the standard is auditable rather than asserted.

---

# 2. Recommended positioning

## 2.1 The internal company thesis vs the public marketing copy

These are two different artefacts and conflating them is the most common way a good positioning produces bad copy.

| | **Internal thesis** | **Public copy** |
|---|---|---|
| Audience | Founder, future hires, investors in a room | A stranger with 5 seconds |
| Job | Decide what to build and what to refuse | Make one idea land |
| Register | Analytical, complete, abstract | Concrete, human, partial |
| Length | A paragraph | A line |
| Example | "We identify systems where decision-critical information, expertise or access is trapped behind friction, intermediaries or complexity, and build technology that unlocks it" | "The information you need to decide well usually already exists. It just doesn't reach you." |

**Rule:** the internal thesis is never printed verbatim on the homepage. It is the *test* every piece of public copy must pass, not the copy itself. The public site expresses the thesis through concrete instances; the abstraction lives on `/about`, where a reader has already earned it.

## 2.2 The six-level communication hierarchy

Every visitor gets these in order, and each level must be complete on its own — a visitor who leaves after level 2 should still have something accurate.

| Level | Question in the visitor's head | Where it is answered | Success condition |
|---|---|---|---|
| **L1 — Immediate understanding** | "What is this?" | Hero headline + subheadline | A stranger can repeat what the company does in one sentence, correctly, after 5 seconds |
| **L2 — Differentiation** | "Why this and not the other twenty?" | Section 02 (Problem) + Section 03 (Method) | The reader can name one thing MetaMersist does that others don't: it starts from the trapped information, not from the technology |
| **L3 — Philosophy** | "How do they think?" | Section 03 (Method) + `/about` + Responsible Technology section | The reader can state a principle: technology is applied where it earns its place; outputs are grounded; privacy is architecture |
| **L4 — Evidence** | "Is any of this real?" | Section 04 (Products) + product pages + stage labels | The reader sees three shipped products in named markets with honest stage labels — and can find one thing that is *not* claimed |
| **L5 — Credibility** | "Why can *they* do this?" | Section 05 (Technology) + Section 06 (Founder) | The reader understands that the engineering discipline is deliberate and that there is real experience behind it |
| **L6 — Ambition** | "Where does this go?" | Section 07 (Future) | The reader believes the company is a repeatable capability, not three apps |

**Design consequence:** L1 and L2 must be achievable **without scrolling**. L4 must be reachable within one scroll. L5 and L6 are deep-scroll content and can be longer-form.

**Failure mode to avoid:** the current site attempts L4 (metrics) before L1 (what is this), with unverified numbers. That is the exact inversion — evidence for a claim the reader has not yet understood.

## 2.3 Positioning statements, at three lengths

**One line (nav, OG, footer, social bios):**
> MetaMersist builds technology for systems where the information people need is trapped.

**Two lines (hero subheadline, meta description):**
> MetaMersist is a founder-backed technology venture. We look for systems where the information, expertise or access someone needs to decide well already exists — but never reaches them — and we build the product that closes the gap.

**Paragraph (About page opening, investor summary):**
> MetaMersist is a problem-led technology venture. We start with systems that don't work well enough — a livestock market where the price is known to a broker but not to the farmer, a legal corpus that is public but effectively unreachable without paying for the traversal, a group of friends whose plan dies in a chat thread — and we ask the same question of each: what does the person making the decision need to know, and what is standing between them and it? The answer is usually friction, an intermediary, or complexity. We build the technology that removes it. Shivaar, LegalNib and Flayr are the current expressions of that approach. They are not the definition of the company.

---

# 3. Brand promise

## 3.1 The promise

> **We will not put anything between you and the information you need — including ourselves.**

## 3.2 Why this promise and not another

It is the only promise that is simultaneously (a) true of all three shipped products, (b) provable from decisions already made in the codebase, and (c) independent of industry.

| Product | How the promise is already kept | Evidence source |
|---|---|---|
| Shivaar | The broker is removed rather than optimised; pricing is visible to both sides; contact details stay hidden until the seller shares them | `app/projects.ts` — "no brokers, no commission layers"; "Privacy-First Contact" |
| LegalNib | Output is tethered to the retrieved corpus and cited, so the reader can check us rather than trust us | `app/projects.ts` — "Every draft is grounded in the retrieved corpus, with citations" |
| Flayr | Attendance is verified by QR scan instead of location tracking — a capability deliberately not built | `app/projects.ts` — "no GPS tracking, ever" |

## 3.3 The three sub-promises (usable as section headings or principles)

1. **Grounded, not generated.** Where a wrong answer has consequences, the answer must be traceable to a source.
2. **Privacy by omission.** The safest data is the data we never collect. Where a design can achieve the outcome without the sensitive input, it does.
3. **Technology where it earns its place.** We ship the simplest thing that solves the problem, and add technology when the problem demands it — not to justify a description.

## 3.4 Tone of voice — with the test attached

| Principle | Means | Fails when |
|---|---|---|
| Confident, not arrogant | State what is true, without qualifiers | "The only", "the best", "nobody else" |
| Technical, not complicated | Name real technologies; explain what they do for the user in the same breath | A stack list with no consequence attached |
| Ambitious, not exaggerated | Say where this goes; label it as direction | Roadmap described in the present tense |
| Human, not casual | Write like a person explaining their work | Emoji in headings; "Ready to build with AI?" |
| Professional, no corporate jargon | Plain nouns and verbs | "Leverage", "solutions", "end-to-end", "synergies" |
| Founder-led, not founder-obsessed | Founder appears once on the homepage and once on About, as the reason to believe | Founder in a headline; founder on a product page |

**Banned vocabulary (binding):** revolutionary · cutting-edge · disruptive · next-generation · game-changing · transformative · innovative · seamless · robust · world-class · "AI-powered" as a filler adjective · "AI-first" · "AI-native" · "built to scale" as a claim without a number.

---

# 4. Homepage narrative

## 4.1 Section sequence

| # | Section | Visitor question | Arc stage | Hierarchy level |
|---|---|---|---|---|
| 01 | Hero | Who are you? | — | L1 |
| 02 | What MetaMersist Is | What exactly is this company? | Insight | L1 → L2 |
| 03 | The Problem We Keep Finding | Why does this company exist? | Problem | L2 |
| 04 | The MetaMersist Method | How do you work? What's different? | Insight → Technology | L2, L3 |
| 05 | What We've Built | What do you actually have? | Product → Evidence | L4 |
| 06 | How We Build | Why should we believe you technically? | Technology | L5 |
| 07 | How We Think About Building | Do you take this seriously? | Technology → Evidence | L3, L5 |
| 08 | The Person Behind It | Why can *this* company do this? | Experience | L5 |
| 09 | Where This Goes | Is there a company here, or three apps? | Vision | L6 |
| 10 | Close | What now? | — | — |

## 4.2 Deviation from Stage 1's eight-section sequence — and why

Stage 1 recommended eight sections. This blueprint expands to ten. Two additions, both required by the Stage 2 brief and both defensible:

- **02 — What MetaMersist Is** is split out of the Hero. The brief mandates a company-introduction section answering "what exactly is this company." Compressing it into a hero subheadline is what produced the current site's vagueness. A hero can carry one idea; company definition is a second idea.
- **07 — How We Think About Building** is split out of Technology. The privacy and grounding decisions are the most credible material on the site and they are *ethical* claims as much as technical ones. Buried inside a capability list, they read as features. Given their own section, they read as a point of view. This is the difference between L3 and L4 in the hierarchy.

Section ordering otherwise follows Stage 1 exactly, including the deliberate placement of the Founder **after** the products — so that shipped work earns the credibility before the person is introduced. This is the guard against the personal-résumé failure mode.

## 4.3 The emotional arc the page must produce

| Time on page | Feeling | Delivered by |
|---|---|---|
| 5 seconds | *Curiosity* — "this is a company with a point of view" | Hero |
| 20 seconds | *Understanding* — "they build products that unlock trapped information" | 02 + 03 |
| 60 seconds | *Recognition* — "there's an actual method here, not a portfolio" | 04 + 05 |
| 2–3 minutes | *Credibility* — "the engineering is real and considered" | 06 + 07 + 08 |
| At exit | *Confidence* — "this could become a serious technology company" | 09 + 10 |

---

# 5. Five hero options + recommended hero

Five substantially different directions. Each is a complete, shippable draft — not a theme.

---

## Option 1 — Problem-led

**Headline:**
> The information you need already exists. It just doesn't reach you.

**Subheadline:**
> MetaMersist builds technology for systems where that's true — where a price, a precedent, or a plan is known to someone, somewhere, but never arrives where the decision gets made.

**Primary CTA:** *See what we've built* → `/products`
**Secondary CTA:** *How we work* → `/#method`

**Rationale:** Opens on the thesis itself, stated as an observation a reader can immediately test against their own life. It sets up every product before naming any of them, which is precisely the mechanism that stops a multi-product company reading as a portfolio.

**Emotional effect:** Recognition, then curiosity. The reader thinks of an example from their own experience before we give them one. That is the strongest possible opening because the reader supplies the evidence.

**Strengths:**
- Purest expression of the frozen positioning.
- Industry-agnostic — survives a fifth product without edits.
- Zero hype vocabulary; passes the substitution rule cleanly (delete "AI/intelligent/smart/platform" — nothing changes, because none appear).
- Differentiated. No competitor headline in this category opens on an epistemic observation.

**Risks:**
- Requires a second beat before the reader knows this is a *technology company*. If the subheadline is skipped, "who are you" is unanswered.
- Slightly abstract for a first-time visitor arriving from an app-store listing.
- Demands that section 02 land immediately, with no filler between.

---

## Option 2 — Technology-led

**Headline:**
> Answers you can check.

**Subheadline:**
> We build systems that retrieve before they generate, cite what they used, and collect only the data the job requires. MetaMersist applies that discipline to problems where being wrong actually costs something.

**Primary CTA:** *How we build* → `/technology`
**Secondary CTA:** *See the products* → `/products`

**Rationale:** Leads with the single most defensible thing in the repo — retrieval-grounded, cited output with server-side PII redaction — and turns an engineering decision into a brand position. "Answers you can check" is a promise about verifiability, in a category where the default is unverifiable confidence.

**Emotional effect:** Respect. An engineer or an enterprise reader recognises the position instantly and reads it as a considered stance rather than marketing.

**Strengths:**
- Maximum technical credibility per word.
- Directly contradicts the AI-hype failure mode by opening on the *limits* we impose on ourselves.
- Strongest option for the engineer and enterprise-buyer perspectives.

**Risks:**
- Narrows the company to its AI surface, when Shivaar is a marketplace and Flayr is a coordination product. Two of three shipped products aren't well described by "answers you can check."
- Risks re-centring technology as the subject — the exact failure the positioning was chosen to escape.
- A farmer or a consumer user reads nothing relevant to them.

---

## Option 3 — Transformation-led

**Headline:**
> A price the farmer can see. A precedent the advocate can cite. A plan that actually happens.

**Subheadline:**
> Three shipped products, three systems that used to work against the person inside them. MetaMersist finds those systems and builds what unlocks them.

**Primary CTA:** *See what we've built* → `/products`
**Secondary CTA:** *Why we build this way* → `/about`

**Rationale:** Leads with three concrete outcomes rather than an abstraction, then reveals the pattern connecting them. The reader derives the thesis instead of being handed it — a stronger form of persuasion, and it front-loads proof that things actually shipped.

**Emotional effect:** Tangibility, then a click of recognition on the second line. The triad has rhythm; it reads as written by a person rather than assembled by a committee.

**Strengths:**
- Concrete from the first word. Highest score on the "specific" test.
- Proves range (agriculture, law, consumer) and coherence in one breath — it kills the "random apps" charge in the headline itself.
- Human and memorable.

**Risks:**
- Anchors the company to today's three products. If a fourth lands outside these, the hero needs rewriting — a direct violation of the North Star's durability requirement.
- Longer than ideal for a hero; demands typographic care to avoid feeling like a paragraph.
- Slightly softer on "what kind of company is this."

---

## Option 4 — Founder / experience-led

**Headline:**
> Built by someone who spent years inside systems like these.

**Subheadline:**
> MetaMersist is a technology venture built on enterprise engineering experience — architecture, applied AI, and environments where being wrong was a liability rather than a bug. That experience is now pointed at problems worth solving.

**Primary CTA:** *Read the story* → `/about`
**Secondary CTA:** *See what we've built* → `/products`

**Rationale:** Leads with the scarcest asset: real depth behind a small venture. It answers "why can they do this" before "what is this," which is the reverse of standard order but is defensible for an early company where the founder *is* the differentiator.

**Emotional effect:** Trust and intrigue. It implies a story without telling it, which pulls the reader to `/about`.

**Strengths:**
- Immediately separates MetaMersist from an app studio.
- Provides a credibility source that requires no traction metrics — valuable given §19's verification gaps.
- Fully compatible with the no-employer-names rule: it names an *environment*, not an institution.

**Risks:**
- Makes the founder the subject on the very surface where the company must be the subject. Highest exposure to the personal-résumé failure mode.
- Foregrounds key-person risk to an investor reading it.
- **Confirmed factually wrong as drafted:** MetaMersist has a founder and a co-founder, so the singular "someone" in this headline would misstate the company. If this direction were chosen, it would need rewriting in the plural — e.g. "Built by two people who spent years inside systems like these" — which weakens the line's rhythm. See §19.
- Does not answer "what do you do" at all.

---

## Option 5 — Ambitious / visionary

**Headline:**
> Most systems fail people quietly.

**Subheadline:**
> Not dramatically — just enough that the farmer takes the broker's price, the advocate spends the evening searching, and the plan never happens. MetaMersist exists to find those systems and rebuild the part that fails.

**Primary CTA:** *See what we've built* → `/products`
**Secondary CTA:** *Start a conversation* → `/contact`

**Rationale:** Names a phenomenon rather than a product, and positions the company as an ongoing capability aimed at a whole class of problem. Maximum headroom — this hero would still be correct in ten years and twenty products.

**Emotional effect:** Weight and seriousness. The word "quietly" does the work: it reframes ordinary friction as a real cost, which is exactly the reframe the whole company depends on.

**Strengths:**
- Highest ceiling of the five. Reads as a company with an intent, not a roadmap.
- Fully industry-independent.
- Genuinely differentiated voice — this is not a sentence found on other startup homepages.

**Risks:**
- The most abstract of the five. A visitor could leave without knowing MetaMersist is a technology company at all.
- Nearest to the NGO failure mode; "exists to" and quiet-suffering framing must be immediately grounded by concrete products, or it reads as mission-speak.
- Requires the strongest possible section 02 to catch the reader.

---

## 5.6 Comparison

| | Immediate clarity | Differentiation | Durability | Technical credibility | Hype risk | Founder-résumé risk |
|---|---|---|---|---|---|---|
| 1 — Problem-led | Good | **Excellent** | **Excellent** | Medium | **None** | None |
| 2 — Technology-led | Good | Good | Medium | **Excellent** | Low | None |
| 3 — Transformation-led | **Excellent** | Good | Poor | Medium | None | None |
| 4 — Founder-led | Poor | Good | Good | Medium | None | **High** |
| 5 — Visionary | Poor | **Excellent** | **Excellent** | Low | Medium (NGO drift) | None |

## 5.7 RECOMMENDED HERO — Option 1, with one element of Option 3

**Recommendation: Option 1 (Problem-led), with Option 3's concrete triad promoted into the section immediately beneath it rather than into the hero itself.**

**Final hero copy:**

> **Eyebrow / status line:** *Technology venture · Three products live · India*
>
> **Headline:**
> ## The information you need already exists. It just doesn't reach you.
>
> **Subheadline:**
> MetaMersist is a technology venture. We look for systems where the price, the precedent or the plan someone needs is known to somebody — but never arrives where the decision gets made — and we build what closes the gap.
>
> **Primary CTA:** *See what we've built* → `/products`
> **Secondary CTA:** *How we work* → `/#method`

**Why Option 1 wins:**

1. **It is the only option that states the frozen positioning without narrowing it.** Option 2 narrows to AI, Option 3 narrows to today's three products, Option 4 narrows to the founder, Option 5 doesn't establish that this is a technology company. Option 1 does all three jobs at once.
2. **It satisfies the North Star's hard durability requirement.** A fourth product in a fourth industry requires zero edits — the explicit architectural test set in Stage 1.
3. **It contains no unverifiable claim.** Given that §19 blocks a substantial number of facts pending founder confirmation, a hero that asserts nothing checkable can ship immediately, in Phase 1, alongside the removals.
4. **It survives all eight content-quality tests unmodified,** including the substitution rule — the words "AI", "intelligent", "smart" and "platform" do not appear.
5. **The reader supplies their own example before we supply ours.** That is the most efficient persuasion available in five seconds.

**Why the hybrid:** Option 3's triad is the strongest concrete writing produced in this exercise, and discarding it wastes the best proof line available. Placed as the opening of section 02 rather than in the hero, it converts the hero's abstraction into three specifics within one scroll — capturing Option 3's tangibility without inheriting its durability problem, because a section is far cheaper to rewrite than a hero.

**Explicitly retired from the current hero:** the rotating word carousel (`Agriculture. / Legal Access. / Communities. / Rural India.`) — cycling four identities signals uncertainty about your own; the fabricated dashboard mockup; the entire metrics row (`6+ / 2.4K+ / <500ms / 100%`); the badge string "Now Live — LegalNib AI · RAG · LangGraph Agents · AgriAI"; and the CTA verb "Get Started", which promises a signup that does not exist.

---

# 6. Complete homepage copy

Every section below is finished draft copy. Format per section: **Purpose · Visitor question · Heading · Copy · CTA · Visual recommendation · Why it belongs.**

---

## Section 01 — Hero

**Purpose:** Establish in five seconds that this is a technology company with a specific point of view.
**Visitor question:** *Who are you?*

**Eyebrow:** Technology venture · Three products live · India

**Heading:**
> # The information you need already exists. It just doesn't reach you.

**Copy:**
> MetaMersist is a technology venture. We look for systems where the price, the precedent or the plan someone needs is known to somebody — but never arrives where the decision gets made — and we build what closes the gap.

**CTA:** Primary — *See what we've built* → `/products`. Secondary — *How we work* → `/#method`.

**Visual recommendation:** Typography only. Full-bleed, generous vertical space, left-aligned headline at a large display size, subheadline at roughly one-third the headline weight, and nothing else above the fold except the two links. No dashboard, no illustration, no stock photography, no gradient mesh. If a visual is later added, the only acceptable candidate is a single precise line diagram of the trapped-information pattern (source → barrier → decision-maker), drawn in one accent colour on the page background — no shadows, no 3D, no glow.

**Why it belongs:** It is the only place on the site where a stranger decides whether to keep reading. The current hero spends that moment on a rotating word and four unverified numbers; this one spends it on the single idea that makes every subsequent section cohere.

---

## Section 02 — What MetaMersist Is

**Purpose:** Answer, in plain language and without abstraction, what kind of company this is — the question the current site never answers anywhere.
**Visitor question:** *What exactly is this company?*

**Heading:**
> ## A price the farmer can see. A precedent the advocate can cite. A plan that actually happens.

**Copy:**
> Those are three of the things we've built. They look unrelated. They aren't.
>
> In each case, the information needed to make a good decision already existed — the market price, the case law, the fact that four friends were all free on Saturday. In each case it was stuck: behind a broker who had it and wasn't going to share it, behind a corpus so large that reaching it was itself the expense, behind a group chat where an idea has to survive nine other messages to become a plan.
>
> MetaMersist is a technology venture that finds systems like these and builds the thing that unlocks them. Sometimes that means a marketplace. Sometimes a retrieval system with citations. Sometimes it means removing a step rather than adding a feature.
>
> We are a small, founder-backed company based in India. We build our own products, ship them into real markets, and change them based on what happens there. Shivaar, LegalNib and Flayr are what that has produced so far. They are not the limit of what it produces.

**CTA:** *The problems we look for* → `/#problem` (soft, inline text link — not a button).

**Visual recommendation:** Three quiet columns beneath the copy, one per product, each carrying only a name, a five-word descriptor, and a stage label (**Production** / **Production** / **Production**). Hairline rules, no cards, no images, no icons, no accent colour per product. Distinguish by content, not by hue.

**Why it belongs:** Stage 1 found that "About Us" on the current site resolves to a technology blurb headed *"Built on AI, 🧠⚡🔬 not just software."* A visitor clicking to learn who the company is currently learns nothing. This section is the direct answer, and it converts the hero's abstraction into three concrete instances within one scroll.

---

## Section 03 — The Problem We Keep Finding

**Purpose:** Establish that the company has a thesis about how systems fail, described in human language rather than market-research language.
**Visitor question:** *Why does this company exist?*

**Heading:**
> ## The same failure, in very different places

**Copy:**
> Once you start looking for it, the pattern is hard to stop seeing.
>
> **Someone is standing between you and what you need.** A broker knows what livestock sold for last week in the next district. The farmer selling this week does not. The gap between those two facts is the broker's margin, and it comes out of the farmer's income. The intermediary isn't providing information — they're providing *access* to information, and charging for the difference.
>
> **What you need is public, but unreachable.** India's statutes and judgements are open records. Anyone may read them. But reading them usefully means knowing which of them matter, and that knowledge is what an advocate spends years acquiring and a client spends money renting. The corpus isn't locked. The traversal is expensive, and the expense is the barrier.
>
> **The work is scattered across too many places.** A decision that needs three sources — the field, the season, the market — requires you to visit three places, in three formats, and hold the answer in your head. Most people, reasonably, don't. Fragmentation doesn't block a decision outright. It just makes the good decision more expensive than the adequate one, so the adequate one wins.
>
> **The process is older than the tools.** Systems keep the shape they had when they were designed — paper-era steps, phone-era intermediaries, desktop-era assumptions — long after the constraint that produced that shape is gone. Nobody chose the friction. It simply outlived its reason.
>
> **And so a plan dies quietly.** Not because anyone changed their mind, but because coordinating it — who is in, where, who books, who pays — took more effort than the evening was worth at that moment.
>
> None of this is exotic. It is ordinary, and it is expensive, and it is largely fixable. That is the whole reason MetaMersist exists.

**CTA:** None. This section ends and flows into the method.

**Visual recommendation:** A narrow reading column, roughly 640px, left-aligned, with each pattern's opening sentence set in bold as a run-in lead. No icons, no cards, no numbered badges. This section should look like something written rather than something designed — that contrast against the sections around it is the point.

**Why it belongs:** Without this section, the products are a menu. With it, they are answers to a question the reader has just accepted as real. Note what this copy deliberately does *not* do: it makes no market-size claim, cites no industry statistic, and quantifies nothing. Every example is drawn from a system MetaMersist has actually built into, so every sentence is defensible.

---

## Section 04 — The MetaMersist Method

**Purpose:** Show that product selection and construction follow a repeatable process — the mechanism that converts a portfolio into a company.
**Visitor question:** *How do you work? What's different about how you work?*

**Heading:**
> ## How we get from a broken system to a working product

**Intro copy:**
> Seven steps. We've run them three times. The domains had nothing in common; the sequence didn't change.

**The seven steps — finished copy:**

**01 · Find the friction**
> We start where people have already built a workaround. A farmer who calls three people before quoting a price, an advocate who keeps a personal folder of judgements, a group that maintains a second chat just to organise the first — every workaround is a marker for a system that isn't doing its job. Workarounds are more reliable signals than complaints, because people build them silently.

**02 · Understand the real problem**
> The stated problem is rarely the actual one. "Farmers need better prices" is a wish. "Farmers can't see what comparable livestock sold for, so they accept the first credible number they hear" is a problem — and it points at something buildable. We do not move until the problem is stated in a form that names the missing information.

**03 · Find the information gap**
> Then the specific question: what does this person need to know that they don't, and who does know it? The answer determines everything downstream. If the information exists but is held by an intermediary, that is a marketplace problem. If it exists but is expensive to traverse, that is a retrieval problem. If it exists across the group but was never assembled, that is a coordination problem. Three of our products; three different answers to the same question.

**04 · Apply technology only where it changes the outcome**
> This is the step most likely to be skipped, and the one we care most about. Shivaar removes an intermediary — that required a marketplace and location-aware discovery, not a model, so we didn't build one. LegalNib has to traverse a corpus too large to read and be answerable for what it returns — that genuinely requires retrieval and multi-step agents, so that is what it runs. Technology used where it isn't needed is a cost the user pays for the builder's benefit.

**05 · Build it properly the first time**
> The constraints get designed in, not bolted on. Personal identifiers are stripped server-side before anything reaches a model. Attendance is verified with a QR scan because the alternative was tracking people's location. Contact details stay private until a seller decides otherwise. These were architectural decisions taken before launch, because retrofitting them later is how they end up as a policy page instead of a property of the system.

**06 · Learn from real use**
> A product isn't finished when it ships; it is finally legible. Shivaar is live across Maharashtra, Flayr in Pune and Mumbai. What real users do with a product — and what they refuse to do with it — is information no amount of planning produces.

**07 · Improve continuously, and stay honest about the stage**
> Every capability we have is at some stage: shipped, in development, or still a research question. We label them that way here and everywhere else. Describing a roadmap item in the present tense buys a few seconds of impressiveness and costs all of the credibility it borrowed.

**Closing line:**
> That's the method. Three different industries, one sequence — which is why these products belong to one company rather than three.

**CTA:** *See what the method produced* → `/#products`

**Visual recommendation:** The single most valuable diagram on the site: a horizontal seven-step flow, monochrome, thin rules, monospace step numbers, with a visible return arrow from step 07 back to step 01 — the loop is the argument. On mobile it stacks vertically. This diagram should also be reusable as the `/about` method illustration and as an OG image for `/about`.

**Why it belongs:** Stage 1 identified "no stated method" as the reason three good products read as random. Sequence matters: **method before products** reads as a company; **products before method** reads as a portfolio. Note that step 04 is the differentiator and is deliberately the longest — a technology company saying where it *declines* to use technology is a rare and highly credible move.

---

## Section 05 — What We've Built

**Purpose:** Present the products as evidence that the method works, tiered honestly by stage.
**Visitor question:** *What do you actually have?*

**Heading:**
> ## Three products live. One in development.

**Intro copy:**
> Four applications of the same method, in four systems that have nothing else in common. Each one is labelled with where it actually is.

**Tier 1 — Production**

> ### Shivaar — livestock, sold directly
> **Production · Maharashtra**
> Livestock trade runs through brokers who hold the price information both sides lack. Shivaar lets farmers list and find livestock directly, with pricing visible to everyone and discovery based on how near you are. Contact details stay hidden until the seller chooses to share them. It is a marketplace, not a model — computer-vision health screening and price forecasting are **In Development**, and we'll say so until they ship.
> → *Shivaar* → `/products/shivaar`

> ### LegalNib — drafting you can check
> **Production**
> The knowledge an advocate needs sits in a public corpus that is expensive to traverse. LegalNib retrieves the relevant statutes and judgements first, then drafts — and cites what it used, so the output can be verified rather than trusted. Personal identifiers in the case facts are replaced with placeholder tokens server-side before anything reaches a model. Built for advocates practising in Indian courts.
> → *LegalNib* → `/products/legalmind`

> ### Flayr — plans that survive the group chat
> **Production · Pune and Mumbai**
> Between "we should go out" and anyone booking anything, most plans die of friction rather than disinterest. Flayr compresses the whole loop — signal the group, find a venue, book, pay, check in, split the bill, keep the photos — into one flow. Check-in is a QR scan at the venue, not location tracking; there is no GPS tracking in the app.
> → *Flayr* → `/products/flayr`

**Tier 2 — In Development**

> ### AgriInsights — what to plant, and why
> **In Development · not yet available**
> Satellite imagery, soil data and weather forecasts exist for effectively every field in India. The farmer deciding what to plant has access to none of them in a usable form. AgriInsights is being built to combine those three streams into one plain-language recommendation, in the farmer's own language. It runs on the same retrieval-and-agent architecture already running in LegalNib — which is the point: the method and the substrate transfer.
> → *AgriInsights* → `/products/agriinsights`

**Closing line:**
> Different industries, same shape: find what's trapped, work out what's trapping it, build the thing that lets it through.

**CTA:** *All products, in detail* → `/products`

**Visual recommendation:** Tier 1 gets three full-width horizontal bands separated by hairline rules — name, stage chip, three-to-four lines, one link. Tier 2 sits below a visible divider at a smaller type scale with reduced contrast; the visual demotion **is** the honesty. Product screenshots on real device frames when they exist (Stage 1 marks these P0); until then, nothing. No stock photography, no per-product accent colours, no icon chips, no background images.

**Why it belongs:** This is L4 — the first hard evidence. Two corrections from Stage 1 are implemented here: Flayr is no longer described as learning preferences (its own page lists that under roadmap), and Shivaar is no longer grouped under "Our AI Products" (its own card says AI features are on the roadmap). Both were self-contradictions between the homepage and the product pages.

---

## Section 06 — How We Build

**Purpose:** Establish technical credibility through decisions and their consequences, never through a stack list.
**Visitor question:** *Why should we believe you technically?*

**Heading:**
> ## Four decisions we made early, and why

**01 · Retrieve first, then generate — and cite it**
> **Production.** A model asked a legal question will produce a confident answer whether or not it has grounds for one. That is unusable where being wrong has consequences. LegalNib retrieves the relevant statutes and judgements from the Indian legal corpus first, drafts from what it retrieved, and cites the sources — so the advocate can check the reasoning rather than trust it. The citation isn't a feature we added. It's the reason the output is worth anything.

**02 · Run reasoning as steps you can see**
> **Production.** A real question isn't one call to a model. LegalNib runs an explicit sequence — rewrite the query, retrieve against it, synthesise an answer, attribute the sources — as separate stages using LangGraph agents. Explicit stages can be inspected, measured and fixed. A single opaque call can only be replaced.

**03 · Strip the sensitive data before the model sees it**
> **Production.** Phone numbers, email addresses and identity numbers in case facts are replaced with placeholder tokens on our server, before any model call. Dictated audio is deleted after transcription. Scanned court QR codes pull the case data without storing the image. None of this is visible to the user, which is rather the point — it is a property of the system, not a promise in a policy.

**04 · Build for the worst conditions, not the best**
> **Production.** These products are used on inexpensive Android phones, on weak connections, by people with no patience for a bad interface — and in the case of Shivaar, in a language that is not English. Designing for that as the default rather than the edge case is a constraint that improves everything upstream of it.

**Stage disclosure block:**
> **What we don't have yet.** Computer-vision health screening and price forecasting for Shivaar are **In Development**. Multi-source agronomic advisory is **In Development**. Self-hosted inference and a domain-adapted legal model are **Planned** — today LegalNib runs on a hosted model API. We run no GPU infrastructure of our own. We'll update this section when that changes, not before.

**CTA:** *The full technology picture* → `/technology`

**Visual recommendation:** One architecture diagram, drawn precisely: case facts → **redaction boundary** (drawn as an explicit line, labelled) → query rewrite → retrieval over corpus → synthesis → cited draft. The redaction boundary is the most credible single mark that can be put on this website and it currently exists nowhere. Monochrome, one accent, monospace labels. No icon grid — the current six-chip grid (Computer Vision, LLM Fine-tuning, Real-Time Inference, Predictive Models, GPU Acceleration, Edge Deployment) is a stack list containing three things that aren't true and is removed entirely.

**Why it belongs:** This is L5. The distinguishing move is the closing "What we don't have yet" block: a company that publishes its own gaps is far more believable on the things it does claim. It also structurally prevents the site from ever again describing a roadmap item in the present tense.

---

## Section 07 — How We Think About Building

**Purpose:** Convert privacy and grounding decisions from features into a stated point of view.
**Visitor question:** *Do these people take this seriously, or is this compliance theatre?*

**Heading:**
> ## We think carefully about how this should be built

**Copy:**
> Most of the decisions that determine whether a product treats people well are made long before anyone writes a privacy policy. They're made when someone chooses what to collect, what to store, and what to send where.
>
> **The safest data is the data that was never collected.** Flayr verifies that you turned up by scanning a QR code at the venue. It could have used your location — that's the obvious implementation, and it would have been easier. It doesn't, and there is no GPS tracking anywhere in the app. A capability you don't build cannot leak, cannot be subpoenaed, and cannot be quietly repurposed later.
>
> **Sensitive details shouldn't travel further than they need to.** In LegalNib, personal identifiers in case facts are replaced with placeholder tokens on our server before anything is sent to a model. Dictated audio is deleted once it's transcribed. Court documents scanned by QR aren't stored as images.
>
> **People should control their own exposure.** On Shivaar, a seller's contact details are not visible to other users until the seller decides to share them. Being discoverable and being reachable are different things, and the user gets to choose when one becomes the other.
>
> **An answer should be checkable.** Everything LegalNib drafts is grounded in retrieved sources and cites them. That constrains what the system can say — it can't confidently invent a precedent that isn't in the corpus — and that constraint is the feature.
>
> We don't claim these decisions are difficult. We claim they were made deliberately, before launch, when they were still cheap to make.

**CTA:** None. Deliberately unclosed — a section about restraint shouldn't end in a sales ask.

**Visual recommendation:** Pure typography, narrow column, bold run-in leads. Absolutely no shield icons, no padlocks, no badge graphics — the visual language of compliance marketing would undercut every word of it.

**Why it belongs:** These are the highest-credibility claims available and are currently buried in `app/projects.ts` where the homepage never surfaces them. The framing rule is strict: describe the *decision*, not the *virtue*. "There is no GPS tracking in the app" is checkable; "we take your privacy seriously" is not.

---

## Section 08 — The Person Behind It

**Purpose:** Supply the reason to believe the method is real, without letting the founder become the subject.
**Visitor question:** *Why can this particular company do this?*

**Heading:**
> ## The experience behind the engineering

**Copy (homepage version — 112 words):**
> MetaMersist is built by two people: **[FOUNDER CONFIRMATION REQUIRED — name]**, founder, and **[FOUNDER CONFIRMATION REQUIRED — name]**, co-founder. Between them, the experience spans years building and architecting software inside large enterprise environments — enterprise architecture, product strategy, applied AI and machine learning, financial technology, and data platforms. Environments where a wrong answer isn't a bug, it's a liability.
>
> It shows in how these products are built. Retrieve before you generate. Design the privacy in rather than write it down afterwards. Use technology where it changes the outcome and leave it out where it doesn't.
>
> MetaMersist is the move from solving these problems inside someone else's systems to building their own.

**CTA:** *Read more* → `/about#founders`

**Visual recommendation:** Two columns of equal visual weight, one per person. Each column leads with a **large portrait** — not a small circular avatar — at a generous fixed aspect ratio (portrait orientation, roughly 4:5), full-bleed within its column, undramatic and consistently lit/graded across both people so the pair reads as one photoshoot rather than two different snapshots. Name, role (**Founder** / **Co-founder**), and a short capability line sit beneath the portrait in that order. Shared capability list beneath both columns if it reads better than splitting it: **Enterprise Architecture · Product Strategy · Applied AI & Machine Learning · Financial Technology · Data Platforms · Building for Regulated and High-Trust Environments**. No caption implying any affiliation, no logos of any kind. No years-of-experience figure until §19 resolves it.

**Photo brief (for whoever shoots or sources these):** same background, same framing (head-and-shoulders, slightly loose, looking at camera), same light quality, for both the founder and the co-founder — and reuse this exact brief for the §9.8 team portraits, so all four people look like they belong to one visual system. Reserve the space at build time even before the actual photos exist, using a plain neutral placeholder frame at the final aspect ratio — never a stretched, cropped, or mismatched-ratio placeholder that would need re-layout once real photos arrive.

**Why it belongs:** Stage 1 named the total absence of any founder as the single largest gap on a site whose credibility is founder-derived. Positioning is deliberate: **after** the products, so shipped work earns the credibility first, and the people explain it rather than carry it. Structural note: this section already reads as a small-team section, so it needs no restructuring when the company hires further.

**Resolved (2026-08-28):** MetaMersist has one founder and one co-founder; both appear on the site, at equal visual weight. **[FOUNDER CONFIRMATION REQUIRED]** on both public names and on the co-founder's specific capability areas if they differ from the founder's.

---

## Section 09 — Where This Goes

**Purpose:** Establish that the company is a repeatable capability, not a fixed set of products.
**Visitor question:** *Is there a company here, or just three apps?*

**Heading:**
> ## The point isn't the products

**Copy:**
> If MetaMersist works, the interesting output isn't Shivaar, LegalNib or Flayr. It's the ability to keep finding systems like the ones they fixed, and to keep building against them faster and better than the last time.
>
> That capability compounds in three directions. **More domains**, because the pattern isn't specific to any industry — we found it in livestock trade, legal practice and Saturday night, and we weren't looking hard. **Deeper technology**, because retrieval, agents and the privacy architecture behind LegalNib are already being reused in what comes next rather than rebuilt; that reuse is what makes each product cheaper than the one before it. **Higher standards**, because the products that matter most are the ones used by people with the least room for a system to fail them, and that raises the bar rather than lowering it.
>
> We're early. Three products are live, one is being built, and there is a great deal we haven't proven yet. We would rather say that plainly than publish a roadmap we'd have to defend later.

**CTA:** None — flows into the close.

**Visual recommendation:** A full-bleed statement section — large type, wide measure, generous space, no imagery. This is the only place on the page where the type should be allowed to feel expansive.

**Why it belongs:** L6, and the guard against the app-collection reading. It is deliberately **not** a numbered roadmap: no product count, no user targets, no dates. The admission "we're early" costs nothing and buys the credibility that every preceding claim draws on.

---

## Section 10 — Close

**Purpose:** Offer the two things a visitor might actually want, without overpromising either.
**Visitor question:** *What now?*

**Heading:**
> ## Two ways to go further

**Copy:**
> If you want to see the work, the product pages have the detail — what each one does, how it's built, and exactly what stage it's at.
>
> If you're building something in a system like these, working on a problem you think fits, or wondering whether this applies to yours, write to us. A real person reads it.

**CTA:** Primary — *See what we've built* → `/products`. Secondary — *Start a conversation* → `/contact`.
Contact details shown as text: `support@metamersist.com` · `+91 8087080072`.

**Visual recommendation:** Minimal. Two text links, generous whitespace, no card grid, no icons, no background panel.

**Why it belongs:** It replaces four things at once, all of which Stage 1 found broken: "Ready to build with AI?", the four-icon GetStarted grid (GPU-Ready / Production AI / AI-Powered / Expert Team — three unverifiable, one relocated to the founder section), a CTA that linked to the section it was already inside, and "Get Started" as a verb for a product with no signup. **Do not use "Book a Demo" until a booking flow exists.**

---

## 6.9 Content-quality test — audit of this section's copy

Sample of failures caught during drafting and the rewrite applied. Recorded so the standard is auditable.

| Draft that failed | Test failed | Rewritten to |
|---|---|---|
| "We're building the intelligence layer for underserved markets." | Specific, Differentiated, Hype | "We look for systems where the price, the precedent or the plan someone needs is known to somebody — but never arrives where the decision gets made." |
| "Privacy is in our DNA." | True, Defensible, Hype | "Flayr verifies attendance with a QR scan at the venue. There is no GPS tracking anywhere in the app." |
| "Our products serve millions across India." | True, Defensible | Removed. No verified user figure exists — see §19. |
| "Enterprise-grade architecture." | Specific, Useful, Hype | Reframed as founder capability, moved into §08, and stated as environments rather than a grade. |
| "We use AI responsibly." | Specific, Differentiated, Defensible | "Everything LegalNib drafts is grounded in retrieved sources and cites them." |
| "Powered by cutting-edge RAG and agentic workflows." | Understandable, Hype | "Rewrite the query, retrieve against it, synthesise an answer, attribute the sources — as separate stages." |
| "Transforming rural India through technology." | Specific, Hype, NGO drift | Removed entirely; replaced by the concrete triad in §02. |

---

# 7. Homepage visual/content recommendations

## 7.1 Per-section visual summary

| Section | Visual | Asset needed | Priority |
|---|---|---|---|
| 01 Hero | Typography only | None | P0 (removal only) |
| 02 What We Are | Three quiet text columns with stage labels | None | P0 |
| 03 Problem | Narrow reading column, bold run-in leads | None | P0 |
| 04 Method | **Seven-step loop diagram** | Custom SVG | **P1 — highest-value new asset** |
| 05 Products | Horizontal bands, tiered; screenshots when available | Product screenshots on device frames | P1 |
| 06 Technology | **Architecture diagram with a drawn redaction boundary** | Custom SVG | **P1 — highest-credibility new asset** |
| 07 Responsible tech | Typography only — no shields, no padlocks | None | P0 |
| 08 Founder | Text + optional portrait, no logos | Portrait (optional) | P2, gated on §19 |
| 09 Future | Full-bleed statement type | None | P0 |
| 10 Close | Two links | None | P0 |

## 7.2 Assets to produce, in order

1. **Method loop diagram** (§04) — makes the method visible and reusable on `/about` and as an OG image.
2. **Grounded-retrieval architecture diagram** (§06) — the single most persuasive technical artefact available; the redaction boundary must be an explicitly drawn and labelled line.
3. **Product screenshots on real device frames** — cheapest credibility per unit of effort, and currently absent entirely.
4. **OG images, one per page** — currently missing site-wide, so every share renders blank.

## 7.3 Assets to delete

| Asset | Reason |
|---|---|
| Fabricated dashboard mockup (macOS traffic lights, "3 models", green "GPU inference active" pill) | Depicts a product that does not exist and asserts infrastructure the project's own deck describes as a future ask |
| Rotating hero word carousel | Cycling four identities undermines the positioning it is meant to express |
| The four-metric hero row (`6+` / `2.4K+` / `<500ms` / `100%`) | Unverified, and internally self-contradicting — see §19 |
| Emoji inside the `<h2>` of FeatureIntro | Tone; and the section is removed regardless |
| Per-product accent colours (orange/pink/purple/teal) | Eight accents is a consumer-app palette; products are distinguished by content |
| Stock photography backgrounds on product cards | Generic; replaced by screenshots or nothing |

## 7.4 Content-density guidance

- Sections 03 and 07 are **long-form reading** — narrow measure, left-aligned, no visual furniture.
- Sections 01, 09 are **statement sections** — wide, sparse, large type.
- Sections 04, 05, 06 are **structured** — diagrams and repeating units.
- Alternating these three rhythms is what breaks the uniform centred-`max-w-3xl` pattern Stage 1 identified as the primary template signal.

---

# 8. Product ecosystem

## 8.1 The common format

Every product, everywhere on the site, is told in the same seven fields. The consistency of *shape* is what makes different domains read as one company.

**One-line description · The problem · What's being changed · Where technology fits · Current status · Evidence · What's next · CTA**

## 8.2 Status vocabulary (binding, used site-wide)

| Label | Means | Currently applies to |
|---|---|---|
| **Production** | Shipped, publicly available, in use | Shivaar, LegalNib, Flayr |
| **Beta** | Shipped to a limited group; not generally available | Nothing currently — do not use the label until something qualifies |
| **In Development** | Being actively built; not available to anyone outside the team | AgriInsights; Shivaar CV + forecasting |
| **Research** | Being investigated; may not ship | See §12 |
| **Planned** | Intended, not started | Self-hosted inference; domain-adapted legal model |

**Rule:** a product or capability carries exactly one label, and the label appears anywhere the product is named — homepage, products page, product page, navigation, OG description. No exceptions, no soft-pedalling.

---

## 8.3 Shivaar

**One line:** A livestock marketplace where farmers buy and sell directly, with the price visible to both sides.

**The problem:** Livestock trade runs through brokers who hold the price information that both the buyer and the seller lack. The gap between what the broker knows and what the farmer knows is the broker's margin, and it comes out of the farmer's income.

**What's being changed:** The intermediary is removed rather than made more efficient. Farmers list their own livestock with photographs and details, pricing is visible, and discovery is based on proximity. Contact details stay hidden from other users until the seller chooses to share them — being findable and being reachable are separated deliberately. Localised weather information is built in so market trips and animal care can be planned.

**Where technology fits:** Deliberately modest, and that is the point. Shivaar runs on Android, location services, weather data and secure authentication. **It is not an AI product and we do not describe it as one.** The problem was access to a market and to price information; that required a marketplace, not a model. Applying one anyway would have added cost the farmer pays for our benefit.

**Current status:** **Production.** Live in Maharashtra.

**Evidence:**
- Shipped Android product with published privacy and data-deletion policies — the site carries `/shivaar/privacy-policy` and `/shivaar/delete-policy`.
- Operating market: Maharashtra.
- User numbers: **[FOUNDER CONFIRMATION REQUIRED]** — a figure of "2,400+ farmers" appears in five places in the repo and in the internal deck with no stated definition (registered? monthly active? as of when?). It must not be republished until the definition, the measurement date and the source are confirmed. If it cannot be confirmed, publish "Early — no published usage figures yet." See §19.
- App-store listing link: **[FOUNDER CONFIRMATION REQUIRED]** — none exists in the repo; a store link is the cheapest independent verification of "Production".

**What's next (direction, not capability):** Computer-vision screening for livestock health from photographs — **In Development**. Price forecasting to help sellers time the market — **In Development**.

**CTA:** *About Shivaar* → `/products/shivaar`. **Remove** the current CTA "Bringing AI to 140M+ smallholder farmers" — it attributes to Shivaar both a market claim and an AI identity it does not have.

---

## 8.4 LegalNib

**Naming — unresolved:** the repo names this product **LegalNib AI** throughout (`app/projects.ts`, `/legalmind`, `/legalmind/privacy-policy`, all metadata). The name **LegalNib** appears nowhere in this repository. Whether LegalNib is a rename, a second product, or a working title is **[FOUNDER CONFIRMATION REQUIRED]**, and it must be resolved before any copy ships — two names for one product is a credibility risk, and a rename after launch carries app-store, policy-URL and SEO consequences. This blueprint uses **LegalNib** as the current repo-verified name. Recommendation regardless of the outcome: **drop the "AI" suffix** from the product name in body copy. "LegalNib" is a name; "LegalNib AI" is a name plus a category label, and the category label is doing positioning work it shouldn't.

**One line:** Legal drafting that retrieves the relevant law first and cites what it used.

**The problem:** The knowledge an advocate needs is in a public corpus — statutes, High Court and Supreme Court judgements. It is open to anyone. But finding which parts matter for a specific matter is the expensive part, and that traversal cost is a large share of what legal expertise actually charges for.

**What's being changed:** The retrieval, not the judgement. LegalNib takes the case facts, retrieves the relevant statutes and precedents from the Indian legal corpus, and drafts from what it retrieved — with citations, so the advocate verifies rather than trusts. Case facts can be typed, dictated, or pulled from a court document by scanning its eCourt QR code. Cases, clients, hearings and documents are managed in one place with notifications.

**Where technology fits:** This is the product where technology genuinely determines the outcome, and the architecture reflects it. A RAG pipeline over the Indian legal corpus. LangGraph agents running an explicit four-stage sequence — query rewrite, retrieval, synthesis, citation. A hosted large-language-model API for generation (Anthropic Claude, per the repo stack). Speech-to-text for dictated intake, with raw audio deleted after transcription. Server-side redaction replacing phone numbers, emails and identity numbers with placeholder tokens **before any model call**. Court QR ingestion that stores no image.

**Current status:** **Production.**

**Evidence:**
- Shipped product with a published privacy policy at `/legalmind/privacy-policy`.
- The architecture is described concretely and consistently in `app/projects.ts` and in the internal deck.
- The stated data posture — "Trains on your data: Never", server-side PII redaction — is a verifiable structural claim rather than a marketing one.
- Usage figures: **none exist.** The internal deck marks both "queries handled" and "user satisfaction" as placeholders. Publish exactly: *"Early — no published usage figures yet."* **Do not** invent, estimate or imply scale.
- Retrieval quality measurement: **[FOUNDER CONFIRMATION REQUIRED]** — none exists. Would convert the grounding claim from architectural to proven.

**What's next (direction, not capability):** Self-hosted inference to replace the hosted API — **Planned**, explicitly described in the internal deck as an ask, not a current state. A legal-domain-adapted model — **Planned**. Neither may be described in the present tense.

**CTA:** *About LegalNib* → `/products/legalmind`. Audience line, kept as-is because it is honest and specific: *"Built for licensed advocates practising in Indian courts."*

---

## 8.5 Flayr

**One line:** An app for friend groups that carries a plan from "who's in?" all the way to the after-photo.

**The problem:** Most plans between friends don't fail because anyone changed their mind. They fail because coordinating them — who's in, where, who books, who pays, who owes what afterwards — is spread across a chat thread, a maps app, a booking site and a payment app, and the total friction exceeds the value of the evening at the moment someone has to start.

**What's being changed:** The loop is compressed into one flow. Signal your group with one tap and see who's in. Discover venues on a map. Book a table and pay in-app. Check in at the venue. Split the bill across the group. Keep the night with photos and mood tags.

**Where technology fits:** Mobile on Android and iOS, maps, payments, and QR verification. The most interesting decision is subtractive: attendance is confirmed by scanning a QR code at the venue rather than by reading the user's location. That was the harder implementation and the right one — a capability that isn't built cannot leak. **There is no preference-learning in Flayr today.** The homepage currently describes it as an "AI-powered social platform that learns your preferences"; Flayr's own page lists that under roadmap. That claim is removed.

**Current status:** **Production.** Live in Pune and Mumbai.

**Evidence:**
- Shipped on Android and iOS, with published privacy, data-deletion and safety-standards policies.
- Named third-party integrations: Razorpay for payments, Ola Maps for venue discovery — concrete and independently checkable.
- Two named live cities.
- User figures: **none published.** **[FOUNDER CONFIRMATION REQUIRED]** — publish nothing rather than an estimate.
- App-store listing links: **[FOUNDER CONFIRMATION REQUIRED]**.

**What's next (direction, not capability):** Suggestions informed by a group's preferences — **In Development**, and to be described in the future tense until it ships.

**CTA:** *About Flayr* → `/products/flayr`.

---

## 8.6 AgriInsights

**One line:** A crop advisory in development that combines satellite, soil and weather data into one plain-language recommendation.

**The problem:** Satellite imagery, soil profiles and weather forecasts exist for effectively every field in India. The farmer deciding what to plant this season has usable access to none of them. The data isn't missing; it is unreachable, in the wrong format, and mostly in the wrong language.

**What's being changed:** Three data streams are combined into one recommendation — which crop, when, and why — delivered conversationally in the farmer's own language rather than as an English-only dashboard.

**Where technology fits:** It reuses the retrieval-and-agent architecture already running in LegalNib. This is the platform argument and it is worth surfacing prominently: the same substrate redeployed into an unrelated domain is what distinguishes a company from a collection of apps.

**Current status:** **In Development.** Not available. Nothing described here works today.

**Evidence:** **None.** The product does not exist yet. Say exactly that. It must sit at reduced visual weight everywhere it appears.

**What's next:** **Remove the "Target launch: within 12 months" commitment** unless the founder explicitly wants to be publicly held to it — **[FOUNDER CONFIRMATION REQUIRED]**. A public deadline on an unbuilt product is a liability with no offsetting benefit. Also remove **"GPU-Scale Inference"** from the feature list and **"GPU Inference"** from the stack — MetaMersist runs no GPU infrastructure; the internal deck lists it as an ask.

**CTA:** *What we're building* → `/products/agriinsights`. **Remove** the current CTA "Crop advisory for the next 100M farmers. Launching within 12 months." — an unbuilt product should not carry the largest number on the website.

---

## 8.7 FarmerApp / Kisan Mitra — unresolved

A product named FarmerApp/Kisan Mitra exists outside this repository, and `next.config.ts` contains redirects for `/farmerapp`, `/farmerapp/privacy-policy` and `/farmerapp/delete-policy` — so the marketing site has *routing* for it while having no page, no mention and no sitemap entry.

Three possible resolutions, all requiring founder input — **[FOUNDER CONFIRMATION REQUIRED]**:
1. It is a distinct product and belongs in the ecosystem as **Production**, in which case the site is currently under-representing shipped work.
2. It is the same effort as Shivaar under a different name, in which case the naming must be reconciled.
3. It is deliberately not public, in which case no action — but the decision should be recorded and the orphan redirects reviewed.

---

## 8.8 Why these products belong to one company

This narrative is placed on `/products` as the page intro and, in compressed form, as the closing line of homepage section 05. It is grounded in what the repo actually shows — not in constructed storytelling.

> **Copy:**
>
> The honest version of this is not that we planned a portfolio. It's that the same problem kept appearing.
>
> Shivaar started with a farmer who couldn't see the price a broker could. LegalNib started with a corpus that anyone may read and almost nobody can traverse. Flayr started with a group of people who all wanted the same evening and couldn't assemble it. Livestock, law and Saturday night have nothing in common — except that in all three, the information required for a good decision existed and didn't arrive.
>
> Once you've built against that shape once, you recognise it faster. And the second and third time, you build it more cheaply — which is the second reason these belong together. The retrieval pipeline, the agent sequence and the redaction architecture behind LegalNib are the same components now being used to build AgriInsights. Not a similar approach: the same substrate, pointed at a different domain.
>
> That's what makes MetaMersist a company rather than a set of apps. The products are different because the systems are different. What's underneath them, and how they get chosen, isn't.

**Repo evidence this narrative rests on:**
- AgriInsights' own page states it is *"built on the same RAG and LangGraph agent pattern already running in production in LegalNib AI"* — the substrate-reuse claim is the repo's, not ours.
- The three trapped-information framings are each derived directly from the products' own problem statements in `app/projects.ts`.
- Nothing in the narrative asserts a founding intent, a chronology, or a strategic plan that cannot be evidenced. It explicitly says the pattern was recognised rather than designed — which is both more honest and more credible.

---

# 9. Founder positioning

## 9.1 Governing rules

**Never:** name any employer, client or organisation from work history · state a job title held elsewhere · use "ex-" followed by anything · claim awards, degrees, certifications, patents, publications, press or advisory roles · quantify experience with a number neither founder has personally confirmed and will stand behind · put either founder in a headline · mention either founder on any product page · imply one founder is "the real one" and the other secondary.

**Always:** translate history into **capability**, never affiliation · describe what the experience *taught*, not where it happened · keep the company as subject and the two founders as the reason to believe · prefer demonstrable proof (shipped products, real architecture) over asserted proof (years, titles) · give both founders equal visual and textual weight, distinguished by role label (**Founder** / **Co-founder**) only.

**Volume limit:** if founder content exceeds roughly 20% of total site copy, the site has become a résumé. Current allocation: one homepage section, one `/about` block, and Insights bylines — for two people, not per person. That is the ceiling.

## 9.2 Form A — Homepage version (114 words)

> MetaMersist is built by two people: **[FOUNDER CONFIRMATION REQUIRED — name]**, founder, and **[FOUNDER CONFIRMATION REQUIRED — name]**, co-founder. Between them, the experience spans years building and architecting software inside large enterprise environments — enterprise architecture, product strategy, applied AI and machine learning, financial technology, and data platforms. Environments where a wrong answer isn't a bug, it's a liability.
>
> It shows in how these products are built. Retrieve before you generate. Design the privacy in rather than write it down afterwards. Use technology where it changes the outcome and leave it out where it doesn't.
>
> MetaMersist is the move from solving these problems inside someone else's systems to building their own.

## 9.3 Form B — Full About-page version (348 words)

> ### Why we build this way
>
> Before MetaMersist, **[FOUNDER CONFIRMATION REQUIRED — founder name]** and **[FOUNDER CONFIRMATION REQUIRED — co-founder name]** spent **[FOUNDER CONFIRMATION REQUIRED — number(s)]** years building software inside large enterprise environments. Not startups — the other kind: systems with a long life, many dependencies, real consequences when they are wrong, and a great many people who need to agree before anything changes.
>
> That work spanned enterprise architecture, product strategy, applied AI and machine learning, financial technology, data platforms, and risk and governance. What it teaches is less about technology than about systems. Three things in particular.
>
> **Most problems are not technology problems.** They are problems of who knows what, and when. In a large organisation you watch decisions go wrong not because the analysis was poor but because the information needed to make it sat two systems away from the person making it. That is the same failure MetaMersist now builds against, at a different scale.
>
> **Correctness is not optional in some environments, and pretending otherwise is expensive.** In regulated and high-trust systems, a confident wrong answer is worse than no answer, because it gets acted on. That is precisely the situation an advocate is in when a drafting tool cites a precedent — which is why LegalNib retrieves before it generates and cites what it used. That is not a product feature borrowed from a competitor. It is a habit formed somewhere the alternative wasn't survivable.
>
> **Constraints designed in are cheap; constraints added later are not.** Privacy, auditability and data minimisation are architectural decisions with a short window. Taken before launch they cost almost nothing. Taken after, they become a policy document explaining why the system does something it shouldn't. Everything MetaMersist has shipped reflects that timing — redaction before the model call, QR check-in instead of location, contact details private by default.
>
> MetaMersist is what happens when you stop solving these problems inside someone else's systems and start building your own. The products are different from one another. The engineering discipline behind them is the same one, applied deliberately, by both of us.

**Resolved (2026-08-28):** MetaMersist has one founder and one co-founder; this section is written in the plural for both, at equal weight. If the co-founder's background differs meaningfully from the founder's (a different specialty, not just a different tenure), split the middle paragraphs into two short capability profiles rather than merging them into one voice — **[FOUNDER CONFIRMATION REQUIRED]** on whether that split is needed.

## 9.4 Form C — Short bios (48 words each)

> **Founder:** Founder of MetaMersist, a technology venture building products for systems where the information people need is trapped — livestock markets, legal knowledge, group coordination. Background in enterprise architecture, product strategy, applied AI and machine learning, financial technology and data platforms.

> **Co-founder:** Co-founder of MetaMersist. **[FOUNDER CONFIRMATION REQUIRED — co-founder's specific background and area of focus, in the same capability-only register as above; do not leave this as a shorter or vaguer version of the founder's bio]**.

*Use: footer, `/about` card, OG author field, `Person` structured data (one entry per founder), Insights bylines, social profile bios.*

## 9.5 Form D — Expertise categories

Displayed as plain text, not badges. Each is a capability statement naming no institution. **Each requires founder confirmation that it is accurate before it appears — [FOUNDER CONFIRMATION REQUIRED] on the list as a set.**

| Category | One-line expansion (optional, for `/about` or `/founder`) |
|---|---|
| **Enterprise Architecture** | Designing systems that have to survive their own longevity and many dependencies |
| **Product Strategy** | Deciding what to build, and — more often — what not to |
| **Applied AI & Machine Learning** | Using models where they change the outcome, and knowing where they don't |
| **Financial Technology** | Building where money moves and correctness is not negotiable |
| **Data Platforms** | Getting information from where it is to where the decision is made |
| **Risk & Governance** | Working under constraints that exist for good reasons |
| **Building for Regulated and High-Trust Environments** | Designing for the case where being wrong is a liability, not a bug |

## 9.6 Founder philosophy line

> "Most hard problems aren't hard because the technology is missing. They're hard because nobody has done the work of understanding the system well enough to know where technology actually belongs."

*Use: pull quote in the founder section, `/about`, or `/founder`. Use once — repeating it across pages turns a thought into a slogan.*

## 9.7 Company / founder boundary

| | MetaMersist | Founder |
|---|---|---|
| Owns | The thesis, the products, the method, the technology | The judgement and experience that make the method credible |
| Speaks in | "We" | "I" — and only in the founder section and Insights bylines |
| Appears on | Every page | `/about`, one homepage section, Insights bylines, structured data |
| Never | Claims a personality | Becomes the product |

## 9.8 Extended team

MetaMersist is not a two-person site. Two further roles are confirmed and should appear — on `/about`, not the homepage, so the volume limit in §9.1 holds and the homepage stays at one founder section.

| Name | Role | Status |
|---|---|---|
| **Mansi Vedpathak** | Youth Innovation Lead | Confirmed 2026-08-28 |
| **Adv. D. S. Bharati** | Legal Advisor | Confirmed 2026-08-28 |

**Capability descriptions:** **[FOUNDER CONFIRMATION REQUIRED]** for both — name and role are confirmed, but a one-line capability description (what they bring, in the same register as §9.4's founder bios — no employer names, no invented scope) has not yet been supplied. Do not publish a placeholder guess in its place; leave the description blank in the CMS/build rather than inventing one.

**Placement rule:** these two, plus the founder and co-founder, form a single "Who's Behind This" team block on `/about`, positioned after the founder narrative (§10) rather than mixed into it — the founder section stays a *story* (experience → insight → product), while the team block is a flat, equal-weight roster. Same visual register as §9's founder treatment: a **large portrait** at the same 4:5 ratio and photo brief as the founder/co-founder pair (see §9.2's photo brief — same background, framing and light for all four people), with name, role and one capability line beneath. No hierarchy implied by order beyond founder-then-co-founder-then-others; all four cards the same size — nobody's portrait is bigger because of seniority.

**Format for each entry, once descriptions are supplied:**
> **[Name]** — **[Role].** [One capability sentence — what they do for MetaMersist, not their history.]

**Do not,** per the binding rules already governing this document: attach a law firm, court, organisation or institution name to Adv. D. S. Bharati's entry; attach a school, programme or organisation name to Mansi Vedpathak's entry; imply either role is full-time, executive, or equity-holding unless the founder confirms that framing separately.

---

# 10. About page

## 10.1 Purpose and non-duplication rule

`/about` is where a reader who is already interested goes for depth. It must not repeat the homepage verbatim. **Rule: the homepage states, `/about` explains.** Where a homepage section makes a claim in three sentences, `/about` gives the reasoning, the history and the exception in three paragraphs.

Currently there is no About page at all — the nav's "About Us" resolves to `#about`, a technology blurb headed *"Built on AI, 🧠⚡🔬 not just software."* Creating this page is a P1 item.

## 10.2 Information architecture

| # | Block | Question answered | Relationship to homepage |
|---|---|---|---|
| A1 | **What MetaMersist is** | What is this company? | Expands §02 — includes the internal thesis in full, which the homepage never states |
| A2 | **Why it exists** | What did we see that made this worth doing? | Expands §03 — origin of the pattern, not a repeat of the examples |
| A3 | **The founder** | Who is behind it, and why does that matter? | New material — Form B (§9.3), roughly 3× the homepage version |
| A4 | **How we think** | What do we believe about building? | New material — the principles behind §07, stated as beliefs |
| A5 | **The method** | How does a problem become a product? | Same seven steps as §04, but each with a worked example |
| A6 | **What we've built** | What exists today? | Compressed — three lines and a link to `/products`. Deliberately thinner than the homepage |
| A7 | **How we build** | What's the technical posture? | Compressed — links to `/technology` |
| A8 | **Principles** | What are the rules we hold ourselves to? | New material — the most quotable block on the site |
| A9 | **Where this goes** | What is this becoming? | Expands §09 |
| A10 | **Get in touch** | What now? | Same as §10 |

## 10.3 Draft copy for the blocks unique to `/about`

**A1 — What MetaMersist is** (this is the one place the internal thesis is stated publicly, because the reader has earned the abstraction by clicking through):

> **Heading: What we are**
>
> MetaMersist is a problem-led technology venture. We identify systems where decision-critical information, expertise or access is trapped — behind friction, behind an intermediary, or behind complexity — and we build technology that unlocks it.
>
> That sentence is the whole company. Everything else is an application of it.
>
> We are small, founder-backed, based in India, and we build our own products rather than build to order for others. Three are live. One is in development. The industries they sit in are unrelated, which is a feature of the approach rather than a lack of focus: the thing we specialise in isn't an industry, it's a shape of problem.

**A2 — Why it exists:**

> **Heading: Why this company exists**
>
> The pattern wasn't discovered. It was noticed repeatedly until it became impossible to ignore.
>
> Spend enough time inside large systems and you watch good decisions fail for a reason that has nothing to do with the decision. The person who had to choose didn't have what they needed. Somebody had it. It was two systems away, or in a format they couldn't use, or held by someone whose interest was in not sharing it. The analysis wasn't wrong; the inputs never arrived.
>
> That is not an enterprise phenomenon. It is the same thing happening to a farmer taking a broker's word for the price, an advocate spending an evening searching for the judgement that decides a matter, and four friends who all wanted the same Saturday and never assembled it.
>
> The technology needed to close most of these gaps is not exotic and is not new. It is mostly pointed at the markets that are easiest to serve. MetaMersist exists to point it at the others.

**A4 — How we think:**

> **Heading: What we believe about building**
>
> **Start with the system, not the software.** The interesting question is never "what could we build here" — it's "what specifically is going wrong, for whom, and what do they not know." Software is the last step, not the first.
>
> **Technology should have to justify itself.** Every technical component adds cost, failure modes and surface area, and the user pays for all three. If a marketplace solves the problem, ship a marketplace. Shivaar has no model in it, and it works.
>
> **A confident wrong answer is worse than no answer.** Where being wrong has consequences, the output has to be checkable. That is why LegalNib retrieves before it generates and cites what it used.
>
> **The safest data is the data you never collected.** Data minimisation is a design decision with an expiry date — taken before launch, it's free. Flayr uses a QR scan instead of location because that decision was made while it was still cheap.
>
> **Build for the hardest case first.** An inexpensive phone, a weak connection, a language that isn't English, a user with no patience for a bad interface. Designing for that as the default improves everything upstream of it.
>
> **Say what stage things are at.** Every capability is Production, In Development, Research or Planned, and we label it. Describing a plan in the present tense borrows credibility we then have to repay.

**A8 — Principles** (the site's most quotable block; keep it exactly this length):

> 1. State the problem before the solution.
> 2. Label the stage, every time, everywhere.
> 3. Publish no number we cannot define and source.
> 4. Ground the answer, and cite it.
> 5. Collect only what the job requires.
> 6. Build for the worst conditions, not the best.
> 7. Remove a step before adding a feature.
> 8. Say what we don't have yet.

## 10.4 About page metadata

- **Title:** `About MetaMersist — a problem-led technology venture`
- **Meta description:** `MetaMersist identifies systems where the information, expertise or access people need is trapped — and builds technology that unlocks it. Our method, our principles, and the experience behind the engineering.`
- **Structured data:** `Organization` and `Person` (founder). **No `alumniOf`, no `award`, no `worksFor` referencing any prior organisation.**

---

# 11. Products page

## 11.1 Purpose

Make the platform argument visible in a single view: four products, four industries, one method, honestly staged. `/products` currently does not exist — the nav's "Solutions" is an anchor to a card grid on `/`.

## 11.2 Information architecture

| # | Block | Contents |
|---|---|---|
| P1 | **Page intro** | The §8.8 narrative — why these belong to one company |
| P2 | **Stage legend** | The five status labels defined in plain language, before any product appears |
| P3 | **Production** | Shivaar · LegalNib · Flayr — full weight |
| P4 | **In Development** | AgriInsights — visibly subordinate |
| P5 | **Research** | Named questions, no product names — see §12.4 |
| P6 | **Planned** | Self-hosted inference · domain-adapted legal model |
| P7 | **The shared foundation** | The substrate that spans them — links to `/technology` |
| P8 | **Close** | *Working on a problem that fits this pattern?* → `/contact` |

## 11.3 P2 — Stage legend, draft copy

> **How to read this page**
>
> Everything below carries one of five labels, and we use them literally.
>
> **Production** — shipped, publicly available, in use by real people today.
> **Beta** — shipped to a limited group, not generally available. *Nothing is currently at this stage.*
> **In Development** — actively being built. Not available to anyone outside the team. Nothing described under this label works yet.
> **Research** — a question we're investigating. It may never become a product.
> **Planned** — intended, not started.
>
> We label things this way because the alternative — describing a plan in the present tense — is the most common way a technology company spends credibility it hasn't earned.

## 11.4 P3–P4 — Product entries

Each uses the §8.2 seven-field format, rendered in this order: **stage chip · name · one line · the problem · what's being changed · where technology fits · evidence · what's next · link to the full page.**

Visual separation between tiers is mandatory and must be unmistakable: Production entries at full width and full contrast; a labelled divider; In Development at reduced scale and contrast. **The visual demotion is a content decision, not a styling one.**

## 11.5 P7 — The shared foundation, draft copy

> **What runs underneath**
>
> Three of these products look nothing like each other. Underneath, more is shared than the surfaces suggest.
>
> The retrieval pipeline, the four-stage agent sequence and the server-side redaction layer built for LegalNib are the same components being used to build AgriInsights — a completely different domain, the same substrate. The privacy posture is shared by construction rather than by policy: minimise what's collected, strip what's sensitive before it travels, keep the user in control of their own exposure. And the delivery assumptions are the same everywhere: an inexpensive phone, a weak connection, and a user who owes us no patience.
>
> That's the part that compounds. Each product is cheaper than the one before it.
>
> → *How we build* → `/technology`

## 11.6 Products page metadata

- **Title:** `Products — MetaMersist`
- **Meta description:** `Shivaar, LegalNib and Flayr are live; AgriInsights is in development. Four products, four systems where information was trapped, one method — with the stage of each stated plainly.`

---

# 12. Technology strategy

## 12.1 Decision: **yes, build a dedicated `/technology` page**

**Reasoning:**

1. **The technology story is the credibility story, and it doesn't fit in a homepage section.** The grounded-retrieval architecture, the redaction boundary and the agent sequence are the most defensible material MetaMersist has. Homepage §06 can carry four decisions; it cannot carry the diagram, the honest capability matrix and the stage disclosures without becoming the whole page.
2. **It is the only page that can hold the full stage matrix.** The single most credibility-positive thing this company can publish is a table showing exactly what is Production and what is Planned. That table is too detailed for the homepage and too important to omit.
3. **It is where the platform argument becomes concrete.** "The same substrate, redeployed" is an assertion on `/products` and a demonstrable fact on `/technology`.
4. **It serves a distinct audience** — engineers, technical partners, enterprise evaluators — who arrive wanting depth and currently find a six-icon chip grid, half of which is inaccurate.
5. **It gives the removals somewhere to go.** Deleting the GPU and inference-latency claims leaves a gap. A page that explains the actual architecture fills it with something better and true.

**Counter-argument considered and rejected:** a small company with one AI-native product may not have enough material for a technology page. But the capability matrix below is substantial precisely *because* it includes honest negatives, and a page whose distinguishing feature is candour about its own limits is more valuable than one padded with claims.

## 12.2 `/technology` information architecture

| # | Block | Contents |
|---|---|---|
| T1 | **Intro** | What we mean by technology, and the rule that it must justify itself |
| T2 | **The core architecture** | The grounded-retrieval diagram with the redaction boundary drawn |
| T3 | **Capability matrix** | Every capability, by stage — §12.3 |
| T4 | **Decisions and trade-offs** | Longer versions of the four decisions in homepage §06 |
| T5 | **What we don't run** | Explicit negatives — §12.5 |
| T6 | **Where each capability is used** | Capability → product mapping |
| T7 | **Close** | → `/products` and `/contact` |

## 12.3 T3 — Capability matrix

Each entry: **what it is · why it matters · where it's used · stage.** Only capabilities evidenced in the repo or the deck are retained.

### Production

**Retrieval and grounding**
*What it is:* A pipeline that searches the Indian legal corpus for the statutes and judgements relevant to a specific matter, and constrains the draft to what it found.
*Why it matters:* A model asked a legal question produces a confident answer whether or not it has grounds for one. Grounding the output in retrieved sources — and citing them — makes the result checkable rather than merely plausible.
*Where it's used:* LegalNib. Being reused in AgriInsights.
*Stage:* **Production.**

**Agent orchestration**
*What it is:* Multi-step reasoning run as explicit stages — query rewrite, retrieval, synthesis, citation — using LangGraph, rather than as a single model call.
*Why it matters:* Explicit stages can be inspected, measured and improved individually. A single opaque call can only be replaced wholesale.
*Where it's used:* LegalNib. Being reused in AgriInsights.
*Stage:* **Production.**

**Privacy and data minimisation architecture**
*What it is:* Server-side replacement of personal identifiers with placeholder tokens before any model call; deletion of dictated audio after transcription; QR-based attendance verification instead of location; seller contact details withheld until shared.
*Why it matters:* These are structural properties rather than policy statements. A capability that is not built cannot be leaked, subpoenaed or repurposed.
*Where it's used:* LegalNib (redaction, audio deletion), Flayr (QR instead of GPS), Shivaar (contact privacy).
*Stage:* **Production.**

**Mobile delivery**
*What it is:* Native Android and iOS applications built for inexpensive devices and unreliable connections.
*Why it matters:* Our users are not on the best hardware or the best network. Designing for the worst case as the default is what makes these products usable at all.
*Where it's used:* Shivaar (Android), Flayr (Android and iOS).
*Stage:* **Production.**

**Transactional and real-time systems**
*What it is:* Marketplace listings and discovery, location-aware search, venue bookings, payments via Razorpay, QR verification, notifications.
*Why it matters:* These are systems where being approximately right is the same as being wrong. A booking either exists or it doesn't; a payment either settled or it didn't.
*Where it's used:* Shivaar (marketplace, discovery), Flayr (bookings, payments, check-in, bill splits).
*Stage:* **Production.**

**Vernacular delivery**
*What it is:* Products presented in the user's own language rather than English only.
*Why it matters:* A recommendation in a language the reader doesn't use is not a recommendation.
*Where it's used:* Shivaar (listing creation "in your language"); planned as central to AgriInsights.
*Stage:* **Production in intent — [FOUNDER CONFIRMATION REQUIRED] on which languages are actually shipped, per product.** Do not publish a language list until confirmed.

**Speech and document intake**
*What it is:* Speech-to-text for dictated case facts (Sarvam AI), with raw audio deleted after transcription; eCourt QR scanning that pulls case data without storing the image.
*Why it matters:* The fastest way to get information into a system is the way the user already communicates. The deletion and non-storage are what make that acceptable.
*Where it's used:* LegalNib.
*Stage:* **Production.**

### In Development

**Computer vision** — Livestock health screening from photographs, for Shivaar. Matters because a farmer noticing a health problem earlier changes what the animal is worth and what the treatment costs. **In Development.** *Currently claimed as a live capability in the homepage technology grid — this is incorrect and must be removed.*

**Predictive intelligence** — Price forecasting for Shivaar, to help sellers time the market. Matters because timing is one of the few levers a smallholder actually controls. **In Development.**

**Multi-source data systems** — Combining satellite imagery, soil profiles and weather data into one advisory, for AgriInsights. Matters because the data exists and the fusion is the missing step. **In Development.**

### Research

**Preference-informed suggestions** — For Flayr. **Research / In Development** — **[FOUNDER CONFIRMATION REQUIRED]** on which. Must not be described as live under any circumstances; the current homepage does exactly that.

**Retrieval quality measurement** — Measuring whether grounded outputs are actually better, and by how much. **Research.** Not started; would convert the grounding claim from architectural to proven.

### Planned

**Self-hosted inference** — Moving generation from a hosted model API to models we run. Would lower per-query cost and keep sensitive data on infrastructure we control. **Planned.** The internal deck describes this as a future ask. It is not running today.

**Domain-adapted legal model** — Adapting a model on Indian statutes and judgements for higher precision than a general-purpose model. **Planned.** Not started.

## 12.4 Automation, cloud, security — assessed and mostly withheld

The Stage 2 brief lists automation, cloud infrastructure and security/privacy as candidate capability categories. Assessment against actual repo evidence:

| Candidate | Evidence in repo | Decision |
|---|---|---|
| **Automation** | No workflow-automation product or capability is described anywhere | **Omit.** Would be a claim without a referent |
| **Cloud infrastructure** | Products are shipped and running, so infrastructure exists, but nothing describes it | **Omit as a capability** — [FOUNDER CONFIRMATION REQUIRED] before any hosting or infrastructure claim. Do not write "cloud-native", "scalable infrastructure" or similar |
| **Security** | Redaction, audio deletion, non-storage, contact privacy, secure auth | **Retain, folded into the privacy entry.** Do not make a standalone security-posture claim — there is no evidenced certification, audit or programme, and an unbacked security claim is the most damaging kind |
| **Real-time** | Bookings, payments, notifications, QR verification | **Retain**, inside "Transactional and real-time systems" |
| **Applied AI / agents / retrieval / CV / predictive** | Covered above with correct stages | **Retain with stages** |

## 12.5 T5 — "What we don't run", draft copy

> **What we don't run**
>
> It's worth being explicit, because a lot of this is claimed loosely across our industry.
>
> We do not operate GPU infrastructure. LegalNib's generation runs on a hosted model API today. Self-hosted inference is something we intend to do; it is not something we do.
>
> We have not fine-tuned a model. A legal-domain adapted model is planned and not started.
>
> We publish no inference-latency figure, because we have not measured one in a way we'd be willing to defend.
>
> We do not train on customer data.
>
> When any of these change, this section changes. Not before.

## 12.6 `/technology` metadata

- **Title:** `How we build — MetaMersist`
- **Meta description:** `Retrieval before generation, with citations. Personal data stripped before the model call. Attendance verified by QR instead of location. The architecture behind MetaMersist's products — and an honest account of what we don't run yet.`

---

# 13. Founder page recommendation

## 13.1 Decision: **no dedicated `/founder` page — not now**

**Reasoning:**

1. **Volume.** The founder material that can honestly be written today is roughly 340 words (Form B). A page built around 340 words is a thin page, and a thin page about a person on a company site reads as a résumé — one of the eleven explicit failure modes.
2. **Hierarchy.** A top-level `/founder` route makes the founder a peer of the company's products and technology in the site's own structure. The positioning requires the founder to be *subordinate* — the reason to believe, not a destination.
3. **Duplication.** With the About page carrying Form B in full, a `/founder` page would either repeat it or pad it with the exact material that is forbidden — career history, employers, titles.
4. **Verification.** §19 blocks the founder's identity, the years figure, the capability list, and — critically — whether MetaMersist has one founder or two. Creating a page whose entire content is gated is premature.
5. **The About page already does this job well.** Block A3 gives founder depth in a context where the company remains the subject.

**Therefore:** founder content lives at `/about#founder`, with the homepage section linking to that anchor. `/founder` may redirect there if the URL is wanted for sharing.

## 13.2 When to revisit

Create a dedicated founder page when **two or more** of these become true:

- The founder is publishing regularly on `/insights` and needs an author page with a body of work behind it.
- The founder speaks publicly, and a canonical bio-and-links page becomes a practical need.
- There is 800+ words of honest, non-repetitive founder content — which realistically requires a "what I learned" essay rather than a biography.
- The company has hired, so `/about` carries a team section and the founder's individual depth needs its own home.

## 13.3 Proposed IA, for when it is created

Structure it as **essay, not biography**. The distinction is what keeps it from being a résumé.

| # | Section | Draft heading | Content rule |
|---|---|---|---|
| F1 | Who I am | *Who I am* | Name, "Founder, MetaMersist", one line on what the company does. Under 60 words. **No employer names, no titles held elsewhere.** |
| F2 | What I learned | *What years inside large systems taught me* | Lessons, never places. Environments described by their *properties* — long-lived, regulated, high-consequence — never their identity. This is the longest section |
| F3 | Why I started building | *Why I started building my own* | The move from solving problems inside someone else's system to owning the system. No grievance narrative, no "I saw an opportunity" cliché |
| F4 | How I think about technology | *How I think about technology* | The philosophy line (§9.6) plus the "technology must justify itself" argument, in first person |
| F5 | What I'm building now | *What I'm building now* | Three live products and one in development, three lines each, honest stages, links to product pages |
| F6 | What comes next | *What comes next* | Direction only. No product count, no dates, no targets |
| F7 | Writing | *Writing* | Insights posts by the founder — the reason this page eventually earns its existence |
| F8 | Contact | *Get in touch* | One link |

**Absolute constraints for this page, restated because it is the highest-risk page on the site:** no employer name · no client name · no job title held elsewhere · no "ex-" anything · no award, degree, certification, patent or publication · no unverified year count · no logo of any kind, anywhere on the page.

---

# 14. Insights strategy

## 14.1 Purpose

For a founder-backed venture with limited publishable traction, **depth of thinking substitutes for scale of proof**. Insights is the cheapest durable credibility instrument available, and it is the only one that improves with age.

**Ship rule:** `/insights` does not appear in the navigation until three substantial pieces are published. An empty or thin Insights section makes a company look smaller, not larger.

## 14.2 Four formats

| Format | What it is | Why it works | Cadence |
|---|---|---|---|
| **Problem essays** | The anatomy of one broken system, taken seriously | Establishes the thesis; genuinely search-visible; the only format that attracts readers who aren't already looking for us | Monthly |
| **Engineering notes** | One real decision, its trade-offs, and what it cost | Publishing the *reasoning* is what proves depth. Anyone can name a technology; almost nobody explains why they rejected the alternative | Monthly |
| **Build logs** | Short, dated, honest. What shipped, what broke, what changed | Makes step 06 of the method — learn from reality — visible rather than asserted | Fortnightly, short |
| **Founder perspective** | On method and judgement | Sparingly. Never on career history | Quarterly at most |

## 14.3 Specific topics — tied to this company, not generic

These are concrete enough to write and specific enough that no other company could publish them unchanged. **Nothing here may assert an outcome or a metric that §19 has not cleared.**

**Problem essays**
1. *How a livestock price actually travels* — the route market information takes from a sale to the next seller, and where the broker's margin lives in that route.
2. *The corpus is public. The traversal is the expense.* — why open legal records don't produce open legal access.
3. *Information asymmetry isn't a market failure, it's a business model* — the intermediary's incentive to keep the gap open, and what that means for anyone trying to close it.
4. *Why plans die in group chats* — coordination cost as the actual reason things don't happen, and what removing a step is worth compared to adding a feature.
5. *Fragmentation is a tax on good decisions* — when a decision needs three sources in three formats, the adequate decision wins by default.
6. *The data exists for every field in India. So what?* — availability versus reachability in agricultural data.

**Engineering notes**
7. *Why we retrieve before we generate* — grounding as a constraint on what the system is permitted to say, not as a quality improvement.
8. *Why PII redaction sits server-side, before the model call* — where the boundary goes, why that location and not another, and what it costs.
9. *We chose a QR scan over location tracking. Here's the trade-off we made.* — privacy by omission, with the honest account of what was given up.
10. *Four stages instead of one call* — why explicit agent sequencing is worth the complexity, and when it isn't.
11. *Building for the worst phone on the worst connection* — the constraints, and how designing for them improved everything upstream.
12. *Shivaar has no model in it* — the case for shipping a marketplace when a marketplace is the answer, and how to tell.
13. *Citations as an interface problem* — a cited draft is only useful if checking the citation is easy.

**Product architecture and building**
14. *The same substrate, a different domain* — reusing a retrieval-and-agent architecture across two unrelated industries, and where the reuse actually stopped.
15. *Building products in a fragmented ecosystem* — many payment rails, many map providers, many languages, and how those choices constrain product design.
16. *Choosing what not to build* — the discipline behind step 04 of the method.
17. *Labelling the stage* — why a public Production/In Development/Planned taxonomy changed how we write about our own work.

**Responsible technology**
18. *Privacy is a timing problem* — the short window in which data minimisation is free.
19. *What a model should not be allowed to say* — designing constraints rather than trusting outputs.
20. *Building AI products responsibly when nobody is checking* — the decisions that only the builder knows were made.

**Rural and vernacular technology**
21. *Vernacular is not translation* — what an advisory in the user's own language actually requires.
22. *Designing for a user who owes you no patience.*

**Founder perspective (sparing)**
23. *What large systems teach you about small products* — capability and lesson only; no employer, no title, no anecdote that identifies an organisation.
24. *The move from solving problems inside a system to owning one.*

## 14.4 Governance

- **Never publish to fill a schedule.** One substantial piece a month beats four thin ones, and an empty month is not a failure.
- **Every post is checked against the same eight content-quality tests** as site copy.
- **No post may make a claim that §19 has not cleared** — the blog is not a route around the verification register.
- **Founder posts carry a byline and the short bio (Form C).** Company posts carry no byline.
- **Every post links to at most one product**, and only where genuinely relevant. An essay that is a product advertisement fails on its own terms.

## 14.5 Insights metadata

- **Title:** `Insights — MetaMersist`
- **Meta description:** `Essays on systems that don't work well enough, and notes on the engineering decisions behind our products — grounding, privacy, and choosing what not to build.`

---

# 15. Navigation

## 15.1 Primary navigation

**Products · Technology · About**
Single quiet action: **Contact**

Three destinations and one action. Rationale:

- **Products** replaces "Solutions" — "Solutions" is consulting vocabulary and doesn't describe what these are.
- **Technology** is where the credibility lives and deserves a top-level slot.
- **About** finally resolves to an actual About page rather than a technology blurb.
- **Contact** is the only action, styled as a quiet link or an outline button — never a filled primary button labelled "Get Started".
- **Insights** is added as a fourth item **only when three pieces are published.**

**Retired:** "Get Started" (promises a signup that doesn't exist) · "Book a Demo" (opens an email client) · "Sign In" (there is nothing to sign into on this site).

## 15.2 Footer / secondary navigation

| Column | Links |
|---|---|
| **Products** | Shivaar · LegalNib · Flayr · AgriInsights *(In Development)* |
| **Company** | About · Technology · Insights *(when live)* · Contact |
| **Legal** | Shivaar Privacy · Shivaar Data Deletion · LegalNib Privacy · Flayr Privacy · Flayr Data Deletion · **Flayr Safety Standards** · **AgriInsights Privacy** *(see below)* |
| **Contact** | `support@metamersist.com` · `+91 8087080072` · LinkedIn *(verify)* · X *(verify)* |

**Footer fixes required — all identified in Stage 1:**
- `/flayr/safety-standards` is in the sitemap but linked from nowhere. Link it.
- AgriInsights has no privacy policy link — either add the policy or omit the product from the Legal column entirely rather than leaving a gap.
- "Data Deletion" currently points only at Shivaar's; label per product.
- Two overlapping copyright lines are printed; keep one.
- Social URLs (`linkedin.com/company/metamersist`, `twitter.com/metamersist`) are unverified — **[FOUNDER CONFIRMATION REQUIRED]**. A dead social link is a credibility leak; omit rather than guess.
- **Naming:** the site uses "MetaMersist Technologies" in the logo lockup, "MetaMersist" in the wordmark, and "MetaMersist Technologies Pvt. Ltd." in the footer. Standardise: **"MetaMersist"** everywhere in body copy and navigation; **"MetaMersist Technologies Pvt. Ltd."** only in the legal line and policy pages.

**Footer tagline:** replace *"AI that creates impact."* with:
> Technology for systems where the information people need is trapped.

**Copyright line:** `© 2026 MetaMersist Technologies Pvt. Ltd.` — remove "Made with purpose", which is NGO register.

## 15.3 CTAs

| Rank | Label | Destination | Where it appears | Why |
|---|---|---|---|---|
| **Primary** | *See what we've built* | `/products` | Hero, homepage §05, homepage §10 | The most valuable thing a first-time visitor can do is see that real products exist |
| **Secondary** | *Start a conversation* | `/contact` | Nav, homepage §10, page footers | Honest about what happens next — a person reads it. No demo is promised because no demo exists |

**Supporting inline links** (text, never buttons): *How we work* → `/#method` · *How we build* → `/technology` · *Read more* → `/about#founder`.

**Do not use** until the underlying thing exists: "Get Started" · "Book a Demo" · "Request Access" · "Try it free" · "Partner with us" — the last is **[FOUNDER CONFIRMATION REQUIRED]**: it may be reinstated if partnership is a real intake path the founder wants to run.

## 15.4 URL structure

Recommended: `/products/shivaar`, `/products/legalmind`, `/products/flayr`, `/products/agriinsights`.

**Migration caveat:** moving from the current flat `/shivaar` requires 301 redirects and updates to app-store listings and policy URLs already submitted to stores. If that cost is unwelcome, **keeping the flat product URLs is acceptable** — the IA benefit is real but secondary to everything else in this document. Policy pages should move under `/legal/*` in either case.

---

# 16. SEO

## 16.1 Homepage

- **Title:** `MetaMersist — technology for systems where information is trapped`
- **Meta description:** `MetaMersist is a founder-backed technology venture. We find systems where the information, expertise or access people need is trapped behind friction, intermediaries or complexity — and build products that unlock it. Shivaar, LegalNib and Flayr are live.`
- **Primary keyword / theme:** *technology venture India* — supported by *product company India*, *founder-led technology company*, *problem-led product development*.
- **H1:** the hero headline.

**On dropping "AI-Powered AgriTech & LegalTech Platform":** the brief asks whether there is a compelling reason to keep it. There is not, and there are three reasons to drop it. (1) **It is already inaccurate** — Flayr, a Production product in two cities, is neither AgriTech nor LegalTech, so the title tag misdescribes a third of the shipped portfolio today. (2) **It has a short life** — the positioning was chosen specifically so that a product in a fifth industry requires no repositioning; a vertical-locked title breaks that on the next launch. (3) **The terms are contested and low-intent** — "AgriTech AI" and "LegalTech AI" are crowded head terms where a small company will not rank, whereas the specific long-tail terms below are winnable and attract readers who want what actually exists. The vertical terms are not lost: they are recovered on the product pages, where they are both accurate and better-matched to intent.

## 16.2 About

- **Title:** `About MetaMersist — a problem-led technology venture`
- **Meta description:** `MetaMersist identifies systems where the information, expertise or access people need is trapped — and builds technology that unlocks it. Our method, our principles, and the experience behind the engineering.`
- **Primary keyword / theme:** *problem-led technology company* / *founder-led product venture India*

## 16.3 Products

- **Title:** `Products — MetaMersist`
- **Meta description:** `Shivaar, LegalNib and Flayr are live; AgriInsights is in development. Four products, four systems where information was trapped, one method — with the stage of each stated plainly.`
- **Primary keyword / theme:** *MetaMersist products*

## 16.4 Technology

- **Title:** `How we build — MetaMersist`
- **Meta description:** `Retrieval before generation, with citations. Personal data stripped before the model call. Attendance verified by QR instead of location. The architecture behind our products — and an honest account of what we don't run yet.`
- **Primary keyword / theme:** *retrieval-augmented generation architecture* / *privacy-first AI architecture*

## 16.5 Shivaar

- **Title:** `Shivaar — a direct livestock marketplace for farmers`
- **Meta description:** `Shivaar connects livestock buyers and sellers directly across Maharashtra — no brokers, visible pricing, discovery by proximity, and contact details kept private until you choose to share them.`
- **Primary keyword / theme:** *livestock marketplace app India* / *sell livestock directly Maharashtra*
- **Note:** remove "AI-powered features on the roadmap" from the meta description. A meta description is not the place to advertise something that doesn't exist.

## 16.6 LegalNib

- **Title:** `LegalNib — legal drafting grounded in the Indian legal corpus`
- **Meta description:** `LegalNib retrieves the relevant statutes and judgements first, then drafts — with citations, so you can check the source. Personal details are redacted before any model call. Built for advocates practising in Indian courts.`
- **Primary keyword / theme:** *legal drafting software India* / *citation-backed legal research India*

## 16.7 Flayr

- **Title:** `Flayr — plans for friend groups, from signal to split`
- **Meta description:** `Flayr takes a night out from "who's in?" to the after-photo — signals, venue discovery, bookings, payments, QR check-in and bill splits. Live in Pune and Mumbai. No GPS tracking.`
- **Primary keyword / theme:** *group meetup planning app India* / *nightlife booking app Pune Mumbai*

## 16.8 AgriInsights

- **Title:** `AgriInsights — crop advisory in development — MetaMersist`
- **Meta description:** `AgriInsights is in development. It will combine satellite imagery, soil profiles and weather data into one plain-language crop recommendation, in the farmer's own language. Not yet available.`
- **Primary keyword / theme:** *crop advisory India* — **with "in development" in the title, deliberately**, so that the SERP snippet cannot mislead someone searching for a product they can use.

## 16.9 Technical SEO

| Item | Action |
|---|---|
| `keywords` meta array | **Delete.** Thirteen keywords including "PyTorch" and "NLP" carry no ranking value and signal dated practice to anyone who inspects |
| `Organization` JSON-LD | Add on `/` — name, legalName, url, logo, contactPoint, sameAs (**verified socials only**), foundingDate **[FOUNDER CONFIRMATION REQUIRED]** |
| `Person` JSON-LD | Add on `/about` — name, jobTitle "Founder", worksFor MetaMersist. **No `alumniOf`. No `award`.** Gated on §19 |
| `SoftwareApplication` JSON-LD | Add on each Production product page. `aggregateRating` **only** if genuine store ratings exist |
| `WebSite` + `SearchAction` | Add once `/insights` exists |
| `BreadcrumbList` | Add on product pages |
| `alternates.canonical` | Add per page — currently absent |
| Sitemap | Extend as pages land; add `lastModified` |
| 301 redirects | Required if product URLs move under `/products/*` |

---

# 17. Social / OpenGraph

## 17.1 Current state

`openGraph` in `layout.tsx` sets title, description, type, locale and siteName but **no `images`**, while `twitter.card` is `summary_large_image` — so every share of this site currently renders a blank card. This is the single highest-leverage technical fix available.

## 17.2 Homepage

- **OG title:** `MetaMersist — technology for systems where information is trapped`
- **OG description:** `We find systems where the information, expertise or access people need is trapped behind friction, intermediaries or complexity — and build products that unlock it.`
- **Visual concept:** Type-only card. Off-white ground, the sentence *"The information you need already exists. It just doesn't reach you."* set large in the headline face, left-aligned, with the MetaMersist wordmark small in the lower-left and a single hairline rule in the accent colour. No product screenshots, no logos, no stock imagery, no faces.

## 17.3 About

- **OG title:** `About MetaMersist`
- **OG description:** `A problem-led technology venture. Our method, our principles, and the experience behind the engineering.`
- **Visual concept:** The seven-step method loop diagram, monochrome, on the page ground, with the page title beneath it. The diagram is the most distinctive owned visual the company has; using it as an OG image makes it recognisable before anyone reads a word.

## 17.4 Products

- **OG title:** `What MetaMersist has built`
- **OG description:** `Shivaar, LegalNib and Flayr are live. AgriInsights is in development. Four systems where information was trapped, one method.`
- **Visual concept:** Four product names stacked as a typographic list, each with its stage label set small in monospace beside it. The stage labels being visible in the share card is itself the brand statement.

## 17.5 Technology

- **OG title:** `How MetaMersist builds`
- **OG description:** `Retrieve before you generate, and cite it. Strip personal data before the model call. Verify with a QR scan instead of a location. Plus an honest account of what we don't run yet.`
- **Visual concept:** A cropped detail of the grounded-retrieval architecture diagram, showing the labelled redaction boundary. A technical drawing in a social feed reads as substance in a stream of gradients.

## 17.6 Product pages

Each keeps its own OG title and description, matching §16.5–16.8 exactly.
**Visual concept:** one real product screenshot on a plain device frame, on the brand ground, with the product name and stage label set beside it. Until screenshots exist, use the type-only template with the product name and its one-line description — never a stock photograph.

## 17.7 Standards

- One 1200×630 image per page. Consistent grid: wordmark bottom-left, generous margins, one accent colour, no gradients, no photography, no 3D, no glow.
- Text on OG images must be legible at thumbnail scale — roughly 12 words maximum.
- **The stage label appears on every product OG image.** If the card is the only thing someone sees, it must still be accurate.
- Add `twitter.site` and `twitter.creator` **only after** the handles are verified — **[FOUNDER CONFIRMATION REQUIRED]**.

---

# 18. Keep/Rewrite/Remove matrix

Covers every major element on the current homepage plus the site-wide elements the brief names explicitly.

## 18.1 Hero

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Badge: "Now Live — LegalNib AI · RAG · LangGraph Agents · AgriAI" | **Remove** | Lists an in-development product ("AgriAI") alongside live ones with no stage distinction; reads as a stack list | Eyebrow: `Technology venture · Three products live · India` |
| Headline: "AI that transforms" | **Remove** | Fails the substitution rule completely — delete "AI" and nothing remains. Makes AI the subject of the company | `The information you need already exists. It just doesn't reach you.` |
| Rotating words: Agriculture. / Legal Access. / Communities. / Rural India. | **Remove** | Cycling four identities signals uncertainty about your own; anchors the company to current verticals | Nothing. A single fixed headline |
| Subheading: "LLM-powered AI platforms for agriculture and legal access…" | **Rewrite** | Boxes the company into two verticals a third live product already breaks; "built to scale across India" is an unbacked claim | §6 §01 subheadline |
| CTA "Explore Solutions" → `#solutions` | **Rewrite** | "Solutions" is consulting vocabulary; the anchor is a scroll, not a destination | *See what we've built* → `/products` |
| CTA "Contact Us" → `#contact` | **Rewrite** | Resolves to a section, not a contact route | *How we work* → `/#method`; contact becomes the secondary CTA at §10 |
| **Metric: "AI Models Live — 6+"** | **REMOVE** | **Unsupported and self-contradicting.** The rendered mockup immediately below hardcodes "3 models"; four products exist, of which one is AI-native | Nothing. No metric row until §19 clears figures |
| **Metric: "Avg Inference — <500ms"** | **REMOVE** | **Unsupported.** No measurement exists anywhere in the repo or the deck | Nothing |
| **Metric: "GPU-Trained — 100%"** | **REMOVE** | **Contradicted by the project's own documentation.** The internal deck states inference runs on a hosted API and that GPU/NIM is a future ask. MetaMersist runs no GPU infrastructure | Nothing |
| Metric: "Active Users — 2.4K+" | **Remove pending verification** | Repeated in five places with no stated definition or date. **[FOUNDER CONFIRMATION REQUIRED]** | Nothing until defined, dated and sourced |
| Dashboard mockup ("MetaMersist AI Platform", "GPU-accelerated models", macOS traffic lights) | **Remove** | Depicts a product that does not exist | Typography only; optionally one abstract system diagram |
| **Pill: "GPU inference active"** | **REMOVE** | **Contradicted by the project's own documentation.** No GPU inference runs | Nothing |

## 18.2 FeatureIntro — the current "About Us" destination

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Headline "Built on AI, 🧠⚡🔬 not just software." | **Remove** | Meaningless distinction — AI *is* software. Emoji inside an `<h2>`. And it is where "About Us" lands, so a visitor asking who the company is learns nothing | New §02 "What MetaMersist Is" |
| Three AI capability lines | **Rewrite** | Accurate in substance but framed as AI capability rather than user consequence | Folded into §06 "How We Build", reframed as decisions with consequences |
| `#about` anchor destination | **Rewrite** | Points at a technology blurb | Points at `/about` |

## 18.3 Products section

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Badge "Our AI Products" | **Remove** | Three of four are not AI products. Shivaar's own card says AI features are on the roadmap | Section heading `Three products live. One in development.` |
| Title "AI Built for Real Problems" | **Rewrite** | Barely survives the substitution rule; asserts the problems are real rather than showing it | The §05 heading and intro |
| Description "From farm to courtroom, our GPU-accelerated models solve the problems traditional software can't." | **Remove** | Contains an unsupported GPU claim, an unsupportable capability claim, and agriculture-first framing | `Four applications of the same method, in four systems that have nothing else in common.` |
| Shivaar card copy | **Rewrite** | Broadly honest; needs the problem stated first and an explicit "not an AI product" | §8.3 |
| **Flayr card: "AI-powered social platform that learns your preferences"** | **REWRITE — claim removed** | **Contradicted by Flayr's own page,** which lists preference learning under roadmap | §8.5 — no preference-learning claim |
| LegalNib card copy | **Rewrite** | The strongest card; needs the problem first and the redaction boundary surfaced | §8.4 |
| AgriInsights card at equal visual weight | **Rewrite / demote** | An unbuilt product presented at the same weight as three live ones is what makes a portfolio look arbitrary | Tier 2, visibly subordinate, labelled **In Development** |
| Per-product accent colours (orange/pink/purple/teal) | **Remove** | Eight accents is a consumer-app palette | Near-monochrome; products distinguished by content |
| Stock background images on cards | **Remove** | Generic; low information density | Screenshots when they exist; nothing until then |
| CTA "Learn More" → `#about` | **Rewrite** | Points at a technology blurb | *All products, in detail* → `/products` |

## 18.4 Technology section

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Title "AI-First — Built on Intelligent Agents" | **Remove** | Banned vocabulary; makes AI the subject | `Four decisions we made early, and why` |
| Description "Every product is AI-native… scaling toward GPU inference." | **Remove** | "Every product is AI-native" is false — Shivaar has no model in it. "Scaling toward GPU inference" implies motion on infrastructure that doesn't exist | §06 intro + the "What we don't have yet" block |
| Chip: "Computer Vision" | **Rewrite → In Development** | Presented as a live capability; it is roadmap for Shivaar | Listed under In Development in §12 |
| Chip: "LLM Fine-tuning" | **Rewrite → Planned** | Not started; the deck describes it as an ask | Listed under Planned in §12 |
| Chip: "Real-Time Inference" | **Remove** | Paired with an unmeasured latency figure elsewhere on the page | Replaced by the agent-orchestration entry, which is true |
| Chip: "Predictive Models" | **Rewrite → In Development** | Roadmap for Shivaar | Listed under In Development |
| **Chip: "GPU Acceleration"** | **REMOVE** | **Contradicted by the project's own documentation** | The explicit "What we don't run" block in §12.5 |
| Chip: "Edge Deployment" | **Remove** | **Unsupported anywhere in the repo.** Appears nowhere else | Nothing |
| Six-icon chip grid format | **Remove** | A stack list with no consequence attached to any item | Four decisions with reasons, plus the architecture diagram |

## 18.5 GetStarted section

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Headline "Ready to build with AI? Partner with us today." | **Remove** | Banned framing; and it isn't clear what partnering means | §10 "Two ways to go further" |
| Card "GPU-Ready" | **Remove** | Describes an intention as a property. No GPU infrastructure exists | The honest "What we don't run" block on `/technology` |
| Card "Production AI" | **Rewrite** | The underlying claim is true of LegalNib only, not of the company | Absorbed into §06, attributed to LegalNib specifically |
| Card "AI-Powered — models that learn, adapt and improve with every user interaction" | **Remove** | **Unsupported.** No product learns from interaction; Flayr's preference learning is roadmap | Nothing |
| **Card "Expert Team — 15+ years of enterprise, fintech & deep learning expertise"** | **REMOVE as written** | Three problems: "Expert Team" overstates a very small team; the years figure has no source; and it is the site's only human signal, positioned as a feature card | Replaced by the real founder section (§08), which is more credible. The years figure returns only if §19 confirms it |
| CTA "Get in Touch" → `#contact` | **Remove** | **Broken** — links to the section it is already inside | *Start a conversation* → `/contact` |

## 18.6 Footer

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Tagline "AI that creates impact." | **Rewrite** | AI as subject; "impact" is NGO register with no business model behind it | `Technology for systems where the information people need is trapped.` |
| **"Join farmers and enterprises already running on MetaMersist's AI infrastructure."** | **REMOVE** | **Unsupported and the highest-risk claim on the site.** No enterprise customer appears anywhere in the repo or the deck, and MetaMersist operates no AI infrastructure | Nothing. Do not replace with a softer version of the same claim |
| CTA "Ready to deploy AI at scale?" | **Remove** | Enterprise-sales framing with no enterprise offering behind it | §10 close |
| "Book a Demo" | **Remove** | Opens a `mailto:` — an overpromise | *Start a conversation* → `/contact`, or "Email us" if the mailto is retained |
| "About Us" → `/#about` | **Rewrite** | Points at a technology blurb | → `/about` |
| Missing AgriInsights privacy link | **Fix** | Gap in the Legal column | Add the policy or omit the product from that column |
| `/flayr/safety-standards` unlinked | **Fix** | In the sitemap, linked nowhere | Add to the Legal column |
| "Data Deletion" → Shivaar only | **Fix** | Mislabelled — it's one product's policy presented as the company's | Label per product |
| Doubled copyright line | **Fix** | Two overlapping lines print | One line: `© 2026 MetaMersist Technologies Pvt. Ltd.` |
| "Made with purpose by…" | **Rewrite** | NGO register | Remove the phrase |
| Social URLs | **Verify** | Unverified from the repo; a dead social link is a credibility leak | **[FOUNDER CONFIRMATION REQUIRED]** — omit rather than guess |

## 18.7 Navigation and site-wide

| Existing element | Action | Reason | Replacement |
|---|---|---|---|
| Nav "Solutions" → `/#solutions` | **Rewrite** | Consulting vocabulary; anchor rather than page | **Products** → `/products` |
| Nav "About Us" → `/#about` | **Rewrite** | Resolves to a technology blurb | **About** → `/about` |
| Nav "Contact" → `/#contact` | **Rewrite** | Resolves to a section with a self-referential CTA | **Contact** → `/contact` |
| Nav CTA "Get Started" → `/#solutions` | **Remove** | Promises a signup that does not exist; the destination is a scroll | *Contact* as the single quiet action |
| (No Technology nav item) | **Create** | The credibility story has no home | **Technology** → `/technology` |
| Title tag "AI-Powered AgriTech & LegalTech Platform" | **Rewrite** | Banned vocabulary; already inaccurate (Flayr fits neither vertical); breaks on the next product | §16.1 |
| Meta description (GPU/computer-vision/deep-learning framing) | **Rewrite** | Contains claims contradicted by the project's own documentation | §16.1 |
| `keywords` array (13 entries) | **Remove** | No ranking value; signals dated SEO practice | Nothing |
| Missing `openGraph.images` | **Create** | Every share currently renders blank | §17 |
| No structured data anywhere | **Create** | The technical credibility layer is absent | §16.9 |
| `colorScheme: light` forced with `!important` | **Rewrite** | Overriding the user's OS preference is the opposite of considered | Token set honouring `prefers-color-scheme` |
| Agriculture-first messaging throughout | **Rewrite** | Two of four products are agricultural; the title tag, hero rotation and product ordering all lead with agriculture, producing the agriculture-only failure mode | Problem-led framing; Production products ordered by stage, not by industry |
| Generic claims: "built to scale", "solve the problems traditional software can't", "models that learn and adapt" | **Remove** | All three fail the specific, defensible and differentiated tests | Concrete decisions with stated consequences (§06, §07) |

---

# 19. Claims requiring verification

## 19.1 Claims to REMOVE immediately — no verification path

These are flagged by Stage 1 as unsupported or self-contradicting. **They appear nowhere in the proposed copy in this document, and they must not be reinstated in any form, including a softened one.**

| # | Claim | Where it appears now | Status | Action |
|---|---|---|---|---|
| **R1** | **"6+ AI models"** (`AI Models Live: 6+`) | Hero metric row | **Self-contradicting** — the rendered mockup below it says "3 models"; four products exist, one of which is AI-native | **REMOVE.** Do not replace with a corrected count — the number is not a meaningful metric |
| **R2** | **"<500ms inference"** (`Avg Inference: <500ms`) | Hero metric row | **Unmeasured** — no measurement exists in the repo or the deck | **REMOVE.** May only return with a stated measurement method, date and scope |
| **R3** | **"100% GPU-Trained"** | Hero metric row | **Contradicted** by the project's own documentation — the deck states generation runs on a hosted API and that GPU/NIM is a future ask | **REMOVE permanently.** Nothing MetaMersist runs today is GPU-trained |
| **R4** | **"GPU inference active"** pill | Dashboard mockup | **Contradicted** by the same documentation | **REMOVE**, along with the entire fabricated mockup |
| **R5** | **"Join farmers and enterprises already running on MetaMersist's AI infrastructure."** | Footer | **Unsupported** — no enterprise customer appears anywhere in the repo or the deck; MetaMersist operates no AI infrastructure | **REMOVE.** Highest-risk claim on the site. Do not substitute a softer version |

**Governance rule (binding):** a single provably false claim on this site costs more credibility than every true claim earns. Impressiveness comes from clarity, depth, real products, real engineering and real experience — never from exaggeration.

## 19.2 Claims blocked pending founder confirmation

Every item below is written as **[FOUNDER CONFIRMATION REQUIRED]** in the proposed copy and may not be published until resolved.

| # | Item | Why it is blocked | What is needed | Priority |
|---|---|---|---|---|
| ~~V1~~ | ~~Founder identity — one founder or two~~ | **Resolved 2026-08-28.** MetaMersist has one founder and one co-founder; §9 and homepage §08 rewritten in the plural at equal weight | **[FOUNDER CONFIRMATION REQUIRED]** — public names for both, and the co-founder's specific capability profile if it differs from the founder's | Downgraded to **P1 — names only** |
| V1b | **Extended team names/roles/descriptions** | Two further roles confirmed by the founder: Mansi Vedpathak (Youth Innovation Lead), Adv. D. S. Bharati (Legal Advisor). §9.8 added | **[FOUNDER CONFIRMATION REQUIRED]** — one capability-line description per person, in the same no-employer-names register as the founder bios | **P1 — blocks the `/about` team block in §9.8 only; does not block launch of §9's founder section** |
| V2 | **Founder name(s) as they should appear publicly** | Not confirmed anywhere | Written confirmation | **P0** |
| V3 | **Years of experience** ("15+ years") | Currently on the site as "Expert Team — 15+ years"; the deck attributes 15+ years to *two people combined*, which is a materially different claim | Either a confirmed personal figure the founder will stand behind, or omission | **P0** |
| V4 | **The capability list** (§9.5 — seven categories) | Derived from the deck's placeholder language, not confirmed | Confirmation that each category is accurate | **P0** |
| V5 | **Shivaar user figure** ("2,400+ farmers") | Repeated in five places; definition, measurement date and source all unstated; the deck marks related figures as placeholders | Definition (registered / monthly active / transacting), date, and source — or omission | **P0** |
| V6 | **LegalNib usage figures** | The deck marks "queries handled" and "user satisfaction" as placeholders | Real figures with definitions, or publish "Early — no published usage figures yet" | **P0** |
| V7 | **Flayr usage figures** | None published anywhere | Real figures or publish nothing | P1 |
| V8 | **App-store listing links** for all three Production products | None in the repo. A store link is the cheapest independent verification of "Production" | The URLs | **P0** |
| V9 | **LegalNib vs LegalNib naming** | LegalNib appears nowhere in this repo. Two names for one product is a credibility risk | A decision, plus the rename cost if applicable (app stores, policy URLs, SEO) | **P0** |
| V10 | **FarmerApp / Kisan Mitra** | Absent from the site while `next.config.ts` carries redirects for `/farmerapp/*` | A decision: surface as Production, reconcile with Shivaar, or record it as deliberately private | **P0** |
| V11 | **Social URLs** (`linkedin.com/company/metamersist`, `twitter.com/metamersist`) | Not verifiable from the repo; a dead social link is a credibility leak | Confirmation that both resolve, or omission | P1 |
| V12 | **Founding date** | Marked as a placeholder in the deck; needed for `Organization` structured data | The date | P1 |
| V13 | **Vernacular language coverage** | "In your language" is claimed; which languages actually ship, per product, is unstated | A per-product language list | P1 |
| V14 | **AgriInsights "within 12 months"** | A public deadline on an unbuilt product is a liability | A decision to be held to it publicly, or removal | P1 |
| V15 | **"Partner with us" as an intake path** | Used as a CTA on two product pages; unclear whether partnership enquiries are actually handled | Confirmation, or retire the CTA | P2 |
| V16 | **Flayr preference suggestions — In Development or Research** | Listed as roadmap; which stage is unclear | A stage assignment | P2 |
| V17 | **Cloud/hosting posture** | Products run somewhere, but nothing describes it. No infrastructure claim may be made without this | Confirmation before any hosting claim is written | P2 |
| V18 | **Company name standard** | Three variants in use across the site | Confirmation of the standard: "MetaMersist" in copy, full legal name in legal lines | P2 |

## 19.3 Claims that are safe to publish today

Verified from `app/projects.ts`, `app/content.ts` and the published policy pages. **These are the entire evidence base the proposed copy rests on.**

- Shivaar is a live Android livestock marketplace operating in Maharashtra, with published privacy and data-deletion policies.
- Shivaar's stack is Android, location services, weather data and secure authentication — and it contains no model.
- Shivaar keeps a seller's contact details hidden from other users until the seller shares them.
- LegalNib is live, runs a RAG pipeline over the Indian legal corpus with LangGraph agents in a four-stage sequence, generates citation-backed drafts, and does not train on user data.
- LegalNib redacts personal identifiers server-side before any model call, deletes raw audio after transcription, and stores no image from scanned court QR codes.
- LegalNib's generation currently runs on a hosted model API.
- Flayr is live on Android and iOS in Pune and Mumbai, with published privacy, deletion and safety-standards policies.
- Flayr verifies attendance by QR scan and performs no GPS tracking.
- Flayr integrates Razorpay for payments and Ola Maps for venue discovery.
- AgriInsights is in development and reuses LegalNib's retrieval-and-agent architecture.
- MetaMersist Technologies Pvt. Ltd. is a registered entity.
- Contact routes: `support@metamersist.com`, `+91 8087080072`.

---

# 20. Missing evidence

Ordered by credibility gained per unit of effort. Every item here is something that would make the site more believable, and none of it is copywriting.

| # | Evidence | Why it matters | Effort | Priority |
|---|---|---|---|---|
| **E1** | **Product screenshots** — three to five per Production product, on real device frames | The cheapest credibility instrument available, and the site currently has none. A screenshot is proof; a description is a claim | Low | **P0** |
| **E2** | **App-store listing links** | Independent third-party verification that "Production" is true. Currently a visitor cannot get any of these products | Very low | **P0** |
| **E3** | **A defined Shivaar user number** | Currently the site's load-bearing metric with no definition. Either it becomes real evidence or it must disappear | Low | **P0** |
| **E4** | **LegalNib usage figures** — drafts generated, queries served, over a stated period | The only available proof that the flagship product is used | Low | **P0** |
| **E5** | **Founder facts** — structure (one or two), name(s), confirmed capability list | The entire founder section is gated on this, and the founder section is the largest gap on the site | Very low | **P0** |
| **E5b** | **Four portrait photographs** — founder, co-founder, Mansi Vedpathak, Adv. D. S. Bharati, shot to one consistent brief (same background, framing, light — see §9.2) | The site currently has zero human photography anywhere. Large, consistent portraits are the single fastest way to make a four-person venture look real rather than assembled from placeholders | Low–Medium (needs a shoot or shoot-alike sourcing, not just copy) | **P0** |
| **E6** | **The method diagram** | Makes the method visible; the single asset that most directly counters the app-collection reading | Medium | **P1** |
| **E7** | **The architecture diagram with the redaction boundary drawn** | The most persuasive technical artefact available, and it exists nowhere today | Medium | **P1** |
| **E8** | **OG images, one per page** | Every share currently renders blank — a total loss of the most common first impression | Low | **P1** |
| **E9** | **One user quote per Production product, attributed with permission** | Converts assertion into testimony. A single real farmer's sentence outweighs any metric | Medium | P1 |
| **E10** | **A short screen recording per product** — 20–30 seconds, no voiceover | Proves the product works in a way a screenshot cannot | Medium | P1 |
| **E11** | **Founding date and an honest milestone timeline** | Needed for structured data, and a real chronology is itself evidence of progress | Low | P1 |
| **E12** | **Verified social profiles** | A dead link in the footer is a credibility leak | Very low | P1 |
| **E13** | **Retrieval quality measurement** | Would convert the grounding claim from architectural to proven — the strongest possible upgrade to the technology story | High | P2 |
| **E14** | **Vernacular language list per product** | "In your language" is currently unquantified | Low | P2 |
| **E15** | **First three Insights pieces** | `/insights` cannot ship, and cannot appear in the nav, until these exist | High | P2 |
| **E16** | **A resolution on FarmerApp / Kisan Mitra** | A large shipped product absent from the site under-represents real work; orphan redirects exist in `next.config.ts` | Very low | **P0** |

**Note on sequencing:** E1–E5 and E16 are all low-effort and P0. They are the difference between a site that asserts and a site that shows, and none of them require design work or new copy. They should be gathered before any implementation begins.

---

# 21. Final recommended website sitemap

```
/                            Home — the ten-section narrative (§6)
                             H1: The information you need already exists.
                                 It just doesn't reach you.

/about                       What we are · Why it exists · The founder ·
                             How we think · The method · What we've built ·
                             How we build · Principles · Where this goes · Contact
  /about#founder             ← target of the homepage founder link
                                 (also the redirect target for /founder)

/products                    Ecosystem index, tiered by stage (§11)
  /products/shivaar          Production — livestock marketplace, Maharashtra
  /products/legalmind        Production — grounded legal drafting
  /products/flayr            Production — group coordination, Pune & Mumbai
  /products/agriinsights     In Development — crop advisory (demoted weight)

/technology                  Architecture · capability matrix by stage ·
                             decisions and trade-offs · what we don't run (§12)

/contact                     Real page with a form, email and phone
                             (replaces the self-referential #contact anchor)

/insights                    Phase 3 — hidden from nav until 3 pieces published
  /insights/[slug]

/legal/
  /legal/shivaar-privacy
  /legal/shivaar-data-deletion
  /legal/legalmind-privacy
  /legal/flayr-privacy
  /legal/flayr-data-deletion
  /legal/flayr-safety-standards      ← currently in the sitemap, linked nowhere
  /legal/agriinsights-privacy        ← currently missing entirely

Deferred until they have substance:
  /careers   /research   /press   /case-studies
  (an empty section makes a company look smaller, not larger)

Redirects required:
  /shivaar      → /products/shivaar        (301)
  /flayr        → /products/flayr          (301)
  /legalmind    → /products/legalmind      (301)
  /agriinsights → /products/agriinsights   (301)
  /founder      → /about#founder           (301)
  existing /*/privacy-policy, /*/delete-policy,
    /flayr/safety-standards → /legal/*     (301)
  existing /farmerapp/* redirects          — review under V10

  Note: product-URL migration touches app-store listings and policy URLs
  already submitted to stores. If that cost is unwelcome, keeping the flat
  product URLs is acceptable — the IA benefit is real but secondary.

Navigation:  Products · Technology · About        [+ Insights, when live]
Action:      Contact
Primary CTA: See what we've built  → /products
Secondary:   Start a conversation  → /contact
```

---

## Implementation note

Nothing in this document has been implemented. This is a content and information-architecture blueprint; the repository is unchanged.

The recommended order of work is **subtract, then position, then build**:

1. **Remove** the five claims in §19.1, the fabricated dashboard, the rotating hero word, the metric row, and the `keywords` array. This costs nothing but editing and raises credibility on day one.
2. **Gather** the six P0 evidence items in §20 (E1–E5, E16) and resolve the P0 verification items in §19.2. Most are low-effort and all are blocking.
3. **Reposition** — hero, title tag, meta description, and homepage sections 02, 03, 04.
4. **Build** — `/about`, `/products`, `/technology`, `/contact`, the two diagrams, and the OG images.
5. **Compound** — the visual system, then `/insights` with three pieces already written.

*End of blueprint. No employer name, invented achievement, unverified metric or unsupported claim appears in any proposed copy above. Every item marked [FOUNDER CONFIRMATION REQUIRED] must be resolved before the corresponding copy is published.*
