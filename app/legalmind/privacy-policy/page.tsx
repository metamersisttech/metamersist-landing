import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "LegalMind Privacy Policy | Metamersist",
  description:
    "Privacy Policy for LegalMind — learn how we collect, use, and protect your data when you use our AI-powered legal drafting platform.",
};

export default function LegalMindPrivacyPolicy() {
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
          LegalMind Privacy Policy
        </h1>
        <p className="text-text-muted mb-8">
          Last updated: July 2025
        </p>

        <div className="prose prose-gray max-w-none space-y-8">

          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              1. Introduction
            </h2>
            <p className="text-text-muted leading-relaxed">
              Metamersist Technologies Pvt. Ltd. (&quot;Metamersist,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the LegalMind mobile application (the &quot;App&quot;). LegalMind is an AI-powered legal document drafting platform designed exclusively for licensed advocates practising in Indian courts.
            </p>
            <p className="text-text-muted leading-relaxed mt-4">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use LegalMind. Please read it carefully. By registering and using the App, you agree to the practices described here. If you do not agree, please do not access or use the App.
            </p>
            <p className="text-text-muted leading-relaxed mt-4">
              This policy applies to information collected through the LegalMind Android application and any associated backend services operated by Metamersist.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              2. Information We Collect
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-2">
              2.1 Account & Identity Information
            </h3>
            <p className="text-text-muted leading-relaxed mb-3">
              When you register for LegalMind, we collect:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Mobile phone number (used for OTP-based authentication)</li>
              <li>Email address (used for magic-link sign-in)</li>
              <li>Full name and display name</li>
              <li>Bar council enrolment number and state bar association</li>
              <li>Practice area and court preferences</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">
              2.2 Case & Document Content
            </h3>
            <p className="text-text-muted leading-relaxed mb-3">
              To generate legal documents, we collect and process:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Case facts, party names, dates, and court details you enter</li>
              <li>Documents you upload (PDFs, images) for AI-assisted fact extraction</li>
              <li>Drafted documents and revision history stored within the App</li>
              <li>Case notes, client information, hearing schedules, and timeline entries</li>
            </ul>
            <p className="text-text-muted leading-relaxed mb-6">
              <strong>Important:</strong> Before transmitting any case content to our AI provider, we automatically redact personally identifiable details — phone numbers, email addresses, and ID numbers are replaced with placeholder tokens server-side. The redacted text is what is sent for AI processing.
            </p>

            <h3 className="text-lg font-medium text-foreground mb-2">
              2.3 Voice Recordings
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              With your explicit permission, the App records your voice when you use the voice intake feature. Audio is transmitted to our voice transcription provider (Sarvam AI) for conversion to text. We do not store the raw audio recording after transcription is complete. The resulting text (extracted case facts) is stored as part of your case record.
            </p>

            <h3 className="text-lg font-medium text-foreground mb-2">
              2.4 Payment & Transaction Information
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              When you recharge your in-app wallet, payments are processed by Razorpay. We do not store full card numbers or CVV details. We receive and retain:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Razorpay Order ID and Payment ID (for verification)</li>
              <li>Recharge amount, timestamp, and wallet transaction history</li>
              <li>Document generation credit usage history</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">
              2.5 Device & Usage Information
            </h3>
            <p className="text-text-muted leading-relaxed mb-3">
              We automatically collect technical information to operate and improve the App:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>Device type, operating system version, and unique device identifiers</li>
              <li>App version and session activity logs</li>
              <li>Crash reports and error diagnostics</li>
              <li>Feature usage patterns (which document types are generated)</li>
            </ul>
          </section>

          {/* 3. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              We use collected information for the following purposes:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>To authenticate you and maintain your account securely</li>
              <li>To generate AI-assisted legal documents based on your case facts</li>
              <li>To transcribe voice intake and extract structured case facts</li>
              <li>To process wallet recharges and debit credits for document generation</li>
              <li>To store and manage your cases, clients, hearings, and documents</li>
              <li>To enforce daily usage caps and prevent fraudulent activity</li>
              <li>To send notifications about hearings, document status, and account activity</li>
              <li>To provide customer support and respond to enquiries</li>
              <li>To improve App functionality, fix bugs, and develop new features</li>
              <li>To comply with applicable laws and legal obligations</li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-4">
              We do not use your case content or client data for training AI models.
            </p>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              4. Third-Party Services & Data Sharing
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              LegalMind relies on the following third-party service providers to operate. Each provider receives only the minimum data necessary for their function:
            </p>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Anthropic (United States)</p>
                <p className="text-text-muted text-sm mt-1">AI processing for document generation. Receives redacted case content (PII removed). Governed by Anthropic&apos;s usage policies.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Google Firebase (United States)</p>
                <p className="text-text-muted text-sm mt-1">Authentication — phone OTP and email magic-link sign-in. Governed by Google&apos;s Privacy Policy.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Razorpay (India)</p>
                <p className="text-text-muted text-sm mt-1">Payment processing for wallet recharges. Card and banking details handled solely by Razorpay; we receive only order and payment IDs. Governed by Razorpay&apos;s Privacy Policy.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Sarvam AI (India)</p>
                <p className="text-text-muted text-sm mt-1">Voice transcription in Indian languages. Receives audio recordings only during active transcription; raw audio is not retained after the call completes.</p>
              </div>
            </div>
            <p className="text-text-muted leading-relaxed mt-4">
              We do not sell, rent, or trade your personal information to any third party. We may disclose information if required by law, court order, or government authority, or to protect the rights and safety of our users.
            </p>
          </section>

          {/* 5. Camera & Microphone Permissions */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              5. Device Permissions
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-foreground mb-2">Camera</h3>
                <p className="text-text-muted leading-relaxed">
                  The App requests camera access to scan eCourt QR codes printed on court documents, enabling instant retrieval of case information. Camera access is used solely for QR code scanning and no images are stored or transmitted.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground mb-2">Microphone</h3>
                <p className="text-text-muted leading-relaxed">
                  The App requests microphone access for the voice intake feature. Audio is recorded only when you initiate a voice session and is immediately transcribed. Raw audio is not stored on-device or on our servers after transcription.
                </p>
              </div>
            </div>
            <p className="text-text-muted leading-relaxed mt-4">
              You may revoke these permissions at any time through your device settings. Revoking permissions will disable the respective features but will not affect other App functionality.
            </p>
          </section>

          {/* 6. Data Security */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              6. Data Security
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              We implement the following technical and organisational safeguards:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>All data transmitted between the App and our servers is encrypted using HTTPS/TLS</li>
              <li>Authentication uses short-lived JWT access tokens (15-minute expiry) and 30-day refresh tokens stored in encrypted device storage</li>
              <li>PII (phone numbers, emails, ID numbers) is redacted from case content before AI processing</li>
              <li>Sensitive credentials are never stored in application source code</li>
              <li>Daily usage caps limit exposure in the event of account compromise</li>
              <li>Admin actions are logged in an immutable audit trail</li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-4">
              No method of electronic transmission or storage is 100% secure. While we take every reasonable precaution, we cannot guarantee absolute security of your information.
            </p>
          </section>

          {/* 7. Data Retention */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              7. Data Retention
            </h2>
            <p className="text-text-muted leading-relaxed">
              We retain your account and case data for as long as your account remains active or as needed to provide you our services. Upon account deletion:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mt-3">
              <li>Personal account data (name, phone, email) is deleted within 30 days</li>
              <li>Case content and generated documents are deleted within 30 days</li>
              <li>Transaction records may be retained for up to 7 years to comply with applicable financial regulations</li>
              <li>Anonymised, aggregated usage statistics may be retained indefinitely</li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-4">
              Voice recordings are not retained after transcription is complete. Uploaded documents are stored only as long as your account is active.
            </p>
          </section>

          {/* 8. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              8. Your Rights
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              You have the following rights with respect to your personal data:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li><strong>Access:</strong> Request a copy of all personal data we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated personal data</li>
              <li><strong>Data portability:</strong> Request your case data in a machine-readable format</li>
              <li><strong>Withdraw consent:</strong> Revoke camera or microphone permissions at any time via device settings</li>
              <li><strong>Objection:</strong> Object to processing of your data for purposes beyond service delivery</li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-4">
              To exercise any of these rights, please contact us at the address below. We will respond within 30 days.
            </p>
          </section>

          {/* 9. Children's Privacy */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              9. Children&apos;s Privacy
            </h2>
            <p className="text-text-muted leading-relaxed">
              LegalMind is intended exclusively for licensed legal professionals and is not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has registered, we will promptly delete that account and its associated data.
            </p>
          </section>

          {/* 10. AI-Generated Content Disclaimer */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              10. AI-Generated Content & Professional Responsibility
            </h2>
            <p className="text-text-muted leading-relaxed">
              All documents generated by LegalMind are AI-assisted drafts. They are not legal advice. You, as the licensed advocate, are solely responsible for reviewing, certifying, and filing any document generated through the App. LegalMind attaches an AI Disclosure Certificate to every exported PDF to support compliance with bar council guidelines on AI-assisted work.
            </p>
          </section>

          {/* 11. Cross-Border Data Transfers */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              11. Cross-Border Data Transfers
            </h2>
            <p className="text-text-muted leading-relaxed">
              Redacted case content is processed by Anthropic, whose servers are located in the United States. Authentication is handled by Google Firebase, also operating internationally. By using LegalMind, you consent to the transfer of your (redacted) data to these international providers under their respective data processing agreements.
            </p>
          </section>

          {/* 12. Changes */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              12. Changes to This Privacy Policy
            </h2>
            <p className="text-text-muted leading-relaxed">
              We may update this Privacy Policy from time to time. When we do, we will revise the &quot;Last updated&quot; date at the top of this page and, where the changes are material, notify you via in-app notification or email. Continued use of the App after changes take effect constitutes your acceptance of the revised policy.
            </p>
          </section>

          {/* 13. Contact */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              13. Contact Us
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              For privacy-related queries, data access or deletion requests, or any concerns about this policy, please contact our Data Officer:
            </p>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <p className="text-foreground font-medium mb-1">
                Metamersist Technologies Pvt. Ltd.
              </p>
              <p className="text-text-muted text-sm mb-3">
                Grievance Officer — Privacy & Data Protection
              </p>
              <p className="text-text-muted">
                Email:{" "}
                <a href="mailto:support@metamersist.com" className="text-sky hover:underline">
                  support@metamersist.com
                </a>
              </p>
              <p className="text-text-muted">
                Phone:{" "}
                <a href="tel:+918087080072" className="text-sky hover:underline">
                  +91 80870 80072
                </a>
              </p>
              <p className="text-text-muted mt-2 text-sm">
                We aim to acknowledge all privacy requests within 72 hours and resolve them within 30 days.
              </p>
            </div>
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
