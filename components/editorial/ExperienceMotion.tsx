"use client";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function ExperienceMotion({children}:{children:ReactNode}){
 const ref=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  const root=ref.current;if(!root)return;
  const mm=gsap.matchMedia();
  const ctx=gsap.context(()=>{
   mm.add("(prefers-reduced-motion: no-preference)",()=>{
    gsap.timeline({defaults:{ease:"power3.out",duration:1.2}})
      .from(".cinema-wordmark",{opacity:0,scale:1.12,duration:1.55},0)
      .from(".cinema-avatar",{yPercent:22,opacity:0,duration:1.35},.06)
      .from(".hero-foot",{opacity:0,y:18,duration:.6},.75);
    gsap.to(".cinema-wordmark",{yPercent:-14,scale:1.07,opacity:.5,ease:"none",scrollTrigger:{trigger:".cinema-hero",start:"top top",end:"bottom top",scrub:true}});
    gsap.to(".cinema-avatar",{yPercent:18,scale:1.08,opacity:.8,ease:"none",scrollTrigger:{trigger:".cinema-hero",start:"top top",end:"bottom top",scrub:true}});
    gsap.utils.toArray<HTMLElement>("[data-cine-reveal]").forEach(el=>gsap.from(el,{y:42,opacity:0,clipPath:"inset(0 0 100% 0)",duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%",once:true}}));
    gsap.utils.toArray<HTMLElement>("[data-cine-mask]").forEach(el=>gsap.from(el,{clipPath:"inset(10% 10% 10% 10%)",scale:.96,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 85%",once:true}}));
    gsap.utils.toArray<HTMLElement>(".gallery-frame>img:first-of-type").forEach(el=>gsap.fromTo(el,{y:-12},{y:12,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top bottom",end:"bottom top",scrub:true}}));
   });
   mm.add("(min-width: 800px) and (prefers-reduced-motion: no-preference)",()=>{
    const scene=root.querySelector(".scene-sequence");if(!scene)return;
    gsap.timeline({scrollTrigger:{trigger:scene,start:"top top",end:"+=1400",pin:".scene-stage",scrub:.7,anticipatePin:1}})
      .fromTo(".scene-art",{scale:1.32,xPercent:3},{scale:1,xPercent:0,ease:"none",duration:2},0)
      .fromTo(".scene-text-one",{opacity:1,y:0},{opacity:0,y:-70,duration:.55},.4)
      .fromTo(".scene-text-two",{opacity:0,y:55},{opacity:1,y:0,duration:.55},.95)
      .to(".scene-scroll",{opacity:0,duration:.5},1.4);
   });
  },root);
  return()=>{mm.revert();ctx.revert()};
 },[]);
 return <div ref={ref}>{children}</div>
}
