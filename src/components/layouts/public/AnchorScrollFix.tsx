"use client";

import { useEffect } from "react";

const SCROLL_TIME_MS = 2500;

/**
 * On phones, sections far off screen are not laid out until they come near
 * (content-visibility in globals.css), so their height is only a guess and a
 * smooth scroll to "#something" would stop in the wrong place. This lays out
 * the whole page just before such a scroll. The browser then remembers the
 * real heights, so the saving can be switched on again afterwards.
 */
export default function AnchorScrollFix() {
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.pathname !== window.location.pathname || link.hash.length < 2) return;
      root.dataset.measureSections = "";
      clearTimeout(timer);
      timer = setTimeout(() => delete root.dataset.measureSections, SCROLL_TIME_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
      delete root.dataset.measureSections;
    };
  }, []);

  return null;
}
