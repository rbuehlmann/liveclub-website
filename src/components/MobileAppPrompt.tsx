import { AndroidBeta } from "@/components/home/AndroidBeta";
import { APP_STORE_URL } from "@/lib/storeLinks";
import type { MobilePlatform } from "@/lib/useMobilePlatform";

interface MobileAppPromptProps {
  platform: Exclude<MobilePlatform, null>;
  logoUrl?: string | null;
  name: string;
  message: string;
}

// Replaces a club/team page's full (desktop-shaped) content on an actual
// phone with no app installed — see 2026-08-28 "Startseite immer anders"
// decision. A phone WITH the app installed never reaches this at all:
// Universal Links (apple-app-site-association) / App Links (assetlinks.json)
// hand the same URL straight to the app before this page ever renders.
export function MobileAppPrompt({ platform, logoUrl, name, message }: MobileAppPromptProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      {logoUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-24 w-24 rounded-full object-contain" />
      )}
      <h1 className="font-teko text-4xl font-bold text-gray-900 dark:text-white">{name}</h1>
      <p className="max-w-xs text-gray-600 dark:text-gray-400">{message}</p>
      {platform === "ios" ? (
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/app-store-badge.svg" alt="App Store" className="h-11" />
        </a>
      ) : (
        <AndroidBeta className="max-w-xs items-center" />
      )}
    </main>
  );
}
