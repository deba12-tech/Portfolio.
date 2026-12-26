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
        <h2>Design <em>meets</em> code<span>.</span></h2>
        <div className="fusion-sub">The two sides of my work.</div>
      </div>
      <div className="fusion-bottom">
        <div className="fusion-phase fusion-phase-before"><strong>Scroll to bring them together.</strong></div>
        <div className="fusion-phase fusion-phase-after"><strong>One idea, two disciplines.</strong></div>
        <div className="fusion-meter" aria-hidden="true"><i/></div>
        <span className="fusion-instruction">Scroll to continue ↓</span>
      </div>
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
  const dust = Array.from({ length: touch ? 42 : 74 }, (_, i) => ({
    x: seeded(i + 1), y: seeded(i + 405), brightness: .15 + seeded(i + 719) * .57,
    size: .35 + seeded(i + 952) * 1.35, drift: seeded(i + 1083) - .5,
  }));
  const sparks = Array.from({ length: touch ? 60 : 97 }, (_, i) => ({
    angle: seeded(i + 2100) * TAU, speed: .24 + seeded(i + 2101) * .82,
    size: .5 + seeded(i + 2102) * 2.1, curl: (seeded(i + 2103) - .5) * 1.35,
    light: seeded(i + 2104), delay: seeded(i + 2105) * .16,
  }));

  // Original studio-lit sphere renders are generated at build time, so
  // every scroll frame only composites a few sharp images instead of drawing
  // hundreds of wireframe paths. Lighting stays in the same physical direction.
  type Material = "red" | "rose" | "merged";
  const sprites:Record<Material,HTMLImageElement> = {
    red: new Image(), rose: new Image(), merged: new Image(),
  };
  const sources:Record<Material,string> = {
    red: "/editorial/fusion-orb-red.webp",
    rose: "/editorial/fusion-orb-rose.webp",
    merged: "/editorial/fusion-orb-merged.webp",
  };
  const orb = (x:number,y:number,r:number,color:Material,alpha:number,compression=0) => {
    if(alpha < .006 || !ctx) return;
    const pink=color==="rose", glow=pink?"255,171,192":"238,33,66";
    ctx.save();ctx.globalAlpha=alpha;
    const halo=ctx.createRadialGradient(x,y,r*.56,x,y,r*2.15);
    halo.addColorStop(0,"rgba("+glow+",.18)");
    halo.addColorStop(.4,"rgba("+glow+",.075)");
    halo.addColorStop(1,"rgba("+glow+",0)");
    ctx.fillStyle=halo;ctx.fillRect(x-r*2.15,y-r*2.15,r*4.3,r*4.3);
    ctx.translate(x,y);
    // A slight elastic compression at contact, easing back to a true sphere.
    ctx.scale(1-compression*.09,1+compression*.045);
    const sprite=sprites[color],rr=r*1.026;
    if(sprite.complete&&sprite.naturalWidth>0){
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
      ctx.drawImage(sprite,-rr,-rr,2*rr,2*rr);
    }else{
      const fallback=ctx.createRadialGradient(-r*.35,-r*.4,r*.02,0,0,r);
      fallback.addColorStop(0,pink?"#fff0e9":"#ffb7be");
      fallback.addColorStop(.4,pink?"#d299ac":"#d51c39");
      fallback.addColorStop(1,pink?"#542934":"#280713");
      ctx.fillStyle=fallback;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();
    }
    ctx.restore();
  };
  const shadow = (x:number,y:number,r:number,color:Material,alpha:number) => {
    if(!ctx||alpha<.006)return;
    ctx.save();ctx.globalAlpha=alpha*.47;ctx.translate(x,y);ctx.scale(1,.18);
    const reflection=ctx.createRadialGradient(0,0,0,0,0,r*1.45);
    reflection.addColorStop(0,color==="rose"?"rgba(244,153,178,.35)":"rgba(223,29,59,.33)");
    reflection.addColorStop(.44,"rgba(135,22,47,.14)");reflection.addColorStop(1,"transparent");
    ctx.fillStyle=reflection;ctx.fillRect(-r*1.45,-r*1.45,r*2.9,r*2.9);ctx.restore();
  };
  const mergeFrames=Array.from({length:17},()=>new Image());
  const blendCanvas=document.createElement("canvas");
  blendCanvas.width=640;blendCanvas.height=448;
  const blendCtx=blendCanvas.getContext("2d");
  let mergeLoaded=false;
  const ensureMergeFrames=()=>{
    if(mergeLoaded)return;
    mergeLoaded=true;
    mergeFrames.forEach((frame,i)=>{
      frame.onload=()=>scheduleDraw(true);
      frame.src="/editorial/fusion-merge-"+String(i).padStart(2,"0")+".webp";
    });
  };
  const fusedBody=(x:number,y:number,r:number,t:number)=>{
    if(!ctx)return;
    const cursor=clamp(t)*(mergeFrames.length-1),i=Math.floor(cursor),f=cursor-i;
    const left=mergeFrames[i],right=mergeFrames[Math.min(i+1,mergeFrames.length-1)];
    const ready=(im:HTMLImageElement)=>im.complete&&im.naturalWidth>0;
    const width=r*4.08,height=width*.7;
    if(ready(left)&&ready(right)&&blendCtx){
      // Add premultiplied neighboring frames rather than fading three
      // translucent spheres over each other. Edges and lighting remain solid.
      blendCtx.clearRect(0,0,640,448);
      blendCtx.globalCompositeOperation="lighter";
      blendCtx.globalAlpha=1-f;blendCtx.drawImage(left,0,0,640,448);
      if(f>0){blendCtx.globalAlpha=f;blendCtx.drawImage(right,0,0,640,448)}
      blendCtx.globalAlpha=1;blendCtx.globalCompositeOperation="source-over";
      ctx.drawImage(blendCanvas,x-width/2,y-height/2,width,height);
    }else{
      const available=mergeFrames.map((frame,j)=>({frame,j})).filter(e=>ready(e.frame)).sort((a,b)=>Math.abs(a.j-cursor)-Math.abs(b.j-cursor))[0];
      if(available)ctx.drawImage(available.frame,x-width/2,y-height/2,width,height);
      else orb(x,y,r*1.26,"merged",1);
    }
  };
  const lineCount = touch ? 12 : 18;
  const segments = touch ? 46 : 64;
  function draw(progress: number) {
    if (!ctx || !w || !h) return;
    const p = clamp(progress), s = Math.min(w, h);
    const centerX = w * .5, centerY = h * .515;
    const radius = Math.min(w * (touch ? .148 : .14), h * .142);
    const approach = smooth(0, .47, p);
    const collapse = smooth(.47,.66,p);
    const merged = smooth(.50,.69,p);
    const firstX = mix(mix(w * .23, centerX - radius * .91, approach),centerX-radius*.07,collapse);
    const secondX = mix(mix(w * .77, centerX + radius * .91, approach),centerX+radius*.07,collapse);
    const firstY = mix(h * .445, centerY, approach);
    const secondY = mix(h * .575, centerY, approach);
    const impact = smooth(.45, .56, p) * (1 - smooth(.62, .84, p));
    const finalRadius = radius * (1.18 + .12 * smooth(.54,.76,p) - .04 * smooth(.80,1,p));
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const base = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, w * .72);
    base.addColorStop(0, "#26121e"); base.addColorStop(.46, "#170e15"); base.addColorStop(1, "#0c0c10");
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);

    // Warped magnetic-looking field lines are original procedural geometry.
    const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(235,58,92,.012)");
      grad.addColorStop(.27, "rgba(235,74,102,.09)");
      grad.addColorStop(.5, "rgba(255,172,187," + (.11 + impact * .19) + ")");
      grad.addColorStop(.73, "rgba(235,74,102,.09)");
      grad.addColorStop(1, "rgba(235,58,92,.012)");
    ctx.strokeStyle = grad;
    for (let row = 0; row < lineCount; row++) {
      const t = (row - (lineCount-1)/2) / ((lineCount-1)/2), y0 = centerY + t * h * .63;
      ctx.lineWidth = row % 5 === 0 ? .95 : .6;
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
    shadow(firstX,h*.735,radius,"red",pairAlpha);
    shadow(secondX,h*.735,radius,"rose",pairAlpha);
    shadow(centerX,h*.735,finalRadius,"merged",merged);
    if(p<.47){
      orb(firstX, firstY, radius, "red", 1, 0);
      orb(secondX, secondY, radius, "rose", 1, 0);
    }else{
      // Actual ray-intersected smooth-union geometry in 17 baked 3D frames:
      // the two spheres form a neck, then contract into a single marbled orb.
      fusedBody(centerX, centerY, radius, smooth(.47,.69,p));
    }

    // Labels follow the approaching particles, then disappear into the clash.
    const labelAlpha = pairAlpha * (1 - smooth(.42, .54, p));
    if (labelAlpha > .05) {
      ctx.save(); ctx.globalAlpha = labelAlpha;
      ctx.fillStyle = "#ffe4ea"; ctx.font = "500 " + Math.max(10, Math.min(15, w * .019)) + "px 'DM Mono', monospace";
      ctx.textAlign = "center"; ctx.fillText("D E S I G N", firstX, firstY + radius + 25);
      ctx.fillText("C O D E", secondX, secondY + radius + 25); ctx.restore();
    }

    // The impact is a gradual luminous shockwave, not a strobe.
    if (p > .49) {
      const elapsed = clamp((p - .49) / .51);
      const ringAlpha = Math.sin(Math.PI * elapsed) * .45;
      ctx.save();
      for (let i = 0; i < 3; i++) {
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
      bloom.addColorStop(0, "rgba(255,209,205," + impact * .47 + ")");
      bloom.addColorStop(.28, "rgba(255,63,89," + impact * .14 + ")");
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
    const ratio = Math.min(touch ? 1.08 : 1.32, window.devicePixelRatio || 1, 1840 / Math.max(1,width), 1200 / Math.max(1,height));
    if(width===w && height===h && ratio===pixelRatio) return;
    w=width; h=height; pixelRatio=ratio;
    canvas.width = Math.max(1,Math.round(w * pixelRatio)); canvas.height = Math.max(1,Math.round(h * pixelRatio));
    scheduleDraw(true);
  }

  for (const color of Object.keys(sprites) as Material[]) {
    sprites[color].onload=()=>scheduleDraw(true);
    sprites[color].src=sources[color];
  }
  stage.classList.add("has-canvas");
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const visibility = new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting;
    if(visible){ensureMergeFrames();scheduleDraw(true);}else{cancelAnimationFrame(frame);frame=0;}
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
    for (const sprite of Object.values(sprites)) sprite.onload=null;
    for (const sprite of mergeFrames) sprite.onload=null;
    tween.scrollTrigger?.kill(); tween.kill();
    stage.classList.remove("has-canvas");
    for (const element of [before, after, meter, instruction]) element?.removeAttribute("style");
    stage.removeAttribute("data-fusion-phase");stage.removeAttribute("data-fusion-progress");
  };
}
