"use client";

import { useCallback, useEffect, useState } from "react";
import { PortfolioChat } from "@/components/editorial/PortfolioChat";

const nav = [["Home","#hero"],["Skills","#skills"],["Projects","#projects"],["About","#about"],["Experience & Education","#experience"],["Gallery","#gallery"],["Contact","#contact"]];
export function CinematicNav() {
 const [open,setOpen]=useState(false);
 const [light,setLight]=useState(false);
 const [profileOpen,setProfileOpen]=useState(false);
 const changeProfile=useCallback((value:boolean)=>{setProfileOpen(value);if(value)setOpen(false)},[]);
 useEffect(()=>{document.documentElement.dataset.palette=light?"light":"dark";return()=>{delete document.documentElement.dataset.palette}},[light]);
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[open]);
 return <header className="floating-nav">
   <button type="button" className="nav-menu-trigger" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="cinematic-menu" onClick={()=>{setOpen(!open);setProfileOpen(false)}}><span/><span/><span/></button>
   <a className="cine-logo" href="#hero" aria-label="Debangan Roy, home" onClick={()=>{setOpen(false);setProfileOpen(false)}}><svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true"><path d="M32 6 59 32 32 58 5 32Z" stroke="currentColor" strokeWidth="5" fill="none"/><path d="M17 23h7c5 0 8 4 8 9s-3 9-8 9h-7zm19 0h7c5 0 7 3 7 6s-2 6-7 6h-7m8 0 6 6" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round"/></svg></a>
   <div className="nav-right-controls"><PortfolioChat open={profileOpen} onOpenChange={changeProfile}/><button className="theme-toggle" type="button" aria-label={light?"Switch to dark theme":"Switch to light theme"} aria-pressed={light} onClick={()=>setLight(!light)}><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.4" stroke="currentColor" strokeWidth="2.5" fill="none"/><path d="M16 2.6a13.4 13.4 0 0 0 0 26.8z" fill="currentColor"/><circle cx="16" cy="16" r="6" fill="var(--bg)"/></svg></button></div>
   {open&&<nav className="floating-menu" id="cinematic-menu" aria-label="Main navigation">{nav.map(([label,href],i)=><a href={href} key={href} onClick={()=>setOpen(false)}><span>0{i+1}</span>{label}<span>&#x2197;</span></a>)}<a href="/Debangan-Roy-Resume.pdf" download onClick={()=>setOpen(false)}><span>08</span>Download résumé<span>&#8595;</span></a></nav>}
 </header>;
}
