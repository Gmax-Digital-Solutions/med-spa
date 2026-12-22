"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("calm", ".2,.8,.2,1");

/**
 * Runs every scroll animation on the site. To animate something, add
 * data-m="rise | fade | curtain | settle | draw" to it, and data-d="250" for a delay in ms.
 */
const kinds: Record<string, { from: gsap.TweenVars; to: gsap.TweenVars; seconds: number }> = {
  // Headlines come up from behind an edge.
  rise: {
    from: { opacity: 0, yPercent: 60, clipPath: "inset(-14% -6% 60% -6%)" },
    to: { opacity: 1, yPercent: 0, clipPath: "inset(-14% -6% -28% -6%)" },
    seconds: 1.2,
  },
  fade: { from: { opacity: 0, y: 24 }, to: { opacity: 1, y: 0 }, seconds: 0.9 },
  // Photos open downward, like a blind.
  curtain: {
    from: { clipPath: "inset(0% 0% 100% 0%)" },
    to: { clipPath: "inset(0% 0% 0% 0%)" },
    seconds: 1.3,
  },
  // The first photo settles into place.
  settle: { from: { scale: 1.14 }, to: { scale: 1 }, seconds: 2.6 },
  draw: { from: { scaleX: 0 }, to: { scaleX: 1 }, seconds: 1.1 },
};

export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Each reveal waits, paused, until a tenth of the way into view. Plays once.
      const waiting = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting && boundingClientRect.top > 0) return;
            waiting.get(target)?.play();
            observer.unobserve(target);
          }),
        { rootMargin: "0px 0px -10% 0px" },
      );

      document.querySelectorAll<HTMLElement>("[data-m]").forEach((el) => {
        if (el.dataset.m === "sunrise") {
          const sun = el.querySelector("[data-sun]");
          waiting.set(
            el,
            gsap
              .timeline({ paused: true })
              .set(sun, { xPercent: 88, yPercent: 108 })
              .to(sun, { xPercent: 48, yPercent: 24, duration: 1.1, ease: "sine.out" })
              .to(sun, {
                xPercent: 0,
                yPercent: 0,
                duration: 1.1,
                ease: "calm",
                clearProps: "transform",
              })
              .progress(0.001),
          );
        } else {
          const kind = kinds[el.dataset.m ?? ""];
          if (!kind) return;
          const delay = Number(el.dataset.d ?? 0) / 1000;
          gsap.set(el, kind.from);
          waiting.set(
            el,
            gsap.timeline({ paused: true }).fromTo(
              el,
              kind.from,
              {
                ...kind.to,
                duration: kind.seconds,
                ease: "calm",
                clearProps: "opacity,transform,clipPath",
              },
              delay,
            ),
          );
        }
        observer.observe(el);
      });

      // Photos move a little slower than the page.
      document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.1, yPercent: 0, transformOrigin: "50% 0%" },
          {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => observer.disconnect();
    });

    // From here on nothing waits for the script.
    document.documentElement.classList.remove("motion");

    // Opening an answer or filtering a list changes the page height.
    let timer: ReturnType<typeof setTimeout>;
    const watcher = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    watcher.observe(document.body);

    return () => {
      clearTimeout(timer);
      watcher.disconnect();
      media.revert();
    };
  }, [pathname]);

  return null;
}
