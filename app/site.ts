/**
 * Site-wide data for the MetaMersist website.
 *
 * Source of truth for copy: WEBSITE_BLUEPRINT_V1.md (§6 homepage copy,
 * §15 navigation, §18.6 footer). Copy here is transcribed from the blueprint;
 * do not rewrite it without updating that document first.
 *
 * Verified contact details only. Nothing in this file may state a statistic,
 * user count, customer, partnership, award or credential that is not
 * verifiable from the repo.
 */

/* ---------------------------------------------------------------------------
 * PLACEHOLDERS AWAITING CLIENT CONFIRMATION
 *
 * These constants are deliberately NOT real names. They render on the page as
 * an explicit "name to be confirmed" state rather than a guess or lorem ipsum,
 * so nothing false is ever published. Replace the string values below with the
 * confirmed names and the pages update everywhere automatically.
 *
 * Blueprint reference: §9.2 ([FOUNDER CONFIRMATION REQUIRED — name]) and
 * §9.8 (capability descriptions for Mansi Vedpathak and Adv. D. S. Bharati
 * are confirmed as OUTSTANDING — "do not publish a placeholder guess").
 * ------------------------------------------------------------------------ */

/** TODO(client): replace with the founder's confirmed public name. */
export const TBC_FOUNDER_NAME = "TBC_FOUNDER_NAME";

/** TODO(client): replace with the co-founder's confirmed public name. */
export const TBC_COFOUNDER_NAME = "TBC_COFOUNDER_NAME";

/**
 * Rendered wherever a confirmed value is missing. Visible, neutral and
 * obviously provisional — never invented copy.
 */
export const AWAITING_CONFIRMATION = "Name to be confirmed";
export const AWAITING_DESCRIPTION = "Capability description to be confirmed";

/** True when a person field still holds a placeholder constant. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith("TBC_");
}

/* ---------------------------------------------------------------------------
 * Company
 * ------------------------------------------------------------------------ */

export const company = {
  /** Blueprint §15.2: "MetaMersist" in body copy and navigation. */
  name: "MetaMersist",
  /** Blueprint §15.2: full legal name only in the legal line and policies. */
  legalName: "MetaMersist Technologies Pvt. Ltd.",
  /** Blueprint §2.3, one-line positioning. */
  oneLine:
    "MetaMersist builds technology for systems where the information people need is trapped.",
} as const;

export const contact = {
  /** Verified from the existing repo footer. */
  email: "support@metamersist.com",
  /** Verified from app/flayr/safety-standards — child-safety / reports inbox. */
  safetyEmail: "info@metamersist.com",
  /** Verified from the existing repo footer. */
  phone: "+91 8087080072",
} as const;

/**
 * Social links are deliberately absent.
 *
 * The previous footer linked linkedin.com/company/metamersist and
 * twitter.com/metamersist. Blueprint §18.6 records both as UNVERIFIED and
 * rules: "A dead social link is a credibility leak; omit rather than guess."
 * Add them here only once the client confirms the accounts exist.
 */
export const socialLinks: ReadonlyArray<{ label: string; href: string }> = [];

/* ---------------------------------------------------------------------------
 * Stage labels — every product and capability carries one (blueprint rule 4)
 * ------------------------------------------------------------------------ */

export type Stage = "Production" | "In Development" | "Planned";

/* ---------------------------------------------------------------------------
 * Navigation — blueprint §15.1
 * Three destinations and one quiet action. "Get Started", "Book a Demo" and
 * "Sign In" are retired: none of them has anything behind it.
 * ------------------------------------------------------------------------ */

export const navigation = {
  links: [
    { label: "Products", href: "/products" },
    { label: "Technology", href: "/technology" },
    { label: "About", href: "/about" },
  ],
  /** Styled as a quiet outline link, never a filled primary button. */
  action: { label: "Contact", href: "/contact" },
} as const;

/* ---------------------------------------------------------------------------
 * Products
 *
 * `href` points at the routes that exist today. Blueprint §15.4 recommends
 * /products/<slug> but explicitly permits keeping the flat URLs; renaming
 * routes is out of scope here and would break policy URLs already submitted to
 * the app stores. The product formerly called "LegalMind" is publicly
 * "LegalNib"; only the display name changed, the route is still /legalmind.
 * ------------------------------------------------------------------------ */

export interface ProductSummary {
  name: string;
  href: string;
  stage: Stage;
  /** Short qualifier shown next to the stage chip, e.g. a live market. */
  stageDetail?: string;
  /** Five-word descriptor for the §02 quiet columns. */
  descriptor: string;
  /** Subheading used on the §05 bands. */
  tagline: string;
  /** Body copy, blueprint §6 section 05. */
  body: string;
}

export const products: ProductSummary[] = [
  {
    name: "Shivaar",
    href: "/shivaar",
    stage: "Production",
    stageDetail: "Maharashtra",
    descriptor: "Livestock traded without a broker",
    tagline: "livestock, sold directly",
    body:
      "Livestock trade runs through brokers who hold the price information both sides lack. Shivaar lets farmers list and find livestock directly, with pricing visible to everyone and discovery based on how near you are. Contact details stay hidden until the seller chooses to share them. It is a marketplace, not a model — computer-vision health screening and price forecasting are In Development, and we'll say so until they ship.",
  },
  {
    name: "LegalNib",
    href: "/legalmind",
    stage: "Production",
    descriptor: "Drafting grounded in cited sources",
    tagline: "drafting you can check",
    body:
      "The knowledge an advocate needs sits in a public corpus that is expensive to traverse. LegalNib retrieves the relevant statutes and judgements first, then drafts — and cites what it used, so the output can be verified rather than trusted. Personal identifiers in the case facts are replaced with placeholder tokens server-side before anything reaches a model. Built for advocates practising in Indian courts.",
  },
  {
    name: "Flayr",
    href: "/flayr",
    stage: "Production",
    stageDetail: "Pune and Mumbai",
    descriptor: "Plans that survive the chat",
    tagline: "plans that survive the group chat",
    body:
      "Between “we should go out” and anyone booking anything, most plans die of friction rather than disinterest. Flayr compresses the whole loop — signal the group, find a venue, book, pay, check in, split the bill, keep the photos — into one flow. Check-in is a QR scan at the venue, not location tracking; there is no GPS tracking in the app.",
  },
];

/** Kept separate so it can be rendered visually subordinate to the live three. */
export const inDevelopmentProduct: ProductSummary = {
  name: "AgriInsights",
  href: "/agriinsights",
  stage: "In Development",
  stageDetail: "not yet available",
  descriptor: "Agronomic advice in plain language",
  tagline: "what to plant, and why",
  body:
    "Satellite imagery, soil data and weather forecasts exist for effectively every field in India. The farmer deciding what to plant has access to none of them in a usable form. AgriInsights is being built to combine those three streams into one plain-language recommendation, in the farmer's own language. It runs on the same retrieval-and-agent architecture already running in LegalNib — which is the point: the method and the substrate transfer.",
};

/* ---------------------------------------------------------------------------
 * People — blueprint §9.2 (founder/co-founder) and §9.8 (extended team)
 *
 * Four real roles. Names for the founder and co-founder are NOT yet confirmed
 * and MUST NOT be invented. Capability descriptions for all four are likewise
 * outstanding (§9.8: "leave the description blank ... rather than inventing
 * one"), so `capability` is null until the client supplies them.
 *
 * Portraits: fixed 4:5 portrait ratio for all four, identical size, per §9.2's
 * photo brief. The image files below do not exist yet — a neutral placeholder
 * frame renders at exactly the final ratio so no re-layout is needed when the
 * real photographs arrive. Drop the files at these paths to activate them.
 * ------------------------------------------------------------------------ */

export interface Person {
  /** Confirmed public name, or a TBC_* placeholder constant. */
  name: string;
  role: string;
  /** One capability sentence. `null` until the client supplies it. */
  capability: string | null;
  /** Expected file path under /public. Not yet present — see above. */
  image: string;
  /** Alt text used once the photograph exists. */
  imageAlt: string;
}

export const people: Person[] = [
  {
    name: TBC_FOUNDER_NAME,
    role: "Founder",
    capability: null, // TODO(client): one capability sentence.
    image: "/images/team/founder.jpg",
    imageAlt: "Portrait of the founder of MetaMersist",
  },
  {
    name: TBC_COFOUNDER_NAME,
    role: "Co-founder",
    capability: null, // TODO(client): one capability sentence.
    image: "/images/team/cofounder.jpg",
    imageAlt: "Portrait of the co-founder of MetaMersist",
  },
  {
    // Confirmed 2026-08-28.
    name: "Mansi Vedpathak",
    role: "Youth Innovation Lead",
    capability: null, // TODO(client): one capability sentence. Do not name any school, programme or organisation.
    image: "/images/team/mansi-vedpathak.jpg",
    imageAlt: "Portrait of Mansi Vedpathak",
  },
  {
    // Confirmed 2026-08-28.
    name: "Adv. D. S. Bharati",
    role: "Legal Advisor",
    capability: null, // TODO(client): one capability sentence. Do not name any firm, court or institution.
    image: "/images/team/ds-bharati.jpg",
    imageAlt: "Portrait of Adv. D. S. Bharati",
  },
];

/**
 * Shared capability list beneath the people, blueprint §9.2. These describe
 * environments and disciplines, never employers, and carry no years figure.
 */
export const sharedCapabilities = [
  "Enterprise Architecture",
  "Product Strategy",
  "Applied AI & Machine Learning",
  "Financial Technology",
  "Data Platforms",
  "Building for Regulated and High-Trust Environments",
] as const;

/* ---------------------------------------------------------------------------
 * Footer — blueprint §15.2 and §18.6
 *
 * Fixes applied: /flayr/safety-standards is now linked (it was in the sitemap
 * and linked from nowhere); data-deletion links are labelled per product;
 * AgriInsights is omitted from the Legal column because it has no policy page;
 * one copyright line only; no "Made with purpose"; no social links.
 * ------------------------------------------------------------------------ */

export const footer = {
  tagline:
    "Technology for systems where the information people need is trapped.",
  columns: [
    {
      title: "Products",
      links: [
        { label: "Shivaar", href: "/shivaar" },
        { label: "LegalNib", href: "/legalmind" },
        { label: "Flayr", href: "/flayr" },
        { label: "AgriInsights (In Development)", href: "/agriinsights" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Technology", href: "/technology" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Shivaar Privacy", href: "/shivaar/privacy-policy" },
        { label: "Shivaar Data Deletion", href: "/shivaar/delete-policy" },
        { label: "LegalNib Privacy", href: "/legalmind/privacy-policy" },
        { label: "Flayr Privacy", href: "/flayr/privacy-policy" },
        { label: "Flayr Data Deletion", href: "/flayr/delete-policy" },
        { label: "Flayr Safety Standards", href: "/flayr/safety-standards" },
      ],
    },
  ],
} as const;

/* ---------------------------------------------------------------------------
 * Product detail — the seven-field format the blueprint fixes in §8.1, used by
 * /products. Transcribed from §8.3–§8.6. Keyed by the product `name` above so
 * the two structures cannot drift apart.
 *
 * Deliberately absent: any user count, any launch date, any app-store link.
 * Blueprint §8.3–§8.5 record every one of those as unconfirmed.
 * ------------------------------------------------------------------------ */

export interface ProductDetail {
  /** §8.x "The problem". */
  problem: string;
  /** §8.x "What's being changed". */
  change: string;
  /** §8.x "Where technology fits". */
  technology: string;
  /** §8.x "Evidence" — only independently checkable facts. */
  evidence: string[];
  /** §8.x "What's next" — direction, each carrying its own stage. */
  next: { label: string; stage: Stage }[];
}

export const productDetail: Record<string, ProductDetail> = {
  Shivaar: {
    problem:
      "Livestock trade runs through brokers who hold the price information that both the buyer and the seller lack. The gap between what the broker knows and what the farmer knows is the broker’s margin, and it comes out of the farmer’s income.",
    change:
      "The intermediary is removed rather than made more efficient. Farmers list their own livestock with photographs and details, pricing is visible, and discovery is based on proximity. Contact details stay hidden from other users until the seller chooses to share them — being findable and being reachable are separated deliberately. Localised weather information is built in so market trips and animal care can be planned.",
    technology:
      "Deliberately modest, and that is the point. Shivaar runs on Android, location services, weather data and secure authentication. It is not an AI product and we do not describe it as one. The problem was access to a market and to price information; that required a marketplace, not a model. Applying one anyway would have added cost the farmer pays for our benefit.",
    evidence: [
      "A shipped Android product with published privacy and data-deletion policies, both hosted on this site.",
      "Operating market: Maharashtra.",
      "No usage figures are published. We have none we can define and source, so we publish none.",
    ],
    next: [
      {
        label: "Computer-vision screening for livestock health from photographs",
        stage: "In Development",
      },
      {
        label: "Price forecasting, to help sellers time the market",
        stage: "In Development",
      },
    ],
  },
  LegalNib: {
    problem:
      "The knowledge an advocate needs is in a public corpus — statutes, High Court and Supreme Court judgements. It is open to anyone. But finding which parts matter for a specific matter is the expensive part, and that traversal cost is a large share of what legal expertise actually charges for.",
    change:
      "The retrieval, not the judgement. LegalNib takes the case facts, retrieves the relevant statutes and precedents from the Indian legal corpus, and drafts from what it retrieved — with citations, so the advocate verifies rather than trusts. Case facts can be typed, dictated, or pulled from a court document by scanning its eCourt QR code. Cases, clients, hearings and documents are managed in one place with notifications.",
    technology:
      "This is the product where technology genuinely determines the outcome, and the architecture reflects it. A retrieval pipeline over the Indian legal corpus. Agents running an explicit four-stage sequence — query rewrite, retrieval, synthesis, citation — rather than one opaque model call. A hosted large-language-model API for generation. Speech-to-text for dictated intake, with raw audio deleted after transcription. Server-side redaction replacing phone numbers, emails and identity numbers with placeholder tokens before any model call. Court QR ingestion that stores no image.",
    evidence: [
      "A shipped product with a published privacy policy, hosted on this site.",
      "Server-side redaction before the model call, and no training on customer data — structural properties, not policy statements.",
      "No usage figures are published. Retrieval quality has not been measured in a way we would defend, so we make no accuracy claim.",
    ],
    next: [
      {
        label: "Self-hosted inference, replacing the hosted model API",
        stage: "Planned",
      },
      { label: "A legal-domain-adapted model", stage: "Planned" },
    ],
  },
  Flayr: {
    problem:
      "Most plans between friends don’t fail because anyone changed their mind. They fail because coordinating them — who’s in, where, who books, who pays, who owes what afterwards — is spread across a chat thread, a maps app, a booking site and a payment app, and the total friction exceeds the value of the evening at the moment someone has to start.",
    change:
      "The loop is compressed into one flow. Signal your group with one tap and see who’s in. Discover venues on a map. Book a table and pay in-app. Check in at the venue. Split the bill across the group. Keep the night with photos and mood tags.",
    technology:
      "Mobile on Android and iOS, maps, payments, and QR verification. The most interesting decision is subtractive: attendance is confirmed by scanning a QR code at the venue rather than by reading the user’s location. That was the harder implementation and the right one — a capability that isn’t built cannot leak. There is no preference-learning in Flayr today.",
    evidence: [
      "Shipped on Android and iOS, with published privacy, data-deletion and safety-standards policies, all hosted on this site.",
      "Named third-party integrations: Razorpay for payments, Ola Maps for venue discovery.",
      "Two live cities: Pune and Mumbai. No user figures are published.",
    ],
    next: [
      {
        label: "Suggestions informed by a group’s preferences",
        stage: "In Development",
      },
    ],
  },
  AgriInsights: {
    problem:
      "Satellite imagery, soil profiles and weather forecasts exist for effectively every field in India. The farmer deciding what to plant this season has usable access to none of them. The data isn’t missing; it is unreachable, in the wrong format, and mostly in the wrong language.",
    change:
      "Three data streams are combined into one recommendation — which crop, when, and why — delivered conversationally in the farmer’s own language rather than as an English-only dashboard.",
    technology:
      "It reuses the retrieval-and-agent architecture already running in LegalNib. That is the point worth stating plainly: the same substrate redeployed into an unrelated domain is what distinguishes a company from a collection of apps.",
    evidence: [
      "None. The product does not exist yet, and nothing described here works today.",
    ],
    next: [
      {
        label:
          "Multi-source advisory combining satellite, soil and weather data",
        stage: "In Development",
      },
    ],
  },
};

/* ---------------------------------------------------------------------------
 * Stage legend — blueprint §11.3. Rendered before any product appears.
 * ------------------------------------------------------------------------ */

export const stageLegend: {
  label: string;
  meaning: string;
  note?: string;
}[] = [
  {
    label: "Production",
    meaning: "Shipped, publicly available, in use by real people today.",
  },
  {
    label: "Beta",
    meaning: "Shipped to a limited group, not generally available.",
    note: "Nothing is currently at this stage.",
  },
  {
    label: "In Development",
    meaning:
      "Actively being built. Not available to anyone outside the team. Nothing described under this label works yet.",
  },
  {
    label: "Research",
    meaning: "A question we’re investigating. It may never become a product.",
  },
  {
    label: "Planned",
    meaning: "Intended, not started.",
  },
];

/* ---------------------------------------------------------------------------
 * Capability matrix — blueprint §12.3. Every capability, with its stage and
 * where it is used. The honest negatives are included; nothing here is
 * unevidenced, and no capability is listed in the present tense before it runs.
 * ------------------------------------------------------------------------ */

/** Research is a stage that only the capability matrix uses (§8.2). */
export type CapabilityStage = Stage | "Research";

export interface Capability {
  name: string;
  what: string;
  why: string;
  where: string;
  stage: CapabilityStage;
}

export const capabilities: Capability[] = [
  {
    name: "Retrieval and grounding",
    what: "A pipeline that searches the Indian legal corpus for the statutes and judgements relevant to a specific matter, and constrains the draft to what it found.",
    why: "A model asked a legal question produces a confident answer whether or not it has grounds for one. Grounding the output in retrieved sources — and citing them — makes the result checkable rather than merely plausible.",
    where: "LegalNib. Being reused in AgriInsights.",
    stage: "Production",
  },
  {
    name: "Agent orchestration",
    what: "Multi-step reasoning run as explicit stages — query rewrite, retrieval, synthesis, citation — rather than as a single model call.",
    why: "Explicit stages can be inspected, measured and improved individually. A single opaque call can only be replaced wholesale.",
    where: "LegalNib. Being reused in AgriInsights.",
    stage: "Production",
  },
  {
    name: "Privacy and data minimisation architecture",
    what: "Server-side replacement of personal identifiers with placeholder tokens before any model call; deletion of dictated audio after transcription; QR-based attendance verification instead of location; seller contact details withheld until shared.",
    why: "These are structural properties rather than policy statements. A capability that is not built cannot be leaked, subpoenaed or repurposed.",
    where: "LegalNib, Flayr and Shivaar.",
    stage: "Production",
  },
  {
    name: "Mobile delivery",
    what: "Android and iOS applications built for inexpensive devices and unreliable connections.",
    why: "Our users are not on the best hardware or the best network. Designing for the worst case as the default is what makes these products usable at all.",
    where: "Shivaar (Android), Flayr (Android and iOS).",
    stage: "Production",
  },
  {
    name: "Transactional and real-time systems",
    what: "Marketplace listings and discovery, location-aware search, venue bookings, payments, QR verification, notifications.",
    why: "These are systems where being approximately right is the same as being wrong. A booking either exists or it doesn’t; a payment either settled or it didn’t.",
    where: "Shivaar (marketplace, discovery), Flayr (bookings, payments, check-in, bill splits).",
    stage: "Production",
  },
  {
    name: "Speech and document intake",
    what: "Speech-to-text for dictated case facts, with raw audio deleted after transcription; eCourt QR scanning that pulls case data without storing the image.",
    why: "The fastest way to get information into a system is the way the user already communicates. The deletion and the non-storage are what make that acceptable.",
    where: "LegalNib.",
    stage: "Production",
  },
  {
    name: "Computer vision",
    what: "Livestock health screening from photographs.",
    why: "A farmer noticing a health problem earlier changes what the animal is worth and what the treatment costs.",
    where: "Shivaar.",
    stage: "In Development",
  },
  {
    name: "Predictive intelligence",
    what: "Price forecasting, to help sellers time the market.",
    why: "Timing is one of the few levers a smallholder actually controls.",
    where: "Shivaar.",
    stage: "In Development",
  },
  {
    name: "Multi-source data systems",
    what: "Combining satellite imagery, soil profiles and weather data into one advisory.",
    why: "The data exists for effectively every field. The fusion is the missing step.",
    where: "AgriInsights.",
    stage: "In Development",
  },
  {
    name: "Retrieval quality measurement",
    what: "Measuring whether grounded outputs are actually better, and by how much.",
    why: "It would convert the grounding claim from an architectural one into a proven one.",
    where: "Not started.",
    stage: "Research",
  },
  {
    name: "Self-hosted inference",
    what: "Moving generation from a hosted model API to models we run ourselves.",
    why: "It would lower per-query cost and keep sensitive data on infrastructure we control.",
    where: "Would apply to LegalNib first.",
    stage: "Planned",
  },
  {
    name: "Domain-adapted legal model",
    what: "Adapting a model on Indian statutes and judgements for higher precision than a general-purpose model.",
    why: "A general-purpose model knows a little law. An adapted one would know this corpus.",
    where: "Would apply to LegalNib.",
    stage: "Planned",
  },
];

/* ---------------------------------------------------------------------------
 * Principles — blueprint §10.3 block A8. Kept at exactly this length.
 * ------------------------------------------------------------------------ */

export const principles = [
  "State the problem before the solution.",
  "Label the stage, every time, everywhere.",
  "Publish no number we cannot define and source.",
  "Ground the answer, and cite it.",
  "Collect only what the job requires.",
  "Build for the worst conditions, not the best.",
  "Remove a step before adding a feature.",
  "Say what we don’t have yet.",
] as const;
