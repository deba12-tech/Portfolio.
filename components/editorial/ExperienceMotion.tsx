"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupParticleClash } from "./ParticleClash";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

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
    mm.add({ motion: active, narrow: "(max-width: 700px)", touch: "(pointer: coarse)", compact: "(max-height: 649px)", tablet: "(max-width: 1100px)", portrait: "(orientation: portrait)" }, (context) => {
      if (!context.conditions?.motion) return;
      const touch = Boolean(context.conditions.touch);
      const compact = Boolean(context.conditions.compact);
      const narrow = Boolean(context.conditions.narrow);
      const tabletPortrait = Boolean(context.conditions.tablet && context.conditions.portrait);
      const scrub = touch ? true : .14;
      const cleanupSticky: (() => void)[] = [];
      const sticky = (section: HTMLElement | null, stage: HTMLElement | null, travel: number) => {
        if (!section || !stage || stage.offsetHeight > window.innerHeight + 12 || compact) return false;
        section.classList.add("native-scroll-sequence");
        stage.classList.add("native-scroll-stage");
        section.style.setProperty("--scene-travel", `${travel * 100}svh`);
        cleanupSticky.push(() => {
          section.classList.remove("native-scroll-sequence");
          stage.classList.remove("native-scroll-stage");
          section.style.removeProperty("--scene-travel");
        });
        return true;
      };
      const travel = (section: HTMLElement, stage: HTMLElement) => "+=" + Math.max(1, section.offsetHeight - stage.offsetHeight);
      const visibleObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("scene-in-view", entry.isIntersecting));
      }, {rootMargin:"100px 0px"});
      root.querySelectorAll<HTMLElement>("#hero,#fusion,#about,#gallery,#contact").forEach(el=>visibleObserver.observe(el));
      const hero = q(".cinema-hero");
      if (hero) {
        const small = narrow || tabletPortrait;
        const heroSection = q("#hero")!;
        const heroSticky = !touch && sticky(heroSection, hero, .68);
        const heroTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "hero-camera", trigger: heroSection, start: "top top",
            end: heroSticky ? () => travel(heroSection, hero) : "bottom top",
            scrub, invalidateOnRefresh: true, refreshPriority: 10,
          },
        });
        heroTimeline
          .fromTo(".cinema-wordmark", { scale: 1, yPercent: 0, opacity: 1 },
            { scale: touch ? 1 : small ? 1.17 : 1.28, yPercent: touch ? -8 : -17, opacity: .9, duration: 1 }, 0)
          .fromTo(".cinema-avatar img", { scale: 1, yPercent: 0, opacity: 1 },
            { scale: touch ? 1 : small ? 1.08 : 1.17, yPercent: touch ? -2 : -3, opacity: 1, duration: 1 }, 0)
          .fromTo(".hero-glow", { scale: 1, opacity: 1 },
            { scale: touch ? 1 : 1.3, opacity: .9, duration: 1 }, 0)
          .fromTo(".hero-foot", { y: 0, opacity: 1 },
            { y: 24, opacity: .18, duration: .34 }, .36)
          .fromTo(".hero-scroll", { opacity: 1 }, { opacity: 0, duration: .27 }, .29)
          .fromTo(".hero-chapter", { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: .33 }, .55)
          .fromTo(".hero-curtain", { opacity: 0 },
            { opacity: .55, duration: .3 }, .7);
      }

      const fusion = q("#fusion"), fusionStage = q(".fusion-stage");
      sticky(fusion, fusionStage, touch ? .86 : 1.23);
      const cleanupClash = setupParticleClash(root, touch);

      // Follow the camera from a tight close-up to the full illustrated studio.
      // Mobile uses a shorter non-pinned shot so the small viewport remains readable.
      const about = q(".immersive-about");
      if (about) {
        const desktop = !narrow && !tabletPortrait;
        const artStage = q(".about-stage")!;
        const aboutSticky = desktop && sticky(about, artStage, touch ? .48 : .75);
        const aboutTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: aboutSticky ? {
            id: "studio-sequence", trigger: about, start: "top top",
            end: () => travel(about, artStage),
            scrub,
            invalidateOnRefresh: true, refreshPriority: 5,
          } : {
            id: "studio-sequence", trigger: about, start: "top 90%", end: "bottom 20%",
            scrub, invalidateOnRefresh: true,
          },
        });
        aboutTimeline
          .fromTo(".about-art", { scale: desktop ? 1.26 : 1.12, xPercent: desktop ? 4 : 0, yPercent: desktop ? 2 : 0 },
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
        const canPin = sticky(gallery, handStage, touch ? .76 : 1.18);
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
          start: canPin ? "top top" : "top 65%",
          end: canPin ? () => travel(gallery,handStage) : "bottom 30%",
          invalidateOnRefresh: true, refreshPriority: 2,
          onUpdate: update, onRefresh: update,
        });
      }

      // Reverse-safe scroll reveals: content moves as the page moves rather than
      // playing a single one-time animation. Final positions are the original layout.
      root.querySelectorAll<HTMLElement>("[data-cine-reveal]").forEach(el => {
        gsap.fromTo(el, { y: touch ? 18 : 34, opacity: .68 },
          { y: 0, opacity: 1, ease: "none",
            scrollTrigger: { trigger: el, start: "top 98%", end: "top 70%", scrub } });
      });
      root.querySelectorAll<HTMLElement>("[data-cine-mask]").forEach(el => {
        gsap.fromTo(el, { scale: touch ? .985 : .965, y: touch ? 12 : 24 },
          { scale: 1, y: 0, ease: "none",
            scrollTrigger: { trigger: el, start: "top 97%", end: "top 60%", scrub } });
      });
      if (!touch) root.querySelectorAll<HTMLElement>(".digital-visual>img:first-of-type, .digital-phone-row").forEach(el => {
        gsap.fromTo(el, { y: -14, scale: .98 }, { y: 14, scale: 1.02, ease: "none",
          scrollTrigger: { trigger: el.closest(".digital-visual"), start: "top bottom", end: "bottom top", scrub } });
      });

      root.querySelectorAll<HTMLElement>(".technical-card").forEach(el => {
        gsap.fromTo(el, { y: touch ? 12 : 22, opacity: .8 }, { y: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 97%", end: "top 73%", scrub } });
      });
      const contact = q(".contact-canvas");
      if (contact) {
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
          id: "final-scene", trigger: contact, start: "top bottom", end: "top 40%", scrub,
        } })
          .fromTo(contact, { scale: .975 },
            { scale: 1, duration: 1 }, 0)
          .fromTo(".contact-avatar", { yPercent: 15, scale: 1.08 },
            { yPercent: 0, scale: 1, duration: 1 }, 0)
          .fromTo(".contact-bigword", { xPercent: -8, opacity: .25 },
            { xPercent: 0, opacity: .78, duration: 1 }, 0)
          .fromTo(".contact-panel", { opacity: .82 },
            { opacity: 1, duration: .65 }, .32);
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
          target.scrollIntoView({ behavior: "instant", block: "start" });
        });
      };
      document.fonts.ready.then(() => { refresh(); alignInitialAnchor(); });
      window.addEventListener("load", refresh, { once: true });
      return () => {
        alive = false;
        window.removeEventListener("load", refresh);
        events.forEach(event => window.removeEventListener(event, userInput));
        cleanupClash();
        cleanupSticky.forEach(cleanup => cleanup());
        visibleObserver.disconnect();
        root.querySelectorAll(".scene-in-view").forEach(el=>el.classList.remove("scene-in-view"));
      };
    }, root);

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
