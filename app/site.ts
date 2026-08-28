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
