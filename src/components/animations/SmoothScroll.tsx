"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Smooth wheel / touch scroll (Lenis) wired to GSAP ScrollTrigger.
 * Resets to top on route changes so product pages don't open mid-scroll.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    history.scrollRestoration = "manual";

    const lenis = new Lenis({
      content: document.body,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const resetScroll = () => {
      if (cancelled) return;

      const lenis = lenisRef.current;
      // Always clear native scroll first so a stale Lenis lock cannot stick.
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      if (lenis) {
        lenis.start();
        lenis.resize();
        lenis.scrollTo(0, { immediate: true });
      }

      ScrollTrigger.refresh();
    };

    // Wait for the new route to paint before measuring height / resetting.
    const frame = requestAnimationFrame(() => {
      resetScroll();
      // Second pass after late layout (images, fonts, sections).
      requestAnimationFrame(resetScroll);
    });

    const timeout = window.setTimeout(resetScroll, 120);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname]);

  return null;
}
