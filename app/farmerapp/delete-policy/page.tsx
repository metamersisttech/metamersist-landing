"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  Heart,
  AlertTriangle,
  Loader2,
  Clock,
  Shield,
  XCircle,
} from "lucide-react";

function DeletePolicyContent() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("user_id");

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleDeleteAccount = async () => {
    if (!userId) {
      setResult({
        success: false,
        message: "User ID is required. Please access this page from the app.",
      });
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account? This action cannot be undone."
    );

    if (!confirmed) return;

    setIsLoading(true);
    setResult(null);

    try {
      const API_URL =
        process.env.NEXT_PUBLIC_FARMERAPP_API_URL || "http://34.72.231.118";

      const response = await fetch(`${API_URL}/api/auth/delete-account/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: userId }),
      });

      const data = await response.json();

      setResult({
        success: data.success,
        message:
          data.message ||
          (data.success
            ? "Your account has been scheduled for deletion."
            : "Failed to delete account. Please try again."),
      });
    } catch {
      setResult({
        success: false,
        message:
          "Unable to connect to the server. Please check your internet connection and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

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

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-100 rounded-full">
            <Lock className="w-6 h-6 text-orange-600" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Account Deletion Policy
          </h1>
        </div>

        {/* Intro */}
        <p className="text-text-muted leading-relaxed mb-8">
          FarmerApp allows you to permanently delete your account and associated
          data. This document explains what happens when you delete your account
          and what data is affected.
        </p>

        <div className="space-y-10">
          {/* How to Delete Your Account */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              How to Delete Your Account
            </h2>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="font-medium text-foreground mb-2">
                  Option 1: In-App Deletion
                </h3>
                <ol className="list-decimal list-inside text-text-muted space-y-1 ml-2">
                  <li>Open FarmerApp</li>
                  <li>
                    Go to <strong>Profile</strong> → <strong>Settings</strong> →{" "}
                    <strong>Delete Account</strong>
                  </li>
                  <li>Confirm your decision</li>
                  <li>Your account will be scheduled for deletion</li>
                </ol>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="font-medium text-foreground mb-2">
                  Option 2: Via This Page
                </h3>
                <p className="text-text-muted mb-4">
                  Click the &quot;Permanently Delete Account&quot; button below
                  to request account deletion.
                </p>

                {!userId && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-yellow-800 text-sm">
                        No user ID found. Please access this page from within
                        the FarmerApp to delete your account.
                      </p>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleDeleteAccount}
                  disabled={isLoading || !userId}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Permanently Delete Account"
                  )}
                </button>

                {result && (
                  <div
                    className={`mt-4 p-4 rounded-lg ${
                      result.success
                        ? "bg-green-50 border border-green-200"
                        : "bg-red-50 border border-red-200"
                    }`}
                  >
                    <p
                      className={
                        result.success ? "text-green-800" : "text-red-800"
                      }
                    >
                      {result.message}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="font-medium text-foreground mb-2">
                  Option 3: Contact Support
                </h3>
                <p className="text-text-muted">
                  Email{" "}
                  <a
                    href="mailto:support@metamersist.com"
                    className="text-sky hover:underline font-medium"
                  >
                    support@metamersist.com
                  </a>{" "}
                  with your registered phone number and request to delete your
                  account.
                </p>
              </div>
            </div>
          </section>

          {/* What Happens When You Delete */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              What Happens When You Delete Your Account
            </h2>

            {/* Immediately Deleted */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-red-600" />
                <h3 className="font-medium text-foreground">
                  Immediately Deleted (Within 24 Hours)
                </h3>
              </div>
              <p className="text-text-muted mb-3">
                The following personal information is{" "}
                <strong>permanently removed</strong> from our systems
                immediately:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-red-100">
                    <tr>
                      <th className="text-left px-4 py-2 text-red-900 font-medium">
                        Data Type
                      </th>
                      <th className="text-left px-4 py-2 text-red-900 font-medium">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-red-800">
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">Email Address</td>
                      <td className="px-4 py-2">
                        Your registered email is anonymized
                      </td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">Phone Number</td>
                      <td className="px-4 py-2">Your phone number is removed</td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">Full Name</td>
                      <td className="px-4 py-2">
                        Your name is replaced with &quot;Deleted User&quot;
                      </td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">Profile Picture</td>
                      <td className="px-4 py-2">Your profile photo is deleted</td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">
                        Identification Documents
                      </td>
                      <td className="px-4 py-2">
                        Any KYC/ID documents are deleted
                      </td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">
                        Address &amp; Location
                      </td>
                      <td className="px-4 py-2">
                        State, district, village, pincode, GPS coordinates
                      </td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">Date of Birth</td>
                      <td className="px-4 py-2">Your birth date is removed</td>
                    </tr>
                    <tr className="border-t border-red-200">
                      <td className="px-4 py-2 font-medium">About/Bio</td>
                      <td className="px-4 py-2">
                        Any profile description is deleted
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Retained for 90 Days */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-yellow-600" />
                <h3 className="font-medium text-foreground">
                  Retained for 90 Days (Anonymized)
                </h3>
              </div>
              <p className="text-text-muted mb-3">
                Some data is retained in <strong>anonymized form</strong> for 90
                days for legal and operational reasons:
              </p>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-yellow-100">
                    <tr>
                      <th className="text-left px-4 py-2 text-yellow-900 font-medium">
                        Data Type
                      </th>
                      <th className="text-left px-4 py-2 text-yellow-900 font-medium">
                        Reason for Retention
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-yellow-800">
                    <tr className="border-t border-yellow-200">
                      <td className="px-4 py-2 font-medium">Listing History</td>
                      <td className="px-4 py-2">
                        Shown as &quot;Deleted User&quot; for buyer reference
                      </td>
                    </tr>
                    <tr className="border-t border-yellow-200">
                      <td className="px-4 py-2 font-medium">
                        Transaction Records
                      </td>
                      <td className="px-4 py-2">
                        Required for financial compliance
                      </td>
                    </tr>
                    <tr className="border-t border-yellow-200">
                      <td className="px-4 py-2 font-medium">Audit Logs</td>
                      <td className="px-4 py-2">
                        Legal requirement for dispute resolution
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-text-muted text-sm mt-3 italic">
                Note: This data cannot be linked back to you as all personal
                identifiers are removed.
              </p>
            </div>

            {/* Permanently Deleted After 90 Days */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <XCircle className="w-5 h-5 text-gray-600" />
                <h3 className="font-medium text-foreground">
                  Permanently Deleted After 90 Days
                </h3>
              </div>
              <p className="text-text-muted mb-3">
                After 90 days, <strong>all remaining data</strong> is
                permanently deleted, including:
              </p>
              <ul className="list-disc list-inside text-text-muted space-y-1 ml-4">
                <li>All anonymized records</li>
                <li>All uploaded images and documents from cloud storage</li>
                <li>All message history</li>
                <li>All appointment records</li>
                <li>All bid/offer history</li>
                <li>All favorites and saved items</li>
              </ul>
            </div>
          </section>

          {/* Account Status After Deletion */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Account Status After Deletion
            </h2>
            <p className="text-text-muted mb-3">
              Once you delete your account:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>
                You <strong>cannot log in</strong> to the app
              </li>
              <li>
                Your <strong>listings are hidden</strong> from search results
              </li>
              <li>
                Your <strong>profile shows &quot;Deleted User&quot;</strong> to
                other users
              </li>
              <li>
                Any <strong>active appointments are cancelled</strong>
              </li>
              <li>
                Your <strong>vet/transport provider status</strong> becomes
                unavailable
              </li>
              <li>
                All <strong>authentication tokens are invalidated</strong>
              </li>
            </ul>
          </section>

          {/* Can I Recover My Account */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Can I Recover My Account?
            </h2>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <p className="text-red-800 font-semibold mb-3">
                No. Account deletion is permanent and irreversible.
              </p>
              <ul className="list-disc list-inside text-red-700 space-y-1 ml-4">
                <li>
                  <strong>Within 90 days:</strong> Your personal data is already
                  gone
                </li>
                <li>
                  <strong>After 90 days:</strong> All data is permanently
                  deleted
                </li>
              </ul>
              <p className="text-red-700 mt-3">
                If you wish to use FarmerApp again after deletion, you will need
                to create a new account.
              </p>
            </div>
          </section>

          {/* Data We Never Store */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Data We Never Store
            </h2>
            <p className="text-text-muted mb-3">
              FarmerApp does <strong>not</strong> store:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-1 ml-4">
              <li>Payment card details (handled by payment processors)</li>
              <li>Passwords in plain text (only encrypted hashes)</li>
              <li>Biometric data</li>
            </ul>
          </section>

          {/* Children's Data */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Children&apos;s Data
            </h2>
            <p className="text-text-muted">
              FarmerApp is not intended for users under 18 years of age. We do
              not knowingly collect data from children.
            </p>
          </section>

          {/* Contact Us */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-text-muted mb-3">
              For questions about data deletion or privacy:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-text-muted">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:support@metamersist.com"
                  className="text-sky hover:underline"
                >
                  support@metamersist.com
                </a>
              </p>
              <p className="text-text-muted">
                <strong>Response Time:</strong> Within 48 hours
              </p>
            </div>
          </section>

          {/* Legal Compliance */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Legal Compliance
            </h2>
            <p className="text-text-muted mb-3">
              This deletion policy complies with:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-1 ml-4">
              <li>Google Play Store Data Safety Requirements</li>
              <li>Information Technology Act, 2000 (India)</li>
              <li>Personal Data Protection guidelines</li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-text-muted text-sm text-center mb-4">
            Last Updated: June 2026
          </p>
          <div className="flex items-center justify-center gap-2 text-text-muted">
            <span>Thank you for being a part of FarmerApp.</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>Your trust matters to us.</span>
          </div>
        </div>

        <div className="mt-8">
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

function LoadingFallback() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <div className="animate-pulse">
          <div className="h-4 w-32 bg-gray-200 rounded mb-8" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-200 rounded-full" />
            <div className="h-8 w-64 bg-gray-200 rounded" />
          </div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2" />
          <div className="h-4 w-3/4 bg-gray-200 rounded mb-8" />
          <div className="space-y-4">
            <div className="h-6 w-48 bg-gray-200 rounded" />
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-full bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function FarmerAppDeletePolicy() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <DeletePolicyContent />
    </Suspense>
  );
}
