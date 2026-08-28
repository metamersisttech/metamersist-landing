import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "./components/LenisProvider";
import { company } from "./site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Site metadata — WEBSITE_BLUEPRINT_V1.md §16.1.
 *
 * The previous title and description ("AI-Powered AgriTech & LegalTech
 * Platform", "GPU-accelerated AI platforms ... deep learning") are removed:
 * they were both inaccurate (Flayr is neither AgriTech nor LegalTech) and
 * asserted infrastructure MetaMersist does not operate. The 13-entry
 * `keywords` array is removed — no ranking value.
 */
const TITLE = "MetaMersist — technology for systems where information is trapped";
const DESCRIPTION =
  "MetaMersist is a founder-backed technology venture. We find systems where the information, expertise or access people need is trapped behind friction, intermediaries or complexity — and build products that unlock it. Shivaar, LegalNib and Flayr are live.";

export const metadata: Metadata = {
  metadataBase: new URL("https://metamersist.com"),
  title: {
    default: TITLE,
    template: `%s — ${company.name}`,
  },
  description: DESCRIPTION,
  authors: [{ name: company.legalName }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // No forced colorScheme. The previous layout pinned light mode with
    // `!important`, overriding the visitor's OS preference; the token set in
    // globals.css honours `prefers-color-scheme` instead.
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
