"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const QUESTIONS = [
  "children",
  "authors",
  "public",
  "data",
  "editors",
  "fans",
  "android",
  "afterTrial",
] as const;

const linkClass = "text-brand-red-link underline";

// Native <details>: opens with Enter/Space and needs no script.
export function HomeFaq() {
  const t = useTranslations("home.faq");

  return (
    <section id="fragen" className="w-full scroll-mt-6">
      <h2 className="mb-4 text-center font-teko text-3xl font-bold text-gray-900 dark:text-white">{t("heading")}</h2>
      <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white text-left dark:divide-white/10 dark:border-white/10 dark:bg-white/5">
        {QUESTIONS.map((key) => (
          <details key={key} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 font-semibold text-gray-900 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red dark:text-white [&::-webkit-details-marker]:hidden">
              {t(`${key}.question`)}
              <span aria-hidden="true" className="text-xl leading-none text-gray-400 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {t.rich(`${key}.answer`, {
                privacy: (chunks) => (
                  <Link href="/privacy-policy" className={linkClass}>
                    {chunks}
                  </Link>
                ),
                mail: (chunks) => (
                  <a href="mailto:support@liveclub.app?subject=Android-Beta" className={linkClass}>
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
