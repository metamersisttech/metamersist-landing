import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Flayr Child Safety Standards | Metamersist",
  description:
    "Flayr's published standards against child sexual abuse and exploitation (CSAE), our in-app reporting process, and how to reach our designated point of contact.",
};

export default function FlayrSafetyStandards() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sky hover:text-sky-light transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
          Flayr Child Safety Standards
        </h1>
        <p className="text-text-muted mb-8">Effective date: 27 July 2026</p>

        <div className="prose prose-gray max-w-none space-y-8">

          {/* 1. Zero Tolerance */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              1. Zero Tolerance Policy
            </h2>
            <p className="text-text-muted leading-relaxed">
              Metamersist Technologies Pvt. Ltd. (&quot;Metamersist,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) has zero tolerance for child sexual abuse and exploitation (CSAE) of any kind on Flayr. This includes child sexual abuse material (CSAM), grooming, sextortion, trafficking, and any other content or behavior that endangers a minor. Any account found to engage in or facilitate this activity is permanently banned, its content is removed, and the matter is referred to law enforcement as described below.
            </p>
          </section>

          {/* 2. How to Report */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              2. How to Report a Concern
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              Anyone — a Flayr user or not — can report a child safety concern:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>
                <strong>In the app:</strong> open the profile, signal, or content in question, choose <strong>Report</strong>, and select <strong>&quot;Child safety concern&quot;</strong> from the reason list.
              </li>
              <li>
                <strong>By email:</strong> contact{" "}
                <a href="mailto:info@metamersist.com?subject=Flayr%20child%20safety%20report" className="text-sky hover:underline">
                  info@metamersist.com
                </a>{" "}
                with as much detail as you can provide (account name/link, description, screenshots).
              </li>
            </ul>
          </section>

          {/* 3. Review process */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              3. How Reports Are Handled
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              Reports flagged as child safety concerns are placed in a separate, high-priority queue and targeted for initial review within <strong>1 hour</strong> of submission — far faster than our general report queue (24 hours). On review, we:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>Immediately suspend the reported account and remove the reported content pending investigation</li>
              <li>Preserve the reported content and associated account records as evidence</li>
              <li>Escalate confirmed or suspected CSAM/CSAE to the appropriate authorities (Section 4)</li>
              <li>Permanently ban accounts confirmed to have violated this policy</li>
            </ul>
          </section>

          {/* 4. Reporting to authorities */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              4. Reporting to Authorities
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              Flayr operates in India. Confirmed or suspected CSAM/CSAE is reported to:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>
                India&apos;s National Cyber Crime Reporting Portal (
                <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="text-sky hover:underline">cybercrime.gov.in</a>
                ) and the 1930 cybercrime helpline
              </li>
              <li>
                The NCMEC CyberTipline (
                <a href="https://report.cybertip.org" target="_blank" rel="noopener noreferrer" className="text-sky hover:underline">report.cybertip.org</a>
                ), which accepts reports internationally
              </li>
              <li>Local law enforcement, where a credible and immediate risk to a child is identified</li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-3">
              We cooperate with valid law enforcement requests related to child safety and retain relevant records to support investigations, consistent with our{" "}
              <Link href="/flayr/privacy-policy" className="text-sky hover:underline">privacy policy</Link>.
            </p>
          </section>

          {/* 5. Point of contact */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              5. Designated Point of Contact
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <p className="text-foreground font-medium mb-1">
                Metamersist Technologies Pvt. Ltd.
              </p>
              <p className="text-text-muted text-sm mb-3">
                Point of contact for CSAM prevention practices and compliance
              </p>
              <p className="text-text-muted">
                Email:{" "}
                <a href="mailto:info@metamersist.com" className="text-sky hover:underline">
                  info@metamersist.com
                </a>
              </p>
            </div>
          </section>

          {/* 6. Changes */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              6. Changes to These Standards
            </h2>
            <p className="text-text-muted leading-relaxed">
              We may update these standards from time to time to reflect changes in our product or legal obligations. The effective date at the top of this page reflects the most recent revision.
            </p>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sky hover:text-sky-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
