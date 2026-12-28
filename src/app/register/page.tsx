"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { registerWithEmail } from "@/lib/firebase/authApi";
import { authErrorKey } from "@/lib/firebase/errorMessages";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { AppLocaleProvider } from "@/components/layout/AppLocaleProvider";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Card } from "@/components/ui/Card";

function RegisterForm() {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tErrors = useTranslations("authErrors");
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agbAccepted, setAgbAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await registerWithEmail({ email, password, displayName });
      router.push(redirectTarget || "/onboarding/create-club");
    } catch (err) {
      setError(tErrors(authErrorKey(err)));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-white dark:bg-brand-black">
      <PublicHeader variant="app" />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <Card>
          <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">{t("registerTitle")}</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <TextField
              label={t("displayName")}
              name="displayName"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <TextField
              label={t("email")}
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label={t("password")}
              name="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                required
                checked={agbAccepted}
                onChange={(e) => setAgbAccepted(e.target.checked)}
                className="mt-1"
              />
              <span>
                {t.rich("termsAcceptance", {
                  link: (chunks) => (
                    <Link prefetch={false} href="/terms-of-service" target="_blank" className="text-brand-red-link hover:underline">
                      {chunks}
                    </Link>
                  ),
                })}
              </span>
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" fullWidth disabled={submitting || !agbAccepted}>
              {submitting ? tCommon("loading") : t("registerButton")}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            <Link
              href={redirectTarget ? `/login?redirect=${encodeURIComponent(redirectTarget)}` : "/login"}
              className="text-brand-red-link hover:underline"
            >
              {t("alreadyHaveAccount")}
            </Link>
          </p>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}

export default function RegisterPage() {
  return (
    <AppLocaleProvider>
      <Suspense fallback={null}>
        <RegisterForm />
      </Suspense>
    </AppLocaleProvider>
  );
}
