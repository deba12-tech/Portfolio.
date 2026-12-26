"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Separate the animated typography from the undistorted portrait. */
export function HeroWordmark() {
  const ref = useRef<SVGFEDisplacementMapElement>(null);
  const noise = useRef<SVGFETurbulenceElement>(null);
  const artwork = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const scene = artwork.current?.closest<HTMLElement>(".cinema-hero");
    if (!scene || !ref.current || !noise.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, visible = true, energy = 0, previous = 0;
    const ripple = () => { energy = 1; };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduced.matches) frame = requestAnimationFrame(tick);
    });
    function tick(now: number) {
      frame = 0;
      if (!visible || reduced.matches) return;
      // Fluid low-frequency distortion, stronger as the pointer moves.
      if (now - previous >= 33) {
        const t = now / 1000;
        const amplitude = 12 + Math.sin(t * 1.85) * 4 + energy * 17;
        ref.current?.setAttribute("scale", amplitude.toFixed(2));
        noise.current?.setAttribute("baseFrequency",
          `${(.009 + .0018 * Math.sin(t * .75)).toFixed(5)} ${(.022 + .004 * Math.cos(t * 1.1)).toFixed(5)}`);
        energy *= .88;
        previous = now;
      }
      frame = requestAnimationFrame(tick);
    }
    const motionChanged = () => {
      cancelAnimationFrame(frame); frame = 0;
      ref.current?.setAttribute("scale", "0");
      if (!reduced.matches && visible) frame = requestAnimationFrame(tick);
    };
    observer.observe(scene);
    scene.addEventListener("pointermove", ripple, { passive: true });
    reduced.addEventListener("change", motionChanged);
    motionChanged();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointermove", ripple);
      reduced.removeEventListener("change", motionChanged);
    };
  }, []);

  return <svg ref={artwork} className="cinema-wordmark" viewBox="0 0 1500 900" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="title-crimson" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f74862"/><stop offset="50%" stopColor="#ed173c"/><stop offset="100%" stopColor="#720816"/></linearGradient>
      <filter id="wordmark-ripple" x="-8%" y="-12%" width="116%" height="124%" colorInterpolationFilters="sRGB">
        <feTurbulence ref={noise} type="fractalNoise" baseFrequency=".009 .022" numOctaves="1" seed="18" result="liquid"/>
        <feGaussianBlur in="liquid" stdDeviation="1.8" result="smoothLiquid"/>
        <feDisplacementMap ref={ref} in="SourceGraphic" in2="smoothLiquid" scale="0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
    <g fill="url(#title-crimson)" fontFamily="Anton, Impact, sans-serif" fontWeight="400" filter="url(#wordmark-ripple)">
      <text className="name-top" x="18" y="442" fontSize="490" textLength="1464" lengthAdjust="spacingAndGlyphs">DEBANGAN</text>
      <text className="name-bottom" x="92" y="895" fontSize="515" textLength="1316" lengthAdjust="spacingAndGlyphs">ROY</text>
    </g>
  </svg>;
}

/** The real photograph is not AI-generated: trace the original silhouette
 * in its own coordinate space and align it with the illustrated pose. */
export function HeroPortrait() {
  const layer = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);
  useEffect(() => {
    const target = layer.current, reveal = lens.current;
    const scene = target?.closest<HTMLElement>(".cinema-hero");
    if (!target || !reveal || !scene) return;
    const hide = () => { if (!showPhoto) reveal.style.setProperty("--reveal-opacity", "0"); };
    const revealAt = (event: PointerEvent) => {
      if (showPhoto || (event.pointerType === "touch" && event.type !== "pointerdown")) return;
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { hide(); reveal.dataset.revealed = "false"; return; }
      reveal.style.setProperty("--lens-x", `${(100*x).toFixed(2)}%`);
      reveal.style.setProperty("--lens-y", `${(100*y).toFixed(2)}%`);
      reveal.style.setProperty("--reveal-opacity", "1");
      reveal.dataset.revealed = "true";
    };
    const clear = (event?: PointerEvent) => { if (event?.pointerType === "touch") return; hide(); reveal.dataset.revealed = "false"; };
    scene.addEventListener("pointermove", revealAt, { passive: true });
    scene.addEventListener("pointerdown", revealAt, { passive: true });
    scene.addEventListener("pointerleave", clear);
    clear();
    return () => {
      scene.removeEventListener("pointermove", revealAt);
      scene.removeEventListener("pointerdown", revealAt);
      scene.removeEventListener("pointerleave", clear);
    };
  }, [showPhoto]);

  return <figure className="cinema-avatar">
    <div className="portrait-motion" ref={layer}>
      <Image src="/editorial/animated-portrait.png" alt="Illustrated portrait of Debangan Roy in a red kurta" width={1145} height={1374} sizes="(max-width:700px) 80vw, 52vw" preload/>
      <div ref={lens} className={`portrait-reveal ${showPhoto ? "portrait-reveal-all" : ""}`} aria-hidden="true">
        <div className="portrait-silhouette">
          <svg viewBox="0 0 1145 1374" preserveAspectRatio="none">
            <defs>
              <clipPath id="real-portrait-cutout">
                <path d="M481 448 C471 420 485 374 499 351 C520 310 545 297 564 292 C596 278 623 289 647 285 C678 279 699 287 711 304 C727 326 714 373 719 402 C728 429 724 468 714 497 L710 570 L733 590 C767 593 809 601 851 621 C884 641 913 686 927 739 C934 774 934 810 945 847 C954 883 944 903 956 937 C958 961 950 1000 937 1020 C925 1043 909 1055 893 1060 C913 1115 929 1184 929 1229 C921 1290 936 1353 956 1399 L421 1399 C433 1360 441 1300 442 1250 C429 1214 435 1176 443 1139 L454 1076 C421 1058 401 1030 396 995 C392 965 385 938 385 900 C380 877 384 850 388 819 C378 789 385 753 398 725 C413 691 441 669 472 653 L545 622 L565 615 C559 580 555 553 549 535 C528 525 516 509 508 492 C500 481 498 455 481 448 Z"/>
              </clipPath>
            </defs>
            <g transform="translate(-290 -370) scale(1.32)">
              <image href="/editorial/portrait.webp" x="0" y="0" width="1400" height="1399" clipPath="url(#real-portrait-cutout)"/>
            </g>
          </svg>
        </div>
      </div>
    </div>
    <button className="portrait-toggle" type="button" aria-pressed={showPhoto} onClick={() => setShowPhoto(!showPhoto)}>{showPhoto ? "Illustration" : "Original photo"} <span aria-hidden="true">✦</span></button>
  </figure>;
}
