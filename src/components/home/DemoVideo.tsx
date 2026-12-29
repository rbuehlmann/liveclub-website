"use client";

import { useTranslations } from "next-intl";

// Short clip "tap a goal, the push arrives". To switch it on: put the file at
// public/video/liveclub-demo.mp4 and set this to true.
const SHOW_VIDEO = false;
const VIDEO_SRC = "/video/liveclub-demo.mp4";

export function DemoVideo() {
  const t = useTranslations("home");
  if (!SHOW_VIDEO) return null;

  return (
    <figure className="mx-auto w-full max-w-2xl">
      <video controls playsInline preload="metadata" src={VIDEO_SRC} className="w-full rounded-xl bg-black" />
      <figcaption className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
        {t("videoCaption")}
      </figcaption>
    </figure>
  );
}
