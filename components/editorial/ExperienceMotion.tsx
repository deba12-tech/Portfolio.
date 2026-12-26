"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupParticleClash } from "./ParticleClash";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    const q = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector);
    const active = "(prefers-reduced-motion: no-preference)";

    // Every scroll animation has explicit, stable endpoints. No intro tween writes
    // to the same transform/opacity properties, so reversing cannot capture a
    // temporarily invisible hero as its original state.
    mm.add(active, () => {
      const hero = q(".cinema-hero");
      if (hero) {
        const small = window.innerWidth < 701;
        const heroTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "hero-camera", trigger: hero, start: "top top",
            end: () => "+=" + Math.round(window.innerHeight * (small ? .55 : .88)),
            pin: true, pinSpacing: true, scrub: .55, anticipatePin: 1,
            invalidateOnRefresh: true, refreshPriority: 10,
          },
        });
        heroTimeline
          .fromTo(".cinema-wordmark", { scale: 1, yPercent: 0, opacity: 1 },
            { scale: small ? 1.24 : 1.38, yPercent: -21, opacity: .82, duration: 1 }, 0)
          .fromTo(".cinema-avatar img", { scale: 1, yPercent: 0, opacity: 1 },
            { scale: small ? 1.13 : 1.24, yPercent: -4, opacity: 1, duration: 1 }, 0)
          .fromTo(".hero-glow", { scale: 1, opacity: 1 },
            { scale: 1.55, opacity: .85, duration: 1 }, 0)
          .fromTo(".hero-foot", { y: 0, opacity: 1 },
            { y: 24, opacity: .18, duration: .34 }, .36)
          .fromTo(".hero-scroll", { opacity: 1 }, { opacity: 0, duration: .27 }, .29)
          .fromTo(".hero-chapter", { opacity: 0, y: 20, letterSpacing: ".32em" },
            { opacity: 1, y: 0, letterSpacing: ".21em", duration: .33 }, .55)
          .fromTo(".hero-curtain", { opacity: 0 },
            { opacity: .55, duration: .3 }, .7);
      }

      const cleanupClash = setupParticleClash(root);

      // Follow the camera from a tight close-up to the full illustrated studio.
      // Mobile uses a shorter non-pinned shot so the small viewport remains readable.
      const about = q(".immersive-about");
      if (about) {
        const desktop = window.innerWidth >= 800;
        const aboutTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: desktop ? {
            id: "studio-sequence", trigger: about, start: "top top",
            end: () => "+=" + Math.round(window.innerHeight * 1.08),
            pin: q(".about-stage")!, pinSpacing: true, scrub: .65, anticipatePin: 1,
            invalidateOnRefresh: true, refreshPriority: 5,
          } : {
            id: "studio-sequence", trigger: about, start: "top 90%", end: "bottom 20%",
            scrub: .55, invalidateOnRefresh: true,
          },
        });
        aboutTimeline
          .fromTo(".about-art", { scale: desktop ? 1.38 : 1.18, xPercent: desktop ? 5 : 0, yPercent: desktop ? 3 : 0 },
            { scale: 1, xPercent: 0, yPercent: 0, duration: 1 }, 0)
          .fromTo(".about-content > .cine-label", { y: 14, opacity: .72 },
            { y: 0, opacity: 1, duration: .36 }, 0)
          .fromTo(".about-content h2", { y: desktop ? 44 : 24, opacity: .76 },
            { y: 0, opacity: 1, duration: .48 }, .08)
          .fromTo(".about-content p, .about-content .about-tags, .about-content .collab-line",
            { y: 25, opacity: .64 },
            { y: 0, opacity: 1, stagger: .08, duration: .32 }, .32)
          .fromTo(".about-scene-index", { opacity: .2 }, { opacity: 1, duration: .55 }, .3);
      }

      // The supplied Card Hand Gallery keeps its own click/drag/hover behavior.
      // Scrolling through the pinned exhibition selects the next card, while
      // manual picks stay active until the visitor crosses another scroll step.
      const gallery = q(".design-hand-section");
      const handStage = q(".design-hand-stage");
      const meter = q(".hand-scroll-meter i");
      if (gallery && handStage) {
        const count = Number(gallery.dataset.cardCount) || 4;
        let index = -1;
        const canPin = window.innerHeight >= 650;
        const update = (self: ScrollTrigger) => {
          const nextIndex = Math.min(count - 1, Math.floor(self.progress * count));
          if (meter) meter.style.transform = "scaleX(" + self.progress + ")";
          handStage.dataset.scrollCard = String(nextIndex);
          handStage.dataset.scrollProgress = self.progress.toFixed(3);
          if (index !== nextIndex) {
            index = nextIndex;
            gallery.dispatchEvent(new CustomEvent("card-hand-scroll", { detail: index }));
          }
        };
        ScrollTrigger.create({
          id: "design-card-hand", trigger: gallery,
          start: "top top",
          end: canPin ? () => "+=" + Math.round(window.innerHeight * 1.42) : "bottom 30%",
          pin: canPin ? handStage : false, pinSpacing: true,
          anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 2,
          onUpdate: update, onRefresh: update,
        });
      }

      // Reverse-safe scroll reveals: content moves as the page moves rather than
      // playing a single one-time animation. Final positions are the original layout.
      root.querySelectorAll<HTMLElement>("[data-cine-reveal]").forEach(el => {
        gsap.fromTo(el, { y: 74, opacity: .15, clipPath: "inset(0 0 28% 0)" },
          { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", ease: "none",
            scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: .5 } });
      });
      root.querySelectorAll<HTMLElement>("[data-cine-mask]").forEach(el => {
        gsap.fromTo(el, { clipPath: "inset(8% 7% 12% 7%)", scale: .89, y: 46 },
          { clipPath: "inset(0 0 0 0)", scale: 1, y: 0, ease: "none",
            scrollTrigger: { trigger: el, start: "top 97%", end: "top 35%", scrub: .5 } });
      });
      root.querySelectorAll<HTMLElement>(".digital-visual>img:first-of-type, .digital-phone-row").forEach(el => {
        gsap.fromTo(el, { y: -32, scale: .95 }, { y: 32, scale: 1.04, ease: "none",
          scrollTrigger: { trigger: el.closest(".digital-visual"), start: "top bottom", end: "bottom top", scrub: .6 } });
      });

      root.querySelectorAll<HTMLElement>(".technical-card").forEach(el => {
        gsap.fromTo(el, { y: 40, opacity: .55 }, { y: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 65%", scrub: .48 } });
      });
      const contact = q(".contact-canvas");
      if (contact) {
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
          id: "final-scene", trigger: contact, start: "top bottom", end: "top 25%", scrub: .65,
        } })
          .fromTo(contact, { clipPath: "inset(5% 9% 12% 9%)", scale: .94 },
            { clipPath: "inset(0 0 0 0)", scale: 1, duration: 1 }, 0)
          .fromTo(".contact-avatar", { yPercent: 15, scale: 1.08 },
            { yPercent: 0, scale: 1, duration: 1 }, 0)
          .fromTo(".contact-bigword", { xPercent: -8, opacity: .25 },
            { xPercent: 0, opacity: .78, duration: 1 }, 0)
          .fromTo(".contact-panel", { "--panel-shift": "38px", opacity: .64 },
            { "--panel-shift": "0px", opacity: 1, duration: .65 }, .32);
      }

      // Recalculate after images and the bundled fonts finish to keep pinned
      // scenes and fragment navigation aligned through resize and reload.
      let alive = true;
      let anchorHandled = false;
      let userInteracted = false;
      const initialHash = window.location.hash;
      const userInput = () => { userInteracted = true; };
      const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
      events.forEach(event => window.addEventListener(event, userInput, { passive: true }));
      const refresh = () => {
        if (!alive) return;
        ScrollTrigger.refresh();
      };
      const alignInitialAnchor = () => {
        if (!alive || anchorHandled || userInteracted || !initialHash || window.location.hash !== initialHash) return;
        const target = document.getElementById(initialHash.slice(1));
        if (!target || !root.contains(target)) return;
        anchorHandled = true;
        // Native fragment scrolling runs before GSAP adds pin spacers. Re-align
        // once fonts and the pinned layout are ready, unless the visitor moved.
        requestAnimationFrame(() => {
          if (!alive || userInteracted) return;
          const top = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top, behavior: "instant" });
        });
      };
      document.fonts.ready.then(() => { refresh(); alignInitialAnchor(); });
      window.addEventListener("load", refresh, { once: true });
      return () => {
        alive = false;
        window.removeEventListener("load", refresh);
        events.forEach(event => window.removeEventListener(event, userInput));
        cleanupClash();
      };
    }, root);

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
