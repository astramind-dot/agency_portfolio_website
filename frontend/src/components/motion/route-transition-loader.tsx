"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function RouteTransitionLoader() {
  const pathname = usePathname();
  const [pendingNavigation, setPendingNavigation] = useState<{ from: string; to: string } | null>(
    null,
  );
  const visible = pendingNavigation?.from === pathname && pendingNavigation.to !== pathname;

  useEffect(() => {
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    const showLoader = (to: string) => {
      if (to === pathname) return;
      setPendingNavigation({ from: pathname, to });
      if (fallbackTimer) clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(() => setPendingNavigation(null), 8000);
    };
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") || anchor.target === "_blank") return;

      const nextUrl = new URL(anchor.href, window.location.href);
      if (nextUrl.origin !== window.location.origin || nextUrl.pathname === pathname) return;
      showLoader(nextUrl.pathname);
    };
    const onPopState = () => showLoader(window.location.pathname);

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopState);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [pathname]);

  if (!visible) return null;
  return (
    <div
      className="route-transition-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <span className="loading-orbit" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="loading-brand">ASTRAMIND</span>
      <span className="loading-caption">Preparing your page</span>
    </div>
  );
}
