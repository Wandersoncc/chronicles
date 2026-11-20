"use client";

import { useEffect, useState } from "react";

/** Reactive media-query hook. Returns false during SSR. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Convenience: true on screens >= 768px. */
export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 768px)");
}
