"use client";

import { useEffect, useRef } from "react";

type Wave = { x: number; y: number; born: number };

/** The original wordmark stays untouched until the cursor sends out circular waves.
 * A low-resolution displacement texture encodes the horizontal/vertical movement;
 * the SVG filter acts only on the text (not the portrait or the rest of the hero). */
export function HeroWordmark() {
  const artwork = useRef<SVGSVGElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const map = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const svg = artwork.current;
    const scene = svg?.closest<HTMLElement>(".cinema-hero");
    const filter = displacement.current;
    const texture = map.current;
    if (!svg || !scene || !filter || !texture) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    const W = 150, H = 90;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const data = ctx.createImageData(W, H);
    const pixels = data.data;
    let waves: Wave[] = [];
    let frame = 0;
    let lastDraw = 0, lastEmit = -Infinity;
    let latest = { x: -1, y: -1 };
    let visible = true;
    let width = 1, height = 1;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0; waves = []; latest = { x: -1, y: -1 };
      lastEmit = -Infinity;
      filter.setAttribute("scale", "0");
      svg.dataset.rippleActive = "false";
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || reduced.matches) { reset(); return; }
      waves = waves.filter(wave => now - wave.born < 980);
      if (!waves.length) { reset(); return; }
      if (now - lastDraw < 30) { frame = requestAnimationFrame(tick); return; }
      lastDraw = now;
      const rect = svg.getBoundingClientRect();
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      const rings = waves.map(wave => {
        const age = Math.max(0, (now - wave.born) / 1000);
        return { x: wave.x * width, y: wave.y * height,
          radius: 280 * age + 8, gain: Math.pow(Math.max(0, 1 - age / .98), 1.45) };
      });
      let i = 0;
      for (let row = 0; row < H; row++) {
        const py = (row + .5) * height / H;
        for (let col = 0; col < W; col++) {
          const px = (col + .5) * width / W;
          let dx = 0, dy = 0;
          for (const ring of rings) {
            const x = px - ring.x, y = py - ring.y;
            const d = Math.sqrt(x*x + y*y);
            const delta = d - ring.radius;
            if (Math.abs(delta) > 66 || d < .5) continue;
            const envelope = Math.exp(-(delta*delta)/(2*28*28));
            const wave = Math.sin(delta*.13) * envelope * ring.gain;
            dx += x / d * wave;
            dy += y / d * wave;
          }
          pixels[i++] = 128 + Math.max(-1, Math.min(1,dx))*119;
          pixels[i++] = 128 + Math.max(-1, Math.min(1,dy))*119;
          pixels[i++] = 128;
          pixels[i++] = 255;
        }
      }
      ctx.putImageData(data,0,0);
      texture.setAttribute("href",canvas.toDataURL("image/png"));
      filter.setAttribute("scale","64");
      svg.dataset.rippleActive = "true";
      frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      if (reduced.matches || !visible || event.pointerType === "touch") return;
      const rect = svg.getBoundingClientRect();
      const x = (event.clientX-rect.left)/rect.width;
      const y = (event.clientY-rect.top)/rect.height;
      if (x<0 || x>1 || y<0 || y>1) return;
      const now = performance.now();
      const distance = Math.hypot((x-latest.x)*rect.width,(y-latest.y)*rect.height);
      if (now-lastEmit < 44 || (latest.x >= 0 && distance < 14)) return;
      latest = { x, y }; lastEmit = now;
      waves.push({x,y,born:now});
      if (waves.length > 7) waves.shift();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
    });
    observer.observe(scene);
    scene.addEventListener("pointermove", move, {passive:true});
    const motionChanged = () => { if (reduced.matches) reset(); };
    reduced.addEventListener("change",motionChanged);
    return () => {
      reset();
      observer.disconnect();
      scene.removeEventListener("pointermove",move);
      reduced.removeEventListener("change",motionChanged);
    };
  }, []);

  return <svg ref={artwork} className="cinema-wordmark" viewBox="0 0 1500 900" preserveAspectRatio="none" aria-hidden="true" data-ripple-active="false">
    <defs>
      <linearGradient id="title-crimson" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f74862"/><stop offset="50%" stopColor="#ed173c"/><stop offset="100%" stopColor="#720816"/></linearGradient>
      <filter id="wordmark-ripple" x="0" y="0" width="1500" height="900" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feImage ref={map} x="0" y="0" width="1500" height="900" preserveAspectRatio="none" result="waveMap"/>
        <feDisplacementMap ref={displacement} in="SourceGraphic" in2="waveMap" scale="0" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
    <g fill="url(#title-crimson)" fontFamily="Anton, Impact, sans-serif" fontWeight="400" filter="url(#wordmark-ripple)">
      <text className="name-top" x="18" y="442" fontSize="490" textLength="1464" lengthAdjust="spacingAndGlyphs">DEBANGAN</text>
      <text className="name-bottom" x="92" y="895" fontSize="515" textLength="1316" lengthAdjust="spacingAndGlyphs">ROY</text>
    </g>
  </svg>;
}
