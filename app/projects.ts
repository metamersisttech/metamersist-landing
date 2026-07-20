import type { LucideIcon } from "lucide-react";
import {
  Store,
  IndianRupee,
  MapPin,
  CloudSun,
  ShieldCheck,
  Camera,
  Radio,
  Users,
  CalendarCheck,
  Receipt,
  Sparkles,
  QrCode,
  FileText,
  BookOpen,
  Workflow,
  Mic,
  CalendarClock,
  Satellite,
  Sprout,
  MessagesSquare,
  Cpu,
  Brain,
} from "lucide-react";

export type ProjectAccent = "orange" | "pink" | "purple" | "teal";
export type ProjectStatus = "live" | "development";

export interface ProjectFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProjectStep {
  title: string;
  description: string;
}

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  statusLabel: string;
  accent: ProjectAccent;
  headline: { before: string; accent: string };
  tagline: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  stats?: ProjectStat[];
  featuresBadge: string;
  featuresTitle: string;
  features: ProjectFeature[];
  stepsBadge: string;
  stepsTitle: string;
  steps: ProjectStep[];
  stack: string[];
  roadmap?: { label: string; detail: string }[];
  cta: { heading: string; sub: string };
}

export const projects: Project[] = [
  {
    slug: "farmerapp",
    name: "FarmerApp",
    status: "live",
    statusLabel: "Live — 2,400+ farmers",
    accent: "orange",
    headline: { before: "A fair marketplace for", accent: "every farmer." },
    tagline:
      "FarmerApp connects livestock buyers and sellers directly — no middlemen, transparent pricing, and fair market access for farmers across Maharashtra.",
    image: "/images/farmerapp-bg-612x612.jpg",
    imageAlt: "Farmer with livestock in a field",
    metaTitle: "FarmerApp | Direct Livestock Marketplace — MetaMersist",
    metaDescription:
      "FarmerApp is a direct livestock marketplace for farmers in Maharashtra — no middlemen, transparent pricing, and AI-powered features on the roadmap.",
    stats: [
      { label: "Active farmers", value: "2,400+" },
      { label: "Middlemen", value: "0" },
      { label: "Home state", value: "Maharashtra" },
    ],
    featuresBadge: "What it does",
    featuresTitle: "Built around how farmers actually trade",
    features: [
      {
        icon: Store,
        title: "Direct Marketplace",
        description:
          "Buy and sell livestock directly with other farmers. No brokers, no commission layers eating into your price.",
      },
      {
        icon: IndianRupee,
        title: "Transparent Pricing",
        description:
          "Fair, visible market pricing — so the seller and the buyer both know exactly where they stand.",
      },
      {
        icon: MapPin,
        title: "Nearby Listings",
        description:
          "Location-aware discovery surfaces listings and buyers close to your village, with your consent.",
      },
      {
        icon: CloudSun,
        title: "Weather Services",
        description:
          "Localized weather information built into the app, so market trips and livestock care can be planned ahead.",
      },
      {
        icon: Camera,
        title: "Rich Listings",
        description:
          "Photograph your livestock and publish a complete listing in minutes — visible to every farmer on the platform.",
      },
      {
        icon: ShieldCheck,
        title: "Privacy-First Contact",
        description:
          "Your personal contact details stay hidden from other users until you choose to share them.",
      },
    ],
    stepsBadge: "How it works",
    stepsTitle: "From field to fair price in three steps",
    steps: [
      {
        title: "List your livestock",
        description:
          "Create a listing with photos and details — it takes minutes, in your language.",
      },
      {
        title: "Get discovered nearby",
        description:
          "Farmers and buyers near you find your listing through location-aware search.",
      },
      {
        title: "Connect and sell directly",
        description:
          "Share contact details when you're ready, agree on a fair price, and close the deal — no middlemen.",
      },
    ],
    stack: ["Android", "Location Services", "Weather Data", "Secure Auth"],
    roadmap: [
      {
        label: "Livestock disease detection",
        detail: "Computer vision models to flag health issues from photos.",
      },
      {
        label: "Price forecasting",
        detail: "Predictive models to help farmers time the market.",
      },
    ],
    cta: {
      heading: "Bringing AI to 140M+ smallholder farmers.",
      sub: "Partner with us or learn more about FarmerApp's AI roadmap.",
    },
  },
  {
    slug: "flayr",
    name: "Flayr",
    status: "live",
    statusLabel: "Live — Pune & Mumbai",
    accent: "pink",
    headline: { before: "The social app for", accent: "friend groups." },
    tagline:
      "Flayr is a social nightlife and meetup app for friend groups — send signals, discover venues, book tables, split bills, and keep the memories. Live in Pune and Mumbai.",
    image: "/images/flayr.jpg",
    imageAlt: "Friends enjoying a night out together",
    metaTitle: "Flayr | Social Nightlife & Meetups for Friend Groups — MetaMersist",
    metaDescription:
      "Flayr is a social nightlife and meetup app for friend groups in Pune and Mumbai — signals, venue discovery, bookings, bill splits, and memories.",
    stats: [
      { label: "Cities live", value: "2" },
      { label: "GPS tracking", value: "None" },
      { label: "Payments", value: "Razorpay" },
    ],
    featuresBadge: "What it does",
    featuresTitle: "Everything a night out needs, in one app",
    features: [
      {
        icon: Radio,
        title: "Signals",
        description:
          "Tell your group you're up for going out with a single tap — and see who's in.",
      },
      {
        icon: Users,
        title: "Chapters",
        description:
          "Your friend groups, organized. Plan meetups with the people who actually show up.",
      },
      {
        icon: MapPin,
        title: "Venue Discovery",
        description:
          "Explore venues on a map and find the right spot for the night — powered by Ola Maps.",
      },
      {
        icon: CalendarCheck,
        title: "Bookings",
        description:
          "Book tables and pay securely through Razorpay, right from the app.",
      },
      {
        icon: Receipt,
        title: "Bill Splits",
        description:
          "Split the night's bill across the group — no awkward math at the table.",
      },
      {
        icon: Sparkles,
        title: "Memories",
        description:
          "Capture post-meetup memories with photos, mood tags, and tagged friends.",
      },
    ],
    stepsBadge: "How it works",
    stepsTitle: "From \"who's in?\" to the after-photo",
    steps: [
      {
        title: "Send a signal",
        description: "One tap tells your chapter you're ready for a night out.",
      },
      {
        title: "Pick a venue and book",
        description:
          "Discover venues on the map, book a table, and pay securely in-app.",
      },
      {
        title: "Check in with QR",
        description:
          "Verify attendance with a quick QR scan at the venue — no GPS tracking, ever.",
      },
      {
        title: "Split the bill, save the memory",
        description:
          "Settle up with your group and keep the night with photos and mood tags.",
      },
    ],
    stack: ["Android & iOS", "AI Recommendations", "Razorpay", "Ola Maps", "QR Check-ins"],
    roadmap: [
      {
        label: "Smarter suggestions",
        detail:
          "AI that learns your group's preferences to suggest meetups, events, and connections that matter.",
      },
    ],
    cta: {
      heading: "Real friends. Real plans. Real nights out.",
      sub: "Flayr is live in Pune and Mumbai — get in touch to bring it to your city.",
    },
  },
  {
    slug: "legalmind",
    name: "LegalMind AI",
    status: "live",
    statusLabel: "Live — RAG + LangGraph agents",
    accent: "purple",
    headline: { before: "AI drafting built for", accent: "Indian advocates." },
    tagline:
      "LegalMind AI is a RAG-powered legal drafting platform with LangGraph agents over the Indian legal corpus. Enter case facts, retrieve precedents, and generate citation-backed drafts in minutes.",
    image: "/images/leagalmind-612x612.webp",
    imageAlt: "Scales of justice representing the Indian legal system",
    metaTitle: "LegalMind AI | RAG-Powered Legal Drafting — MetaMersist",
    metaDescription:
      "LegalMind AI is a RAG-powered drafting platform with LangGraph agents for advocates practising in Indian courts — precedent retrieval, citation-backed drafts, and voice intake.",
    stats: [
      { label: "Legal corpus", value: "Indian" },
      { label: "PII redaction", value: "Server-side" },
      { label: "Trains on your data", value: "Never" },
    ],
    featuresBadge: "What it does",
    featuresTitle: "A full drafting chamber in your pocket",
    features: [
      {
        icon: FileText,
        title: "AI Document Drafting",
        description:
          "Generate court-ready drafts from your case facts, with full revision history stored in the app.",
      },
      {
        icon: BookOpen,
        title: "Precedent Retrieval",
        description:
          "A RAG pipeline retrieves statutes, High Court and Supreme Court judgements from the Indian legal corpus.",
      },
      {
        icon: Workflow,
        title: "LangGraph Agents",
        description:
          "Multi-step agent reasoning: query rewrite, retrieval, synthesis, and citation — grounded and jurisdiction-aware.",
      },
      {
        icon: Mic,
        title: "Voice Intake",
        description:
          "Dictate case facts naturally — transcribed by Sarvam AI, with raw audio deleted after transcription.",
      },
      {
        icon: QrCode,
        title: "eCourt QR Scanning",
        description:
          "Scan the QR code on court documents to pull case information instantly. No images stored.",
      },
      {
        icon: CalendarClock,
        title: "Case & Hearing Management",
        description:
          "Cases, clients, hearings, and documents in one place — with notifications so nothing slips.",
      },
    ],
    stepsBadge: "How it works",
    stepsTitle: "From case facts to cited draft",
    steps: [
      {
        title: "Enter case facts",
        description:
          "Type, dictate, or upload documents — AI-assisted extraction pulls the facts out for you.",
      },
      {
        title: "PII is redacted",
        description:
          "Phone numbers, emails, and ID numbers are replaced with placeholder tokens server-side before any AI processing.",
      },
      {
        title: "Agents retrieve and reason",
        description:
          "LangGraph agents rewrite the query, retrieve relevant statutes and precedents, and synthesize an argument.",
      },
      {
        title: "Receive a citation-backed draft",
        description:
          "Every draft is grounded in the retrieved corpus, with citations — ready for your review and revision.",
      },
    ],
    stack: ["RAG Pipeline", "LangGraph", "Anthropic Claude", "Sarvam AI", "Indian Legal Corpus"],
    roadmap: [
      {
        label: "Self-hosted inference",
        detail:
          "Migrating from hosted APIs to self-hosted LLMs via NVIDIA NIM — lower latency, lower cost, data stays on-premise.",
      },
      {
        label: "Fine-tuned legal LLM",
        detail:
          "Domain adaptation on Indian statutes and judgements for higher precision than general-purpose models.",
      },
    ],
    cta: {
      heading: "Legal drafting, grounded in the corpus.",
      sub: "Built for licensed advocates practising in Indian courts.",
    },
  },
  {
    slug: "agriinsights",
    name: "AgriInsights",
    status: "development",
    statusLabel: "In Development",
    accent: "teal",
    headline: { before: "The right crop, at", accent: "the right time." },
    tagline:
      "AgriInsights is an AI-powered crop advisory in development — analyzing satellite imagery, soil profiles, and weather data to tell farmers what to plant, when, and why. In their language.",
    image: "/images/agriinsight-612x612.webp",
    imageAlt: "Green crop field seen from above",
    metaTitle: "AgriInsights | AI Crop Advisory (In Development) — MetaMersist",
    metaDescription:
      "AgriInsights is MetaMersist's AI crop advisory in development — satellite imagery, soil profiles, and weather data combined into vernacular recommendations for farmers.",
    stats: [
      { label: "Status", value: "In development" },
      { label: "Target launch", value: "Within 12 months" },
      { label: "Architecture", value: "RAG + Agents" },
    ],
    featuresBadge: "What it will do",
    featuresTitle: "Three data streams. One clear recommendation.",
    features: [
      {
        icon: Satellite,
        title: "Satellite Imagery",
        description:
          "Field-level views from satellite data feed directly into the advisory models.",
      },
      {
        icon: Sprout,
        title: "Soil Profiles",
        description:
          "Soil composition and health data ground every recommendation in the reality of the field.",
      },
      {
        icon: CloudSun,
        title: "Weather Intelligence",
        description:
          "Seasonal and short-range weather signals shape what to plant and when to plant it.",
      },
      {
        icon: MessagesSquare,
        title: "Vernacular Advisory",
        description:
          "Recommendations delivered conversationally, in the farmer's own language — not English-only dashboards.",
      },
      {
        icon: Brain,
        title: "Proven Architecture",
        description:
          "Built on the same RAG and LangGraph agent pattern already running in production in LegalMind AI.",
      },
      {
        icon: Cpu,
        title: "GPU-Scale Inference",
        description:
          "Designed for GPU-accelerated inference from day one, so advisory stays fast and affordable at scale.",
      },
    ],
    stepsBadge: "How it will work",
    stepsTitle: "From data to decision",
    steps: [
      {
        title: "Ingest the field",
        description:
          "Satellite imagery, soil profiles, and weather data are combined for the farmer's specific location.",
      },
      {
        title: "Agents reason over the data",
        description:
          "The same agent architecture behind LegalMind weighs crop options against conditions and seasonality.",
      },
      {
        title: "Advise in plain language",
        description:
          "The farmer gets a clear recommendation — which crop, when, and why — in their language.",
      },
    ],
    stack: ["Satellite Data", "Deep Learning", "RAG + LangGraph", "Vernacular LLMs", "GPU Inference"],
    cta: {
      heading: "Crop advisory for the next 100M farmers.",
      sub: "Launching within 12 months. Partner with us to shape it.",
    },
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return project;
}
