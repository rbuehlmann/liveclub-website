import type { ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware Link/router — used only within the [locale] route tree
// (public pages). Dashboard/admin keep using plain next/link, since they're
// outside this routing setup entirely.
const navigation = createNavigation(routing);
export const { redirect, usePathname, useRouter, getPathname } = navigation;

// No prefetching for public routes: since Next 16.5, prefetching a path that
// proxy.ts rewrites to /de/... repeats endlessly. Plain next/link pointing at
// a public route needs prefetch={false} too.
export function Link(props: ComponentProps<typeof navigation.Link>) {
  return <navigation.Link prefetch={false} {...props} />;
}
