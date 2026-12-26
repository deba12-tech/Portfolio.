"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.05 } });
        intro.from(".hero-photo", { clipPath: "inset(100% 0 0 0)", duration: 1.2 }, 0)
          .from(".hero-line > span", { yPercent: 115, stagger: .14, duration: 1.1 }, .12)
          .from(".hero-enter", { y: 24, opacity: 0, stagger: .12, duration: .65 }, .52);
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, { clipPath: "inset(0 0 100% 0)", y: 26, duration: .85, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
          gsap.from(el, { clipPath: "inset(10% 10% 10% 10%)", duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 87%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(el, { y: -14 }, { y: 16, ease: "none", scrollTrigger: {
            trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true,
          } });
        });
        gsap.to(".hero-photo img", { scale: 1.09, yPercent: 3, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
          const story = root.querySelector(".story");
          if (!story) return;
          gsap.timeline({ scrollTrigger: { trigger: story, start: "top top", end: "+=950", scrub: .7,
            pin: ".story-inner", anticipatePin: 1 } })
            .fromTo(".story-gridlines", { opacity: 0 }, { opacity: 1, duration: .35 }, 0)
            .fromTo(".story-card--one", { xPercent: 7, rotate: -3 }, { xPercent: -12, rotate: -7, duration: 1 }, 0)
            .fromTo(".story-card--two", { xPercent: -12, yPercent: 10, rotate: 5 }, { xPercent: 16, yPercent: -5, rotate: 1, duration: 1 }, 0)
            .fromTo(".story-code", { opacity: .25, y: 30 }, { opacity: 1, y: 0, duration: .5 }, .55);
        });
        gsap.to(".progress-line", { scaleX: 1, ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true } });
      });
    }, root);
    return () => { mm.revert(); ctx.revert(); };
  }, []);
  return <div ref={ref}>{children}</div>;
}
