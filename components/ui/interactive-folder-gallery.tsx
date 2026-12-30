"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
import {AnimatePresence,motion,useReducedMotion} from "framer-motion";
import type {Project} from "@/config/projects";

// Folder interaction inspired by the supplied Interactive Folder Gallery reference.
export function InteractiveFolderGallery({projects}: {projects: Project[]}) {
 const [open,setOpen]=useState(false);
 const [hover,setHover]=useState(false);
 const [selected,setSelected]=useState(0);
 const progressBar=useRef<HTMLElement>(null);
 const track=useRef<HTMLDivElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const frame=useRef(0);
 const zone=useRef<"closed"|"open">("closed");
 const reduced=useReducedMotion();
 useEffect(()=>{
   const update=()=>{
     frame.current=0;
     if(!track.current||!stage.current)return;
     const bounds=track.current.getBoundingClientRect();
     const stageStyle=getComputedStyle(stage.current);
     const stickyTop=Number.parseFloat(stageStyle.top)||0;
     const travel=Math.max(1,track.current.offsetHeight-stage.current.offsetHeight);
     const isSticky=stageStyle.position==="sticky";
     const fraction=isSticky?Math.max(0,Math.min(1,(stickyTop-bounds.top)/travel)):Math.max(0,Math.min(1,(window.innerHeight*.82-bounds.top)/Math.max(220,stage.current.offsetHeight*.6)));
     if(progressBar.current)progressBar.current.style.transform="scaleX("+fraction+")";
     const next=fraction>=.30?"open":fraction<.08?"closed":zone.current;
     if(next!==zone.current){zone.current=next;setOpen(next==="open");setHover(false);}
     if(reduced){setOpen(true);if(progressBar.current)progressBar.current.style.transform="scaleX(1)";}
   };
   const queue=()=>{if(!frame.current)frame.current=requestAnimationFrame(update);};
   queue();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);
   const observer=new ResizeObserver(queue);if(track.current)observer.observe(track.current);
   return()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);observer.disconnect();if(frame.current)cancelAnimationFrame(frame.current);};
 },[reduced]);
 const visibleOpen=reduced===true||open;
 const spring=reduced?{duration:0}:{type:"spring" as const,stiffness:185,damping:26,mass:.85};
 const close=()=>{setOpen(false);setHover(false);};
 const choose=(i:number)=>{
   setSelected(i);
   setOpen(true);
   const detail=document.getElementById(projects[i].slug);
   detail?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
 };
 return <div className="project-folder-gallery" id="digital" onKeyDown={e=>{if(e.key==="Escape")close();}}>
  <div className="project-reveal-track" ref={track} data-open={visibleOpen}>
   <div className="folder-stage project-reveal-stage" ref={stage}>
    <div className="folder-scene-header"><span>THE PROJECT FILES / 2026</span><span>0{visibleOpen?2:1} / 02 &nbsp; {visibleOpen?"EXHIBITION":"ARCHIVE"}</span></div>
    <AnimatePresence initial={false} mode="wait">
    {!visibleOpen?<motion.div key="folder" className="folder-stack" initial={reduced?false:{opacity:0,y:12,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={reduced?{opacity:0}:{opacity:0,y:12,scale:.96}} transition={{duration:reduced?0:.22,ease:"easeInOut"}}>
     <motion.div className="folder-back" animate={{scale:hover?1.025:1}} transition={spring}/>
     {projects.map((project,i)=><motion.div key={project.slug} className="folder-preview-card" animate={{x:(i-2)*(hover?42:10),y:hover?-48-Math.abs(i-2)*8:-12-Math.abs(i-2)*5,rotate:(i-2)*(hover?8:4),scale:1-Math.abs(i-2)*.035}} transition={spring}>
       <Image src={project.image} alt="" width={850} height={500} unoptimized/>
     </motion.div>)}
     <motion.button type="button" className="folder-front" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={()=>setHover(true)} onBlur={()=>setHover(false)} onClick={()=>{setOpen(true);setHover(false)}} aria-expanded={false} aria-controls="folder-projects" animate={{rotateX:hover?-15:0,y:hover?9:0}} transition={spring}>
       <span className="folder-tab-label">DEBANGAN / 2026</span><strong>Projects.gallery</strong><span className="folder-open-hint">Scroll to open · or click ↗</span>
     </motion.button>
    </motion.div>:<motion.div key="cards" id="folder-projects" className="folder-open-area" initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.28,ease:"easeOut"}}>
     <div className="folder-toolbar"><span>PROJECTS.GALLERY / 05 BUILDS</span>{!reduced&&<button type="button" onClick={close}>Close folder ×</button>}</div>
     <div className="folder-cards">{projects.map((project,i)=><motion.button type="button" key={project.slug} className={"folder-project-card"+(i===selected?" folder-card-selected":"")} aria-pressed={selected===i} onClick={()=>choose(i)} initial={reduced?false:{opacity:0,y:34,scale:.91,rotate:(i-2)*3}} animate={{opacity:1,y:0,scale:1,rotate:0}} transition={{...spring,delay:reduced?0:i*.09}} whileHover={reduced?{}:{y:-8,scale:1.03}}>
      <div className="folder-card-image"><Image src={project.image} alt={project.imageAlt} width={850} height={500} unoptimized draggable={false}/></div>
      <div className="folder-card-meta"><span>0{i+1} / {project.category}</span><strong>{project.name}</strong><small>{project.tech.slice(0,3).join(" · ")}</small>{project.milestone&&<b className="folder-mini-milestone">{project.milestone.value}</b>}</div>
     </motion.button>)}</div>
     <p className="folder-drag-hint">Select a project to jump to its technical case study, or keep scrolling ↓</p>
    </motion.div>}
    </AnimatePresence>
    <div className="folder-scroll-guide"><span>{visibleOpen?"SCROLL TO EXPLORE THE BUILDS":"KEEP SCROLLING TO OPEN THE FILES"}</span><div className="folder-scroll-line"><i ref={progressBar}/></div><span>↓</span></div>
   </div>
  </div>
  <div className="technical-case-studies" aria-label="Technical case studies">
   <div className="case-study-heading"><div><span>05 / ENGINEERING CASE STUDIES</span><h3>What&apos;s under<br/><em>the hood.</em></h3></div><p>How each project handles real data, architecture, security, interaction and deployment. Scroll through the builds or jump directly from the folder.</p></div>
   {projects.map((p,i)=><article className="folder-project-detail" key={p.slug} id={p.slug}>
    <figure className="folder-detail-image"><Image src={p.image} alt={p.imageAlt} width={1300} height={770} unoptimized/><figcaption>{p.sourceLabel}</figcaption>
     <div className="case-architecture"><span>ARCHITECTURE / 0{i+1}</span><p>{p.architecture}</p></div>
    </figure>
    <div className="folder-detail-copy"><span className="folder-project-kicker">0{i+1} / {p.category}</span><h3>{p.name}</h3>{p.milestone&&<div className="case-milestone"><strong>{p.milestone.value}</strong><span>{p.milestone.label}</span></div>}<p className="folder-summary">{p.description}</p><p>{p.longDescription}</p>
    <div className="case-stack"><h4>TECH STACK</h4><div className="project-tech-chips" aria-label="Technologies used">{p.tech.map(t=><span key={t}>{t}</span>)}</div></div>
    <div className="case-technical-notes"><h4>TECHNICAL IMPLEMENTATION</h4>{p.technicalNotes.map(n=><div className="case-note" key={n.title}><h5>{n.title}</h5><p>{n.text}</p></div>)}</div>
    <div className="folder-detail-links">{p.demoUrl&&<a className="cine-link" href={p.demoUrl} target="_blank" rel="noreferrer">Live demo <span>↗</span></a>}{p.downloadUrl&&<a className="cine-link" href={p.downloadUrl} target="_blank" rel="noreferrer">Download APK <span>↗</span></a>}<a className="cine-link" href={p.githubUrl} target="_blank" rel="noreferrer">Source code <span>↗</span></a></div>
    </div>
   </article>)}
  </div>
 </div>;
}
