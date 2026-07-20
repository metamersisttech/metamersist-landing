import {
  Tractor,
  Users,
  Scale,
  BarChart3,
  Brain,
  BadgeCheck,
  Cpu,
  Eye,
  Code2,
  Zap,
  TrendingUp,
  Network,
  Rocket,
} from "lucide-react";

export const navigation = {
  links: [
    { label: "Solutions", href: "/#solutions" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  signIn: { label: "Contact", href: "/#contact" },
  cta: { label: "Get Started", href: "/#solutions" },
};

export const hero = {
  badge: "Now Live — LegalMind AI · RAG · LangGraph Agents · AgriAI",
  badgeMobile: "Now Live — AI-Powered Products",
  headline: "AI that transforms",
  rotatingWords: ["Agriculture.", "Legal Access.", "Communities.", "Rural India."],
  subheading:
    "LLM-powered AI platforms for agriculture and legal access. Conversational agents, intelligent retrieval, and data-driven insights — built to scale across India.",
  primaryCta: { label: "Explore Solutions", href: "#solutions" },
  secondaryCta: { label: "Contact Us", href: "#contact" },
  dashboard: {
    title: "MetaMersist AI Platform",
    subtitle: "GPU-accelerated models",
    metrics: [
      { label: "AI Models Live", value: "6+" },
      { label: "Active Users", value: "2.4K+" },
      { label: "Avg Inference", value: "<500ms" },
      { label: "GPU-Trained", value: "100%" },
    ],
  },
};

export const featureIntro = {
  headline: {
    before: "Built on AI,",
    emojis: ["🧠", "⚡", "🔬"],
    after: "not just software.",
  },
  features: [
    { icon: Brain, text: "LangGraph-powered AI agents that reason across legal and agricultural knowledge." },
    { icon: Eye, text: "Intelligent retrieval that surfaces answers from decades of Indian legal precedents." },
    { icon: Code2, text: "RAG-powered language AI making expert legal guidance accessible in plain language." },
  ],
};

export const products = {
  badge: "Our AI Products",
  badgeColor: "orange" as const,
  title: "AI Built for Real Problems",
  description:
    "From farm to courtroom, our GPU-accelerated models solve the problems traditional software can't.",
  ctaText: "Learn More",
  ctaHref: "#about",
  cards: [
    {
      icon: Tractor,
      title: "FarmerApp",
      description:
        "Direct livestock marketplace for farmers — no middlemen, transparent pricing, and fair market access. AI-powered features including disease detection and price forecasting on the roadmap.",
      bgImage: "/images/farmerapp-bg-612x612.jpg",
      href: "/farmerapp",
    },
    {
      icon: Users,
      title: "Flayr",
      description:
        "AI-powered social platform that learns your preferences to suggest meetups, events, and connections that matter to you.",
      bgImage: "/images/flayr.jpg",
      href: "/flayr",
    },
    {
      icon: Scale,
      title: "LegalMind AI",
      description:
        "RAG-powered legal AI with LangGraph agents, indexing the Indian legal corpus. Draft cases, retrieve precedents, and get citation-backed answers — built for advocates practising in Indian courts.",
      bgImage: "/images/leagalmind-612x612.webp",
      href: "/legalmind",
    },
    {
      icon: BarChart3,
      title: "AgriInsights",
      description:
        "AI-powered crop advisory analyzing satellite imagery, soil profiles, and weather data to recommend the right crop at the right time. In development.",
      bgImage: "/images/agriinsight-612x612.webp",
      href: "/agriinsights",
    },
  ],
};

export const featureSection = {
  badge: "Our Technology",
  badgeColor: "purple" as const,
  title: "AI-First — Built on Intelligent Agents",
  description:
    "Every product is AI-native. LangGraph-powered legal agents, RAG-based intelligent retrieval, and conversational AI — built to serve agriculture and legal sectors across India, and scaling toward GPU inference.",
  ctaText: "Learn More",
  ctaHref: "#about",
  features: [
    { icon: Eye, label: "Computer Vision" },
    { icon: Code2, label: "LLM Fine-tuning" },
    { icon: Zap, label: "Real-Time Inference" },
    { icon: TrendingUp, label: "Predictive Models" },
    { icon: Cpu, label: "GPU Acceleration" },
    { icon: Network, label: "Edge Deployment" },
  ],
};

export const getStarted = {
  headline: {
    main: "Ready to build with AI?",
    sub: "Partner with us today.",
  },
  features: [
    {
      title: "GPU-Ready",
      description: "Architecture designed for GPU-scale inference — built to move from API to self-hosted LLMs via NIM.",
      icon: Cpu,
    },
    {
      title: "Production AI",
      description: "Live AI pipelines in production — LangGraph agents and RAG retrieval serving real users today.",
      icon: Rocket,
    },
    {
      title: "AI-Powered",
      description: "Intelligent models that learn, adapt, and improve with every user interaction.",
      icon: Brain,
    },
    {
      title: "Expert Team",
      description: "15+ years of enterprise, fintech & deep learning expertise.",
      icon: BadgeCheck,
    },
  ],
  cta: { label: "Get in Touch", href: "#contact" },
};

export const footer = {
  tagline: "AI that creates impact.",
  linkColumns: [
    {
      title: "Products",
      links: [
        { label: "FarmerApp", href: "/farmerapp" },
        { label: "Flayr", href: "/flayr" },
        { label: "LegalMind AI", href: "/legalmind" },
        { label: "AgriInsights", href: "/agriinsights" },
        { label: "About Us", href: "/#about" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "FarmerApp Privacy", href: "/farmerapp/privacy-policy" },
        { label: "Flayr Privacy", href: "/flayr/privacy-policy" },
        { label: "LegalMind Privacy", href: "/legalmind/privacy-policy" },
        { label: "Data Deletion", href: "/farmerapp/delete-policy" },
      ],
    },
  ],
  contact: {
    phone: "+91 8087080072",
    email: "support@metamersist.com",
  },
  copyright: "Made with purpose by MetaMersist Technologies Pvt. Ltd.",
};
