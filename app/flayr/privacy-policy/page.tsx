import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Flayr Privacy Policy | Metamersist",
  description:
    "Privacy Policy for Flayr — learn how we collect, use, and protect your data when you use our social nightlife and meetup app.",
};

export default function FlayrPrivacyPolicy() {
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
          Flayr Privacy Policy
        </h1>
        <p className="text-text-muted mb-8">Effective date: 14 July 2026</p>

        <div className="prose prose-gray max-w-none space-y-8">

          {/* 1. Introduction & Scope */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              1. Introduction &amp; Scope
            </h2>
            <p className="text-text-muted leading-relaxed">
              Metamersist Technologies Pvt. Ltd. (&quot;Metamersist,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the Flayr mobile application (package ID: <span className="font-mono text-sm">com.flayr.app</span>, version 1.0.1). Flayr is a social nightlife and meetup app for friend groups currently operating in Pune and Mumbai, India.
            </p>
            <p className="text-text-muted leading-relaxed mt-4">
              This Privacy Policy explains what data we collect, why we collect it, who we share it with, and what rights you have over it. It applies to all users of the Flayr Android and iOS apps and any associated backend services we operate. By creating an account you agree to this policy. If you do not agree, please do not use the App.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              2. Information We Collect
            </h2>

            <h3 className="text-lg font-medium text-foreground mb-2">2.1 User Profile</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Mobile phone number (primary identifier, E.164 format)</li>
              <li>Full name and profile photo (JPEG/PNG/WebP/GIF, resized to 400×400 px)</li>
              <li>Bio (up to 160 characters) and city</li>
              <li>UPI ID (optional — used only for displaying peer-to-peer bill split details; never processed by us)</li>
              <li>Privacy level preference, notification preferences</li>
              <li>Expo push notification token, account creation and last login timestamps</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.2 Social Circles (&quot;Chapters&quot;)</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Chapter name, emoji, type (e.g. college, work, hobby), and active years</li>
              <li>Member list — user IDs and nicknames within the circle</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.3 Signals (Hangout Invitations)</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Area and city of the planned hangout</li>
              <li>Scheduled date and time, and a free-text vibe note (up to 200 characters)</li>
              <li>Attendance responses (interested / maybe / unavailable) from invited members</li>
              <li>Check-in records — whether you attended, verified by QR/token scan at the venue (not by GPS tracking)</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.4 Venue Bookings</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Venue name, headcount, booking date, and special notes</li>
              <li>Estimated total and Razorpay order ID (created when payment is initiated)</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.5 Bill Splits</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Per-person amounts, settlement status and timestamps</li>
              <li>UPI payment reference — user-supplied proof of a manual payment; we record this string but do not process the payment ourselves</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.6 Memories</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4 mb-6">
              <li>Text note, photo, mood tag (e.g. &quot;great,&quot; &quot;fun&quot;), and optional tagged friend for post-meetup memories</li>
            </ul>

            <h3 className="text-lg font-medium text-foreground mb-2">2.7 Contact Discovery</h3>
            <p className="text-text-muted leading-relaxed mb-3">
              To help you find friends, the app can optionally hash your phone contacts on-device using SHA-256 before sending them to our server. The server compares these hashes against existing user accounts to identify mutual contacts. Raw contact data never leaves your device and is never stored by us — hashes are discarded immediately after the comparison.
            </p>

            <h3 className="text-lg font-medium text-foreground mb-2">2.8 Security &amp; Administrative Data</h3>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>Refresh token hashes (bcrypt) for session management</li>
              <li>Rate-limit counters and OTP state (stored in Redis with automatic expiry)</li>
              <li>Audit log of admin actions affecting your account (actor, action, timestamp, IP, user agent)</li>
              <li>Suspension status, block list, and reports filed by or against your account</li>
            </ul>
          </section>

          {/* 3. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>To authenticate you and manage your account and sessions securely</li>
              <li>To power core features: signals, chapters, venue discovery, bookings, bill splits, and memories</li>
              <li>To help you find friends from your contacts using privacy-preserving hashing</li>
              <li>To display venue locations on a map using geocoded venue addresses (not your GPS)</li>
              <li>To send push notifications about signals, RSVPs, and social updates within daily limits</li>
              <li>To process venue booking payments via Razorpay</li>
              <li>To detect and prevent fraud, abuse, and security incidents</li>
              <li>To track crashes and errors for stability improvements (via Sentry)</li>
              <li>To comply with applicable laws and respond to legal requests</li>
            </ul>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              4. Third-Party Services &amp; Data Sharing
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              We use the following service providers, each receiving only the minimum data necessary for their function:
            </p>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Twilio (United States)</p>
                <p className="text-text-muted text-sm mt-1">Sends one-time passwords via SMS for phone-based login. Receives your phone number during the OTP flow.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Google Firebase (United States)</p>
                <p className="text-text-muted text-sm mt-1">Optional alternative phone authentication path. Firebase ID tokens are verified server-side and immediately invalidated (single-use).</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Expo Push Service (United States)</p>
                <p className="text-text-muted text-sm mt-1">Delivers in-app push notifications. Receives your device push token and notification payload. Capped at 5 notifications per user per day; quiet hours 11 PM–8 AM IST.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">AWS S3 — ap-south-1 (India)</p>
                <p className="text-text-muted text-sm mt-1">Stores profile avatars and memory photos. Data is hosted in India&apos;s AWS region.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Razorpay (India)</p>
                <p className="text-text-muted text-sm mt-1">Processes venue booking payments. Card and banking details are handled solely by Razorpay — we receive only order and payment IDs.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Ola Maps / Krutrim (India)</p>
                <p className="text-text-muted text-sm mt-1">Converts venue addresses to map coordinates for display. Receives venue address strings only — not your personal location.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Sentry (United States)</p>
                <p className="text-text-muted text-sm mt-1">Crash reporting and error monitoring, with 10% performance sampling. May receive anonymised device and error context.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="font-medium text-foreground">Meta / WhatsApp (United States)</p>
                <p className="text-text-muted text-sm mt-1">Infrastructure is in place for future WhatsApp notifications. This channel is <strong>not currently active</strong> and no data is sent to Meta at this time.</p>
              </div>
            </div>
            <p className="text-text-muted leading-relaxed mt-4">
              We do not sell, rent, or trade your personal data. We may disclose information if required by law, court order, or a government authority, or to protect the safety of our users.
            </p>
          </section>

          {/* 5. Location Data */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              5. Location Data
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              We do <strong>not</strong> track or store your real-time GPS location. Here is exactly how location is handled in each feature:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li><strong>Signals:</strong> You type or select a neighbourhood name from a list — this text string is stored, not your coordinates.</li>
              <li><strong>Venue maps:</strong> Venue addresses are geocoded by Ola Maps to produce latitude/longitude for display. This is venue data, not your location.</li>
              <li><strong>Near Me filter:</strong> Your device&apos;s GPS is used momentarily to reverse-geocode the nearest area name. This coordinate is never sent to our servers and is not stored.</li>
            </ul>
          </section>

          {/* 6. Push Notifications */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              6. Push Notifications
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              We send push notifications for: new signal alerts, friend RSVP updates, signal confirmations and expiry, memory prompts, reconnect nudges, and chapter membership updates.
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>Hard cap: maximum 5 notifications per user per day</li>
              <li>Quiet hours: no notifications sent between 11:00 PM and 8:00 AM IST</li>
              <li>You can manage preferences in-app at Profile → Notifications, or through your device OS settings</li>
              <li>If your device token becomes invalid, we remove it from our servers automatically</li>
            </ul>
          </section>

          {/* 7. Data Retention */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              7. Data Retention
            </h2>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li><strong>Active accounts:</strong> data is retained for as long as your account is active</li>
              <li><strong>Deleted accounts:</strong> your account is soft-deleted and retained for 180 days to support account recovery by the original SIM holder; after 180 days the phone number slot is freed for re-registration</li>
              <li><strong>OTP state:</strong> auto-expires after 5 minutes (Redis TTL)</li>
              <li><strong>Rate-limit counters:</strong> auto-expire after 10–24 hours (Redis TTL)</li>
              <li><strong>Refresh token records:</strong> auto-purged after 30 days</li>
              <li><strong>Notification logs:</strong> retained for operational observability; no fixed purge schedule</li>
            </ul>
          </section>

          {/* 8. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              8. Your Rights (DPDPA)
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              Under India&apos;s Digital Personal Data Protection Act (DPDPA), you have the following rights:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li><strong>Access:</strong> Download a full export of your data (profile, chapters, signals, bill splits, audit events) from the App or via <span className="font-mono text-sm">/api/users/data-export</span></li>
              <li><strong>Correction:</strong> Edit your name, bio, city, avatar, UPI ID, notification preferences, and privacy level directly in the App</li>
              <li><strong>Deletion:</strong> Delete your account in-app; a 180-day recovery window applies before permanent erasure</li>
              <li><strong>Withdraw consent:</strong> Turn off push notifications in-app (Profile → Notifications) or via your device OS settings at any time</li>
              <li><strong>Grievance redressal:</strong> Contact our Grievance Officer at the address below</li>
            </ul>
          </section>

          {/* 9. Children's Privacy */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              9. Children&apos;s Privacy
            </h2>
            <p className="text-text-muted leading-relaxed">
              Flayr is intended exclusively for users aged 18 and above. We do not knowingly collect personal data from anyone under 18. If we become aware that a minor has registered, we will promptly delete that account and all associated data.
            </p>
          </section>

          {/* 10. Changes to This Policy */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              10. Changes to This Policy
            </h2>
            <p className="text-text-muted leading-relaxed">
              We may update this Privacy Policy from time to time. When we do, we will revise the effective date at the top of this page and, where changes are material, notify you via in-app notification or push alert. Continued use of the App after the updated policy takes effect constitutes your acceptance of the revised terms.
            </p>
          </section>

          {/* 11. Contact Us */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              11. Contact Us
            </h2>
            <p className="text-text-muted leading-relaxed mb-4">
              For privacy queries, data access or deletion requests, or any concerns about this policy, please contact our Grievance Officer:
            </p>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <p className="text-foreground font-medium mb-1">
                Metamersist Technologies Pvt. Ltd.
              </p>
              <p className="text-text-muted text-sm mb-3">
                Grievance Officer — Privacy &amp; Data Protection
              </p>
              <p className="text-text-muted">
                Email:{" "}
                <a href="mailto:metamersist@gmail.com" className="text-sky hover:underline">
                  metamersist@gmail.com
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
