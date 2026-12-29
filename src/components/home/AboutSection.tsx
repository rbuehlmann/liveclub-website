"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";

// Set to the file under public/ (e.g. "/raffael.jpg") once there is a photo.
// Until then the section shows without any picture.
const PHOTO_SRC: string | null = null;

export function AboutSection() {
  const t = useTranslations("home.about");

  return (
    <Card className="flex w-full flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
      {PHOTO_SRC && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={PHOTO_SRC} alt="Raffael" className="h-24 w-24 shrink-0 rounded-full object-cover" />
      )}
      <div>
        <h2 className="font-teko text-2xl font-bold text-gray-900 dark:text-white">{t("heading")}</h2>
        <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {t.rich("text", {
            mail: (chunks) => (
              <a href="mailto:support@liveclub.app" className="text-brand-red-link underline">
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>
    </Card>
  );
}
