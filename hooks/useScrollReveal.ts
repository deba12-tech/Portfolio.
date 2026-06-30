"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  stagger?: number;
  y?: number;
  delay?: number;
  start?: string;
  rotateX?: number;
  scale?: number;
};

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      stagger = 0,
      y = 60,
      delay = 0,
      start = "top 78%",
      rotateX = 0,
      scale,
    } = optionsRef.current;

    const targets = stagger > 0 ? el.querySelectorAll("[data-reveal]") : el;

    const fromVars: gsap.TweenVars = { opacity: 0, y };
    if (rotateX) fromVars.rotateX = rotateX;
    if (scale !== undefined) fromVars.scale = scale;

    const tween = gsap.from(targets, {
      ...fromVars,
      duration: 0.9,
      ease: "power3.out",
      stagger: stagger || undefined,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}
