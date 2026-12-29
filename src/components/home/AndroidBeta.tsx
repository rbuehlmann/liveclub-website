"use client";

import { useTranslations } from "next-intl";

const SUPPORT_EMAIL = "support@liveclub.app";
const ANDROID_BETA_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=Android-Beta`;

// Android has no public store entry yet, so testers sign up by e-mail. The
// address is also shown as text for visitors without a mail app.
export function AndroidBeta({ className = "" }: { className?: string }) {
  const t = useTranslations("home");

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <p className="text-sm text-gray-600 dark:text-gray-400">{t("betaNotice")}</p>
      <a
        href={ANDROID_BETA_MAILTO}
        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
      >
        {t("androidTesterCta")}
      </a>
      <p className="text-xs text-gray-500 dark:text-gray-400">{SUPPORT_EMAIL}</p>
    </div>
  );
}
