"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";

const FLAYR_API_URL =
  process.env.NEXT_PUBLIC_FLAYR_API_URL ||
  "https://flayr-api.politeplant-1752f658.southindia.azurecontainerapps.io";

function DeletePolicyContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleDeleteAccount = async () => {
    if (!token) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your Flayr account? This action cannot be undone."
    );
    if (!confirmed) return;

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch(`${FLAYR_API_URL}/account-deletion/redeem`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      setResult({
        success: data.success,
        message:
          data.message ||
          (data.success
            ? "Your account has been deleted."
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
            Delete Your Flayr Account
          </h1>
        </div>

        <p className="text-text-muted leading-relaxed mb-8">
          You can delete your Flayr account and its associated data at any
          time. This page explains what happens when you delete your account,
          and — if you opened this link from the app — lets you confirm the
          deletion below.
        </p>

        <div className="space-y-10">
          {/* Confirm deletion (token flow) */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Confirm Deletion
            </h2>

            {token ? (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-text-muted mb-4">
                  You opened this page from the Flayr app. Tap the button
                  below to permanently confirm your account deletion.
                </p>

                <button
                  onClick={handleDeleteAccount}
                  disabled={isLoading || !!(result && result.success)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    "Permanently Delete My Account"
                  )}
                </button>

                {result && (
                  <div
                    className={`mt-4 flex items-start gap-3 p-4 rounded-lg ${
                      result.success
                        ? "bg-green-50 border border-green-200"
                        : "bg-red-50 border border-red-200"
                    }`}
                  >
                    {result.success ? (
                      <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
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
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 space-y-4">
                <div>
                  <h3 className="font-medium text-foreground mb-2">
                    Option 1: In the App
                  </h3>
                  <ol className="list-decimal list-inside text-text-muted space-y-1 ml-2">
                    <li>Open Flayr and go to the <strong>Profile</strong> tab</li>
                    <li>Choose <strong>Delete account</strong></li>
                    <li>
                      Confirm — you&apos;ll be brought back to this page with a
                      secure, one-time link to finish deletion
                    </li>
                  </ol>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">
                    Option 2: By Email
                  </h3>
                  <p className="text-text-muted">
                    Email{" "}
                    <a
                      href="mailto:support@metamersist.com?subject=Flayr%20account%20deletion%20request&body=Please%20delete%20my%20Flayr%20account.%0A%0ARegistered%20phone%20number%20(with%20country%20code)%3A%20%2B91"
                      className="text-sky hover:underline font-medium"
                    >
                      support@metamersist.com
                    </a>{" "}
                    from any address, including your registered phone number so
                    we can locate the account. We verify the request against
                    the account&apos;s phone number before deleting.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* What Happens When You Delete */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              What Happens When You Delete Your Account
            </h2>
            <p className="text-text-muted leading-relaxed mb-3">
              Your account is deactivated <strong>immediately</strong>:
            </p>
            <ul className="list-disc list-inside text-text-muted space-y-2 ml-4">
              <li>Your profile stops being visible to other users</li>
              <li>All active sessions are signed out, on every device</li>
              <li>Chapters (social circles) you owned are archived</li>
              <li>
                Content other users co-own — such as shared chapters or bill
                splits — is retained but no longer attributable to an active
                account
              </li>
            </ul>
            <p className="text-text-muted leading-relaxed mt-3">
              Remaining personal data is handled per our{" "}
              <Link href="/flayr/privacy-policy" className="text-sky hover:underline">
                privacy policy
              </Link>
              , and we may retain records where required by law.
            </p>
          </section>

          {/* Can I Recover */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Can I Recover My Account?
            </h2>
            <p className="text-text-muted leading-relaxed">
              Deletion cannot be undone from within the app. If you registered
              with the same phone number again shortly after deleting, contact{" "}
              <a href="mailto:support@metamersist.com" className="text-sky hover:underline">
                support@metamersist.com
              </a>{" "}
              and we&apos;ll advise whether recovery is still possible.
            </p>
          </section>

          {/* Contact Us */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Contact Us
            </h2>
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
              <p className="text-text-muted mt-2 text-sm">
                We aim to respond within 48 hours.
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
        </div>
      </div>
    </main>
  );
}

export default function FlayrDeletePolicy() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <DeletePolicyContent />
    </Suspense>
  );
}
