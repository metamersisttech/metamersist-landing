import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "./components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metamersist.com"),
  title: "MetaMersist | AI-Powered AgriTech & LegalTech Platform",
  description:
    "MetaMersist builds GPU-accelerated AI platforms — computer vision for agri, fine-tuned LLMs for legal, and deep learning for crop advisory. AI startup from India.",
  keywords: [
    "AI startup India",
    "deep learning",
    "computer vision",
    "LLM fine-tuning",
    "GPU acceleration",
    "machine learning",
    "NLP",
    "PyTorch",
    "agritech AI",
    "legaltech AI",
    "agriculture technology",
    "livestock AI",
    "crop advisory AI",
  ],
  authors: [{ name: "MetaMersist Technologies Pvt. Ltd." }],
  openGraph: {
    title: "MetaMersist | AI-Powered AgriTech & LegalTech Platform",
    description:
      "GPU-accelerated AI platforms — computer vision for agri, fine-tuned LLMs for legal, and deep learning for crop advisory. AI startup from India.",
    type: "website",
    locale: "en_IN",
    siteName: "MetaMersist",
  },
  twitter: {
    card: "summary_large_image",
    title: "MetaMersist | AI-Powered AgriTech & LegalTech Platform",
    description:
      "GPU-accelerated AI platforms — computer vision for agri, fine-tuned LLMs for legal, and deep learning for crop advisory. AI startup from India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
