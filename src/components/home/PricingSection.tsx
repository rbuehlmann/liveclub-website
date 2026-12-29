"use client";

import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LICENSE_TIERS } from "@/lib/licenseTiers";

// Real tiers/prices from licenseTiers.ts (the same file the dashboard billing
// page uses), tier *labels* re-translated here rather than pulled from that
// file's hardcoded German strings, same as the dashboard's own pricingTiers
// keys do.
export function PricingSection() {
  const t = useTranslations("home");

  return (
    <div id="preise" className="scroll-mt-6 text-center">
      <h2 className="font-teko text-3xl font-bold text-gray-900 dark:text-white">{t("pricingHeading")}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-600 dark:text-gray-400">{t("pricingSubtitle")}</p>
      <p className="mx-auto mt-4 max-w-xl rounded-xl border border-brand-emerald/40 bg-brand-emerald/10 px-4 py-3 text-base font-semibold text-gray-900 dark:text-white">
        {t("pricingTrial")}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {LICENSE_TIERS.map((tier) => (
          <Card key={tier.id} className="flex flex-col items-center gap-4 text-center">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">{t(`pricingTiers.${tier.id}`)}</p>
            <div>
              <span className="font-teko text-4xl font-bold text-gray-900 dark:text-white">{tier.monthlyPrice}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400"> {t("pricingPerMonth")}</span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {t("pricingOrYearly", { price: tier.yearlyPrice })}
            </p>
            {/* /register lives outside the [locale] tree (2026-08-24 scope
                decision) — plain next/link, not the locale-aware one. */}
            <NextLink href="/register" className="mt-2 w-full">
              <Button variant="secondary" fullWidth>
                {t("pricingCta")}
              </Button>
            </NextLink>
          </Card>
        ))}
      </div>
    </div>
  );
}
