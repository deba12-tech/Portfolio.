"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/config/projects";

const nav = [["Home","#hero"],["Work","#projects"],["About","#about"],["Gallery","#gallery"],["Design","#design"],["Contact","#contact"]];
export function CinematicNav() {
 const [open,setOpen]=useState(false);
 const [light,setLight]=useState(false);
 useEffect(()=>{document.documentElement.dataset.palette=light?"light":"dark";return()=>{delete document.documentElement.dataset.palette}},[light]);
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[open]);
 return <header className="floating-nav">
   <button type="button" className="nav-menu-trigger" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="cinematic-menu" onClick={()=>setOpen(!open)}><span/><span/><span/></button>
   <a className="cine-logo" href="#hero" aria-label="Debangan Roy, home" onClick={()=>setOpen(false)}><svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true"><path d="M32 6 59 32 32 58 5 32Z" stroke="currentColor" strokeWidth="5" fill="none"/><path d="M17 23h7c5 0 8 4 8 9s-3 9-8 9h-7zm19 0h7c5 0 7 3 7 6s-2 6-7 6h-7m8 0 6 6" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round"/></svg></a>
   <button className="theme-toggle" type="button" aria-label={light?"Switch to dark theme":"Switch to light theme"} aria-pressed={light} onClick={()=>setLight(!light)}><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.4" stroke="currentColor" strokeWidth="2.5" fill="none"/><path d="M16 2.6a13.4 13.4 0 0 0 0 26.8z" fill="currentColor"/><circle cx="16" cy="16" r="6" fill="var(--bg)"/></svg></button>
   {open&&<nav className="floating-menu" id="cinematic-menu" aria-label="Main navigation">{nav.map(([label,href],i)=><a href={href} key={href} onClick={()=>setOpen(false)}><span>0{i+1}</span>{label}<span>&#x2197;</span></a>)}</nav>}
 </header>;
}
const frames=[
 {slug:"visual-design",name:"VISUAL DESIGN",category:"GRAPHIC DESIGN / MOTION MONTAGE",image:"design-farewell.webp",desc:"A kinetic montage of real event campaigns and graphic design work.",w:1054,h:1492},
 {slug:"kodeye",name:"KODEYE",category:"AI-ASSISTED CODE REVIEW",image:"kodeye-dashboard.webp",desc:"Review code. Find issues. Build with confidence.",w:1500,h:717},
 {slug:"lifelink",name:"LIFELINK",category:"PRIVACY-FIRST BROWSER EXTENSION",image:"lifelink-dashboard.webp",desc:"A calmer, more intentional browser experience.",w:418,h:730},
 {slug:"elisaa",name:"ELISAA",category:"HOSPITALITY / WEB DESIGN",image:"elisaa-hero.webp",desc:"A digital dining experience.",w:1400,h:875},
];
export function CinematicShowreel(){
 const ref=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0);
 const [inView,setInView]=useState(false);
 const [paused,setPaused]=useState(false);
 useEffect(()=>{if(!ref.current)return;const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.35});observer.observe(ref.current);return()=>observer.disconnect()},[]);
 useEffect(()=>{if(!inView||paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=setInterval(()=>setActive(i=>(i+1)%frames.length),7000);return()=>clearInterval(timer)},[inView,paused]);
 const current=frames[active], project=projects.find(p=>p.slug===current.slug);
 const change=(i:number)=>{setPaused(true);setActive((i+frames.length)%frames.length)};
 return <section id="projects" className={`cinema-reel ${inView?"reel-in-view":""} ${paused?"reel-is-paused":""}`} ref={ref} aria-label="Selected work showcase">
   <div className="reel-bg" aria-hidden="true">{frames.map((frame,i)=><div key={frame.slug} className={`reel-backdrop ${active===i?"is-active":""}`}><Image src={"/editorial/"+frame.image} alt="" width={frame.w} height={frame.h} sizes="100vw"/></div>)}</div>
   <div className="reel-giant" aria-hidden="true">0{active+1}</div>
   <div className="reel-controls-top"><div><span className="reel-large-number">0{active+1}</span><span className="overline">SELECTED WORK</span><h2>SHOW REEL</h2></div><span className="reel-count">0{active+1} / 0{frames.length}</span></div>
   <div className="reel-visual" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
    {frames.map((frame,i)=><div className={`reel-slide ${frame.slug} ${active===i?"is-active":""}`} key={frame.slug} aria-hidden={active!==i}>
      {frame.slug==="visual-design"?<div className="reel-posters"><Image src="/editorial/design-rath-yatra.webp" alt="Ratha Yatra poster" width={1054} height={1492} sizes="30vw"/><Image src="/editorial/design-farewell.webp" alt="Farewell Party poster" width={1054} height={1492} sizes="35vw"/><Image src="/editorial/design-rakshabandhan.webp" alt="Raksha Bandhan creative" width={1080} height={1350} sizes="30vw"/></div>:frame.slug==="lifelink"?<div className="reel-life"><Image src="/editorial/lifelink-settings.webp" alt="LifeLink settings screenshot" width={394} height={755} sizes="20vw"/><Image src="/editorial/lifelink-dashboard.webp" alt="LifeLink dashboard screenshot" width={418} height={730} sizes="27vw"/><Image src="/editorial/lifelink-popup.webp" alt="LifeLink popup screenshot" width={469} height={644} sizes="20vw"/></div>:<Image src={"/editorial/"+frame.image} alt={frame.name+" actual project screenshot"} width={frame.w} height={frame.h} sizes="82vw"/>}
    </div>)}
   </div>
   <div className="reel-controls-bottom"><div className="reel-description" aria-live="polite" key={current.slug}><span className="overline">{current.category}</span><h3>{current.name}</h3><p>{current.desc}</p><a href={project?(project.demoUrl??project.githubUrl):"#design"} target={project?"_blank":undefined} rel={project?"noreferrer":undefined}>{project?"Explore project":"Explore design work"} &#x2197;</a></div><div className="reel-buttons"><button type="button" aria-label="Previous project" onClick={()=>change(active-1)}>&#8592;</button>{frames.map((f,i)=><button type="button" key={f.slug} className={`reel-dot ${i===active?"is-active":""}`} aria-label={"Show "+f.name} aria-pressed={i===active} onClick={()=>change(i)}><span/></button>)}<button type="button" aria-label="Next project" onClick={()=>change(active+1)}>&#8594;</button><button type="button" className="reel-pause" aria-label={paused?"Play show reel":"Pause show reel"} onClick={()=>setPaused(!paused)}>{paused?"PLAY":"PAUSE"}</button></div></div>
 </section>;
}
