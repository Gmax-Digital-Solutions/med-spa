"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lets the page glide to a stop after each turn of the mouse wheel. Phones and tablets keep
 * their own scrolling, and visitors who ask for less motion get the ordinary kind.
 * Add data-lenis-prevent to anything that scrolls by itself, like the menu.
 */
export function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.09, // Lower glides for longer. 0.1 is typical, 1 is no smoothing.
        stopInertiaOnNavigate: true,
      });
      // One clock for both, so photos drift in step with the page.
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
