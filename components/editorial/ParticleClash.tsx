"use client";

import gsap from "gsap";


const clamp = (x: number) => Math.max(0, Math.min(1, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const TAU = Math.PI * 2;
function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function ParticleClash() {
  return <section id="fusion" className="fusion-sequence" aria-label="Design meets code, a scroll-controlled creative collision">
    <div className="fusion-stage">
      <div className="fusion-fallback" aria-hidden="true"><i/><i/></div>
      <canvas className="fusion-canvas" aria-hidden="true"/>
      <div className="fusion-heading">
        <p><span>✦</span> THE CREATIVE COLLISION <span>✦</span></p>
        <h2>Design <em>meets</em> code<span>.</span></h2>
        <div className="fusion-sub">Two disciplines. One creative force.</div>
      </div>
      <div className="fusion-bottom">
        <div className="fusion-phase fusion-phase-before"><span>01 / TWO DISCIPLINES</span><strong>Scroll to bring them together.</strong></div>
        <div className="fusion-phase fusion-phase-after"><span>02 / ONE CREATIVE FORCE</span><strong>Ideas become experiences.</strong></div>
        <div className="fusion-meter" aria-hidden="true"><i/></div>
        <span className="fusion-instruction">SCROLL TO FUSE ↓</span>
      </div>
      <div className="fusion-coordinate" aria-hidden="true"><span>DR / FIELD STUDY</span><span>DESIGN × DEVELOPMENT</span></div>
    </div>
  </section>;
}

/** A deterministic, silent visual. Every particle position is a function of
 * scroll progress, so reversing the scroll also reverses the collision. */
export function setupParticleClash(root: HTMLElement, touch = false) {
  const section = root.querySelector<HTMLElement>(".fusion-sequence");
  const stage = section?.querySelector<HTMLElement>(".fusion-stage");
  const canvas = stage?.querySelector<HTMLCanvasElement>("canvas");
  const ctx = canvas?.getContext("2d");
  if (!section || !stage || !canvas || !ctx) return () => {};
  const before = stage.querySelector<HTMLElement>(".fusion-phase-before");
  const after = stage.querySelector<HTMLElement>(".fusion-phase-after");
  const meter = stage.querySelector<HTMLElement>(".fusion-meter i");
  const instruction = stage.querySelector<HTMLElement>(".fusion-instruction");
  const activeStage = stage;
  const state = { progress: 0 };
  let w = 0, h = 0, pixelRatio = 1;
  const dust = Array.from({ length: touch ? 65 : 110 }, (_, i) => ({
    x: seeded(i + 1), y: seeded(i + 405), brightness: .15 + seeded(i + 719) * .57,
    size: .35 + seeded(i + 952) * 1.35, drift: seeded(i + 1083) - .5,
  }));
  const sparks = Array.from({ length: touch ? 85 : 140 }, (_, i) => ({
    angle: seeded(i + 2100) * TAU, speed: .24 + seeded(i + 2101) * .82,
    size: .5 + seeded(i + 2102) * 2.1, curl: (seeded(i + 2103) - .5) * 1.35,
    light: seeded(i + 2104), delay: seeded(i + 2105) * .16,
  }));

  function paintOrb(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: "red" | "rose", alpha: number, p: number) {
    if (alpha < .006) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const halo = ctx.createRadialGradient(x, y, r * .26, x, y, r * 3.1);
    halo.addColorStop(0, color === "red" ? "rgba(255,42,57,.52)" : "rgba(255,118,151,.42)");
    halo.addColorStop(.29, color === "red" ? "rgba(239,22,52,.28)" : "rgba(255,66,113,.24)");
    halo.addColorStop(1, "rgba(232,12,46,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 3.1, y - r * 3.1, r * 6.2, r * 6.2);

    const fill = ctx.createRadialGradient(x - r * .32, y - r * .38, r * .045, x, y, r);
    fill.addColorStop(0, color === "red" ? "#ffadad" : "#ffe0eb");
    fill.addColorStop(.24, color === "red" ? "#fa5266" : "#ff91ae");
    fill.addColorStop(.64, color === "red" ? "#a80d34" : "#b92757");
    fill.addColorStop(.86, "#3d0719");
    fill.addColorStop(.975, "#fa375a");
    fill.addColorStop(1, "#ffb5bd");
    ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();

    // A fine luminous shell, ribbed spherical meridians and moving flecks.
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - .5, 0, TAU); ctx.clip();
    for (let i = 0; i < 18; i++) {
      const q = (i - 8.5) / 8.5;
      const offset = Math.sin(p * 4 + i * .5) * r * .07;
      ctx.strokeStyle = "rgba(255,207,218," + (.045 + (1 - Math.abs(q)) * .13) + ")";
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.ellipse(x + offset, y, r * Math.max(.05, Math.abs(Math.cos(q * Math.PI * .52))), r * .98,
        q * .43 + p * .48, 0, TAU);
      ctx.stroke();
    }
    for (let i = 0; i < 115; i++) {
      const a = TAU * seeded(i + 413) + p * (i % 2 ? .95 : -.55);
      const d = Math.sqrt(seeded(i + 912)) * r * .96;
      ctx.fillStyle = "rgba(255,225,233," + (.08 + seeded(i + 1800) * .46) + ")";
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, .28 + seeded(i + 255) * 1.2, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255,190,203,.87)"; ctx.lineWidth = Math.max(1.1, r * .014);
    ctx.shadowBlur = r * .12; ctx.shadowColor = "#ff3857";
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
  }

  // Draw the luminous sphere, meridians, flecks and halo once into a cached
  // sprite rather than rebuilding hundreds of paths while the visitor scrolls.
  const makeSprite = (color: "red" | "rose") => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = touch ? 320 : 480;
    const c = sprite.getContext("2d");
    if (c) paintOrb(c, sprite.width/2, sprite.height/2, sprite.width/6.4, color, 1, 0);
    return sprite;
  };
  const sprites = { red: makeSprite("red"), rose: makeSprite("rose") };
  const orb = (x: number,y: number,r: number,color: "red"|"rose",alpha: number,p: number) => {
    if(alpha < .006 || !ctx) return;
    ctx.save(); ctx.globalAlpha=alpha; ctx.translate(x,y); ctx.rotate(p*.45);
    const half=r*3.2;
    ctx.drawImage(sprites[color],-half,-half,half*2,half*2);
    ctx.restore();
  };
  const lineCount = touch ? 24 : 32;
  const segments = touch ? 50 : 74;
  function draw(progress: number) {
    if (!ctx || !w || !h) return;
    const p = clamp(progress), s = Math.min(w, h);
    const centerX = w * .5, centerY = h * .52;
    const radius = Math.min(w * .117, h * .116);
    const approach = smooth(0, .59, p);
    const merged = smooth(.48, .68, p);
    const firstX = mix(w * .19, centerX - radius * .09, approach);
    const secondX = mix(w * .81, centerX + radius * .09, approach);
    const firstY = mix(h * .43, centerY, approach);
    const secondY = mix(h * .61, centerY, approach);
    const impact = smooth(.47, .58, p) * (1 - smooth(.63, .84, p));
    const finalRadius = radius * (1.16 + .19 * smooth(.59, .79, p) - .09 * smooth(.83, 1, p));
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const base = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, w * .72);
    base.addColorStop(0, "#2b0a18"); base.addColorStop(.42, "#1a0a10"); base.addColorStop(1, "#0c0c0f");
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);

    // Warped magnetic-looking field lines are original procedural geometry.
    const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(235,58,92,.05)");
      grad.addColorStop(.27, "rgba(235,74,102,.24)");
      grad.addColorStop(.5, "rgba(255,172,187," + (.16 + impact * .28) + ")");
      grad.addColorStop(.73, "rgba(235,74,102,.24)");
      grad.addColorStop(1, "rgba(235,58,92,.05)");
    ctx.strokeStyle = grad;
    for (let row = 0; row < lineCount; row++) {
      const t = (row - (lineCount-1)/2) / ((lineCount-1)/2), y0 = centerY + t * h * .63;
      ctx.lineWidth = row % 5 === 0 ? 1.2 : .7;
      ctx.beginPath();
      for (let j = 0; j <= segments; j++) {
        const x = j / segments * w;
        const ax = (x - firstX) / (w * .2), bx = (x - secondX) / (w * .2);
        const cx = (x - centerX) / (w * .19);
        const warp = (Math.exp(-ax * ax) * (firstY - centerY) * .2 +
          Math.exp(-bx * bx) * (secondY - centerY) * .2) * (1 - merged);
        const compressed = Math.exp(-cx * cx) * Math.sin(t * Math.PI * 1.15) * h * .15 * (merged + impact * .35);
        const wave = Math.sin(j / segments * 3.85 + row / lineCount * 4.56 + p * 3.6) * s * .025;
        const y = y0 + warp - compressed + wave * (1 - Math.abs(t) * .5);
        if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Quiet, slow background motes. No time dependence, random flicker or autoplay.
    for (const d of dust) {
      const x = (d.x * w + p * d.drift * 45 + w) % w, y = d.y * h;
      ctx.fillStyle = "rgba(255,150,170," + d.brightness * .46 + ")";
      ctx.beginPath(); ctx.arc(x, y, d.size, 0, TAU); ctx.fill();
    }

    const pairAlpha = 1 - merged;
    orb(firstX, firstY, radius, "red", pairAlpha, p);
    orb(secondX, secondY, radius, "rose", pairAlpha, p);
    orb(centerX, centerY, finalRadius, "red", merged, p * 1.5);

    // Labels follow the approaching particles, then disappear into the clash.
    const labelAlpha = pairAlpha * (1 - smooth(.42, .54, p));
    if (labelAlpha > .05) {
      ctx.save(); ctx.globalAlpha = labelAlpha;
      ctx.fillStyle = "#ffe4ea"; ctx.font = "500 " + Math.max(10, Math.min(15, w * .019)) + "px 'DM Mono', monospace";
      ctx.textAlign = "center"; ctx.fillText("D E S I G N", firstX, firstY + radius + 29);
      ctx.fillText("C O D E", secondX, secondY + radius + 29); ctx.restore();
    }

    // The impact is a gradual luminous shockwave, not a strobe.
    if (p > .49) {
      const elapsed = clamp((p - .49) / .51);
      const ringAlpha = Math.sin(Math.PI * elapsed) * .65;
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const u = clamp((elapsed - i * .08) / .78);
        if (u <= 0 || u >= 1) continue;
        ctx.strokeStyle = "rgba(255,144,164," + (1 - u) * ringAlpha * .7 + ")";
        ctx.lineWidth = 1.5 - i * .23; ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius * (1 + 5.3 * u), radius * (1 + 3.2 * u), -.16, 0, TAU); ctx.stroke();
      }
      ctx.globalCompositeOperation = "lighter";
      for (const spark of sparks) {
        const u = clamp((elapsed - spark.delay) / (1 - spark.delay));
        if (u <= 0 || u >= .99) continue;
        const travel = radius * (.96 + 5.6 * u * spark.speed);
        const angle = spark.angle + spark.curl * u;
        const px = centerX + Math.cos(angle) * travel;
        const py = centerY + Math.sin(angle) * travel * .75;
        const len = (7 + radius * .19 * spark.speed) * Math.sin(Math.PI * u);
        const a = (1 - u) * (.48 + spark.light * .45) * smooth(0, .1, u);
        ctx.strokeStyle = "rgba(255," + (100 + Math.round(spark.light * 135)) + ",175," + a + ")";
        ctx.lineWidth = spark.size * .7;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - Math.cos(angle) * len, py - Math.sin(angle) * len * .75); ctx.stroke();
        ctx.fillStyle = "rgba(255,220,213," + a + ")"; ctx.beginPath(); ctx.arc(px, py, spark.size * (1 - u * .35), 0, TAU); ctx.fill();
      }
      ctx.restore();
      const bloom = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 2.8);
      bloom.addColorStop(0, "rgba(255,209,205," + impact * .68 + ")");
      bloom.addColorStop(.28, "rgba(255,63,89," + impact * .24 + ")");
      bloom.addColorStop(1, "rgba(255,28,61,0)");
      ctx.fillStyle = bloom; ctx.fillRect(centerX - radius * 2.8, centerY - radius * 2.8, radius * 5.6, radius * 5.6);
    }

    if (before) before.style.opacity = String(1 - smooth(.45, .61, p));
    if (after) after.style.opacity = String(smooth(.60, .71, p));
    if (meter) meter.style.transform = "scaleX(" + p + ")";
    if (instruction) instruction.style.opacity = String(1 - smooth(.78, .98, p) * .6);
    activeStage.dataset.fusionPhase = p < .46 ? "approach" : p < .69 ? "impact" : "merged";
    activeStage.dataset.fusionProgress = p.toFixed(3);
  }

  let visible = false, frame = 0, lastDraw = -1;
  const scheduleDraw = (force = false) => {
    if (force) lastDraw = -1;
    if (!visible || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!visible || Math.abs(state.progress-lastDraw)<.0006) return;
      lastDraw=state.progress;
      draw(state.progress);
    });
  };
  function resize() {
    if (!canvas || !stage) return;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    const ratio = Math.min(touch ? .76 : 1, 1440 / Math.max(1,width), 900 / Math.max(1,height));
    if(width===w && height===h && ratio===pixelRatio) return;
    w=width; h=height; pixelRatio=ratio;
    canvas.width = Math.max(1,Math.round(w * pixelRatio)); canvas.height = Math.max(1,Math.round(h * pixelRatio));
    scheduleDraw(true);
  }

  stage.classList.add("has-canvas");
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const visibility = new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting;
    if(visible)scheduleDraw(true);else{cancelAnimationFrame(frame);frame=0;}
  },{rootMargin:"100px 0px"});
  visibility.observe(stage);
  const isSticky=stage.classList.contains("native-scroll-stage");
  const tween = gsap.fromTo(state, { progress: 0 }, {
    progress: 1, ease: "none", onUpdate: () => scheduleDraw(),
    scrollTrigger: {
      id: "particle-clash", trigger: section,
      start: isSticky ? "top top" : "top 70%",
      end: isSticky ? () => "+=" + Math.max(1, section.offsetHeight-stage.offsetHeight) : "bottom 25%",
      scrub: touch ? true : .12, invalidateOnRefresh: true, refreshPriority: 8,
      onRefresh: () => scheduleDraw(true),
    },
  });
  return () => {
    observer.disconnect(); visibility.disconnect(); cancelAnimationFrame(frame);
    tween.scrollTrigger?.kill(); tween.kill();
    stage.classList.remove("has-canvas");
    for (const element of [before, after, meter, instruction]) element?.removeAttribute("style");
    stage.removeAttribute("data-fusion-phase");stage.removeAttribute("data-fusion-progress");
  };
}
