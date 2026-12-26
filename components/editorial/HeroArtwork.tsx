"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type Wave = { x: number; y: number; born: number };
type Ring = { x: number; y: number; radius: number; gain: number };
type Renderer = {
  mode: string;
  resize: (width: number, height: number) => void;
  draw: (rings: Ring[], width: number, height: number) => void;
  dispose: () => void;
};

const VERTEX = `
attribute vec2 aPosition;
varying vec2 vUV;
void main() {
  gl_Position = vec4(aPosition,0.0,1.0);
  vUV = vec2((aPosition.x+1.0)*.5,(1.0-aPosition.y)*.5);
}`;
const FRAGMENT = `
precision mediump float;
varying vec2 vUV;
uniform sampler2D uArt;
uniform vec2 uSize;
uniform vec4 uRings[4];
void main() {
  vec2 pixel = vUV*uSize;
  vec2 shift = vec2(0.);
  float sheen = 0.;
  for (int i=0;i<4;i++) {
    vec4 ring = uRings[i];
    if (ring.w > 0.001) {
      vec2 d = pixel-ring.xy*uSize;
      float r = length(d);
      float delta = r-ring.z;
      if (abs(delta)<40. && r>.5) {
        float profile = sin(delta*.22)*exp(-delta*delta/338.)*ring.w;
        shift += d/r * profile;
        float crest = delta-2.;
        sheen += exp(-crest*crest/46.08)*ring.w;
      }
    }
  }
  vec4 art = texture2D(uArt,clamp(vUV+clamp(shift,vec2(-1.),vec2(1.))*14.5/uSize,0.,1.));
  art.rgb = mix(art.rgb, vec3(1.,.88,.92)*art.a, min(1.,sheen)*.09);
  gl_FragColor = art;
}`;

/** The GPU samples the original wordmark texture once per pixel. There are no
 * per-frame SVG filter changes, PNG encodes, or browser image decodes. */
function gpuRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement): Renderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: true, antialias: false, premultipliedAlpha: true,
    powerPreference: "high-performance", failIfMajorPerformanceCaveat: true,
    depth: false, stencil: false,
  });
  if (!gl) return null;
  const shader = (kind: number, source: string) => {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader,source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
    return shader;
  };
  const vs = shader(gl.VERTEX_SHADER,VERTEX), fs = shader(gl.FRAGMENT_SHADER,FRAGMENT);
  const program = gl.createProgram();
  const buffer = gl.createBuffer(), texture = gl.createTexture();
  if (!vs || !fs || !program || !buffer || !texture) return null;
  gl.attachShader(program,vs); gl.attachShader(program,fs); gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program,"aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.uniform1i(gl.getUniformLocation(program,"uArt"),0);
  const sizeLoc = gl.getUniformLocation(program,"uSize");
  const ringLoc = gl.getUniformLocation(program,"uRings[0]");
  const values = new Float32Array(16);
  return {
    mode: "gpu",
    resize(width,height) {
      const ratio=Math.min(1,1600/width,1000/height);
      canvas.width=Math.max(1,Math.round(width*ratio));
      canvas.height=Math.max(1,Math.round(height*ratio));
      gl.viewport(0,0,canvas.width,canvas.height);
    },
    draw(rings,width,height) {
      values.fill(0);
      rings.slice(-4).forEach((r,i)=>values.set([r.x,r.y,r.radius,r.gain],i*4));
      gl.uniform2f(sizeLoc,width,height); gl.uniform4fv(ringLoc,values);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    },
    dispose() {gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);},
  };
}

/** If accelerated WebGL is unavailable, only update small damaged tiles in a
 * cached 2D raster. Pixels outside the ripples are never recalculated. */
function cpuRenderer(canvas: HTMLCanvasElement,image: HTMLImageElement): Renderer | null {
  const ctx=canvas.getContext("2d",{alpha:true});
  const source=document.createElement("canvas");
  const off=source.getContext("2d",{willReadFrequently:true});
  if (!ctx || !off) return null;
  let base: Uint8ClampedArray;
  let W=1,H=1;
  const TILE=40;
  let previous=new Set<number>();
  const profile=new Float32Array(161), highlights=new Float32Array(161);
  for(let i=0;i<161;i++){
    const d=(i-80)/2;
    profile[i]=Math.sin(d*.22)*Math.exp(-d*d/338);
    highlights[i]=Math.exp(-(d-2)*(d-2)/46.08);
  }
  const restore=(index:number,columns:number)=>{
    const x=(index%columns)*TILE,y=Math.floor(index/columns)*TILE;
    const w=Math.min(TILE,W-x),h=Math.min(TILE,H-y);
    ctx.clearRect(x,y,w,h);
    ctx.drawImage(source,x,y,w,h,x,y,w,h);
  };
  return {
    mode:"local-canvas",
    resize(width,height) {
      const ratio=Math.min(1,1440/width,900/height);
      W=canvas.width=source.width=Math.max(1,Math.round(width*ratio));
      H=canvas.height=source.height=Math.max(1,Math.round(height*ratio));
      off.clearRect(0,0,W,H);off.drawImage(image,0,0,W,H);
      base=off.getImageData(0,0,W,H).data;
      ctx.clearRect(0,0,W,H);ctx.drawImage(source,0,0);
      previous=new Set();
    },
    draw(rings,width,height){
      const sx=W/width,sy=H/height,columns=Math.ceil(W/TILE),rows=Math.ceil(H/TILE);
      const active=rings.slice(-3);
      const tiles=new Map<number,Ring[]>();
      for(const r of active){
        const range=r.radius+40;
        const x0=Math.max(0,Math.floor((r.x*W-range*sx)/TILE));
        const x1=Math.min(columns-1,Math.floor((r.x*W+range*sx)/TILE));
        const y0=Math.max(0,Math.floor((r.y*H-range*sy)/TILE));
        const y1=Math.min(rows-1,Math.floor((r.y*H+range*sy)/TILE));
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
          const key=y*columns+x;
          const list=tiles.get(key);
          if(list)list.push(r);else tiles.set(key,[r]);
        }
      }
      previous.forEach(index=>{if(!tiles.has(index))restore(index,columns)});
      for(const [index,rings] of tiles){
        const x=(index%columns)*TILE,y=Math.floor(index/columns)*TILE;
        const w=Math.min(TILE,W-x),h=Math.min(TILE,H-y);
        const patch=ctx.createImageData(w,h),p=patch.data;
        let j=0;
        for(let row=0;row<h;row++)for(let col=0;col<w;col++){
          const px=x+col,py=y+row;
          let dx=0,dy=0,sheen=0;
          for(const r of rings){
            const a=(px-r.x*W)/sx,b=(py-r.y*H)/sy;
            const d=Math.sqrt(a*a+b*b),delta=d-r.radius;
            if(Math.abs(delta)>=40||d<.5)continue;
            const q=Math.round(delta*2+80),wave=profile[q]*r.gain;
            dx+=a/d*wave;dy+=b/d*wave;sheen+=highlights[q]*r.gain;
          }
          const ux=Math.max(0,Math.min(W-1,Math.round(px+Math.max(-1,Math.min(1,dx))*14.5*sx)));
          const uy=Math.max(0,Math.min(H-1,Math.round(py+Math.max(-1,Math.min(1,dy))*14.5*sy)));
          const k=(uy*W+ux)*4;
          const glint=Math.min(1,sheen)*.09;
          p[j++]=base[k]+(255-base[k])*glint;
          p[j++]=base[k+1]+(224-base[k+1])*glint;
          p[j++]=base[k+2]+(235-base[k+2])*glint;
          p[j++]=base[k+3];
        }
        ctx.putImageData(patch,x,y);
      }
      previous=new Set(tiles.keys());
    },
    dispose(){previous.clear()},
  };
}

export function HeroWordmark() {
  const artwork=useRef<HTMLDivElement>(null);
  const gpu=useRef<HTMLCanvasElement>(null);
  const cpu=useRef<HTMLCanvasElement>(null);

  useEffect(()=>{
    const root=artwork.current, gpuCanvas=gpu.current,cpuCanvas=cpu.current;
    const scene=root?.closest<HTMLElement>(".cinema-hero");
    if(!root||!scene||!gpuCanvas||!cpuCanvas)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine=window.matchMedia("(any-pointer: fine)");
    let renderer:Renderer|null=null;
    let waves:Wave[]=[];
    let frame=0, visible=true, alive=true, lastEmit=-Infinity, lastX=-1,lastY=-1;
    const image=new window.Image();
    image.src="/editorial/hero-wordmark.png";
    const reset=()=>{
      cancelAnimationFrame(frame);frame=0;waves=[];lastEmit=-Infinity;lastX=-1;lastY=-1;
      root.dataset.rippleActive="false";
    };
    const resize=()=>{
      if(!renderer)return;
      renderer.resize(Math.max(1,root.clientWidth),Math.max(1,root.clientHeight));
    };
    const prepare=()=>{
      if(image.complete && image.naturalWidth) root.dataset.wordmarkReady="true";
      if(!alive||renderer||reduced.matches||!fine.matches||!image.complete||!image.naturalWidth)return;
      try{renderer=gpuRenderer(gpuCanvas,image)}catch{renderer=null}
      if(!renderer){try{renderer=cpuRenderer(cpuCanvas,image)}catch{renderer=null}}
      if(renderer){root.dataset.rippleEngine=renderer.mode;resize();renderer.draw([],root.clientWidth,root.clientHeight)}
    };
    image.addEventListener("load",prepare);
    if(image.complete)prepare();
    const tick=(now:number)=>{
      frame=0;
      if(!visible||reduced.matches||!renderer){reset();return}
      waves=waves.filter(w=>now-w.born<640);
      if(!waves.length){reset();return}
      const rect=root.getBoundingClientRect();
      const rings=waves.map(w=>{
        const age=Math.max(0,(now-w.born)/1000);
        return {x:w.x,y:w.y,radius:135*age+6,gain:Math.pow(Math.max(0,1-age/.64),1.4)}
      });
      renderer.draw(rings,Math.max(1,rect.width),Math.max(1,rect.height));
      root.dataset.rippleActive="true";
      frame=requestAnimationFrame(tick);
    };
    const move=(e:PointerEvent)=>{
      if(!visible||reduced.matches||e.pointerType==="touch")return;
      if(!renderer)prepare();
      if(!renderer)return;
      const rect=root.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
      if(x<0||x>1||y<0||y>1)return;
      const now=performance.now();
      const distance=Math.hypot((x-lastX)*rect.width,(y-lastY)*rect.height);
      if(now-lastEmit<55||(lastX>=0&&distance<12))return;
      waves.push({x,y,born:now});if(waves.length>4)waves.shift();
      lastEmit=now;lastX=x;lastY=y;
      if(!frame)frame=requestAnimationFrame(tick);
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)reset()});
    observer.observe(scene);
    const dimensions=new ResizeObserver(resize);dimensions.observe(root);
    const motionChanged=()=>{if(reduced.matches||!fine.matches)reset();else prepare()};
    const lost=(event:Event)=>{event.preventDefault();reset();renderer?.dispose();renderer=cpuRenderer(cpuCanvas,image);if(renderer){root.dataset.rippleEngine=renderer.mode;resize()}};
    gpuCanvas.addEventListener("webglcontextlost",lost);
    reduced.addEventListener("change",motionChanged); fine.addEventListener("change",motionChanged);
    scene.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("wheel",reset,{passive:true});
    window.addEventListener("touchstart",reset,{passive:true});
    return ()=>{
      alive=false;reset();renderer?.dispose();
      observer.disconnect();dimensions.disconnect();
      image.removeEventListener("load",prepare);
      gpuCanvas.removeEventListener("webglcontextlost",lost);
      reduced.removeEventListener("change",motionChanged);fine.removeEventListener("change",motionChanged);
      scene.removeEventListener("pointermove",move);
      window.removeEventListener("wheel",reset);window.removeEventListener("touchstart",reset);
    };
  },[]);

  return <div ref={artwork} className="cinema-wordmark" aria-hidden="true" data-ripple-active="false">
    <svg className="wordmark-static" viewBox="0 0 1500 900" preserveAspectRatio="none">
      <defs><linearGradient id="title-crimson" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f74862"/><stop offset="50%" stopColor="#ed173c"/><stop offset="100%" stopColor="#720816"/></linearGradient></defs>
      <g fill="url(#title-crimson)" fontFamily="Anton, Impact, sans-serif" fontWeight="400">
        <text className="name-top" x="18" y="442" fontSize="490" textLength="1464" lengthAdjust="spacingAndGlyphs">DEBANGAN</text>
        <text className="name-bottom" x="92" y="895" fontSize="515" textLength="1316" lengthAdjust="spacingAndGlyphs">ROY</text>
      </g>
    </svg>
    <Image unoptimized loading="eager" width={2250} height={1350} className="wordmark-raster" src="/editorial/hero-wordmark.png" alt="" aria-hidden="true" draggable={false}/>
    <canvas className="wordmark-render wordmark-gpu" ref={gpu}/>
    <canvas className="wordmark-render wordmark-cpu" ref={cpu}/>
  </div>;
}
