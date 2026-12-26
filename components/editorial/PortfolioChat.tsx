"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { profileAnswer, defaultTopics, type ProfileAnswer } from "@/config/portfolio-knowledge";

type Entry = { key:number; role:"query"|"answer"; text:string; answer?:ProfileAnswer };
type Position = { x:number; y:number };
const storageKey="debangan-profile-pet-position";
const size=58;
const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n));
function bounded(x:number,y:number):Position{
  return{x:clamp(x,8,Math.max(8,window.innerWidth-size-8)),y:clamp(y,76,Math.max(76,window.innerHeight-size-12))};
}
function friendlyTitle(title:string){
  const t=title.replace(/\b\d+\s*\/\s*/g,"").toLowerCase();
  return t.charAt(0).toUpperCase()+t.slice(1);
}

/** Original drawn site mascot. It uses only tiny inline vector geometry and
 * stays within the site's crimson, ink and cream palette. */
function ProfilePet(){
  return <svg className="profile-pet-art" viewBox="0 0 76 80" width="55" height="58" fill="none" aria-hidden="true">
    <path d="M48 64c13 9 24 1 18-9-2-3-5-4-8-4 5 4 3 8-2 8-4 0-6-2-8-3" fill="#e8294f" stroke="#181116" strokeWidth="2.8" strokeLinejoin="round"/>
    <path d="M17 48c-7 6-9 15-6 20 6 9 43 9 50-1 3-5 0-14-6-19" fill="#c92245" stroke="#181116" strokeWidth="2.8"/>
    <path d="M12 29 8 7c-.3-2 2-3 4-2l20 11c6-2 12-2 17 0L67 5c2-1 4 0 4 2l-4 22c4 6 5 13 2 19-4 10-16 16-31 16S11 58 7 48c-3-7-1-13 5-19Z" fill="#e92d52" stroke="#181116" strokeWidth="3" strokeLinejoin="round"/>
    <path d="m13 12 15 9-12 5-3-14Zm52 0-14 9 11 5 3-14Z" fill="#f9ad9f" stroke="#181116" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M9 45c3-4 7-5 12-3 8 3 10 6 17 6s12-4 17-6c5-2 10-1 13 3-3 12-16 19-30 19S12 57 9 45Z" fill="#ffe6c5"/>
    <ellipse cx="23" cy="37" rx="5.2" ry="7" fill="#1a1219"/><ellipse cx="53" cy="37" rx="5.2" ry="7" fill="#1a1219"/>
    <circle cx="21.5" cy="34.4" r="1.8" fill="#fff6df"/><circle cx="51.5" cy="34.4" r="1.8" fill="#fff6df"/>
    <path d="M35 45q3-2 6 0l-3 4-3-4Z" fill="#201219"/><path d="M38 49v2m-5 0q2 3 5 0 3 3 5 0" stroke="#201219" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M14 45l5 2M62 45l-5 2" stroke="#e76a7b" strokeWidth="2" strokeLinecap="round"/>
    <path d="M20 60q18 6 37 0l-4 8q-16 4-30-1Z" fill="#21141b" stroke="#181116" strokeWidth="1.8"/>
    <path d="m38 66 6 4-6 7-5-7Z" fill="#ffcb90" stroke="#1b1218" strokeWidth="1.5"/>
    <path d="M13 70c0-4 4-6 8-3 3 2 3 5 2 7M53 74c-1-3 0-6 3-7 4-2 8 0 8 4" fill="#ffe6c5" stroke="#181116" strokeWidth="2.2" strokeLinecap="round"/>
    <path d="M66 15v-7m-3 3h7M5 56l-3 4m1-7 4 2" stroke="#fff1d8" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}

export function PortfolioChat(){
  const [open,setOpen]=useState(false);
  const [input,setInput]=useState("");
  const [entries,setEntries]=useState<Entry[]>([]);
  const [position,setPosition]=useState<Position|null>(null);
  const [dragging,setDragging]=useState(false);
  const sequence=useRef(1),lastTopic=useRef<string|undefined>(undefined);
  const panel=useRef<HTMLDivElement>(null),launcher=useRef<HTMLButtonElement>(null),widget=useRef<HTMLElement>(null);
  const drag=useRef<{id:number;startX:number;startY:number;left:number;top:number;moved:boolean}|null>(null);
  const suppressClick=useRef(false);

  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      try{
        const raw=localStorage.getItem(storageKey);
        if(raw){const p=JSON.parse(raw) as Position;if(Number.isFinite(p.x)&&Number.isFinite(p.y)){setPosition(bounded(p.x*window.innerWidth,p.y*window.innerHeight));return}}
      }catch{/* storage unavailable */}
      setPosition(bounded(window.innerWidth-size-14,window.innerHeight*.60-size/2));
    });
    const resize=()=>setPosition(current=>current?bounded(current.x,current.y):null);
    window.addEventListener("resize",resize);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize)};
  },[]);
  useEffect(()=>{if(open && panel.current)panel.current.scrollTop=panel.current.scrollHeight},[entries,open]);
  useEffect(()=>{
    let timeout=0;
    const scroll=()=>{
      if(widget.current)widget.current.dataset.scrolling="true";
      window.clearTimeout(timeout);
      timeout=window.setTimeout(()=>{if(widget.current)widget.current.dataset.scrolling="false"},1000);
    };
    window.addEventListener("scroll",scroll,{passive:true});
    return()=>{window.removeEventListener("scroll",scroll);window.clearTimeout(timeout)};
  },[]);
  useEffect(()=>{
    if(!open)return;
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);launcher.current?.focus()}};
    window.addEventListener("keydown",key);
    return()=>window.removeEventListener("keydown",key);
  },[open]);

  function ask(q:string){
    const query=q.trim().slice(0,280);if(!query)return;
    const answer=profileAnswer(query,lastTopic.current);
    if(answer.id!=="unknown"&&answer.id!=="private")lastTopic.current=answer.id;
    const queryEntry:Entry={key:sequence.current++,role:"query",text:query};
    const responseEntry:Entry={key:sequence.current++,role:"answer",text:answer.text,answer};
    setEntries(prev=>[...prev.slice(-16),queryEntry,responseEntry]);setInput("");
  }
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();ask(input)}
  function clear(){setEntries([]);lastTopic.current=undefined;setInput("")}
  function persist(p:Position){
    try{localStorage.setItem(storageKey,JSON.stringify({x:p.x/window.innerWidth,y:p.y/window.innerHeight}))}catch{/* optional */}
  }
  function down(e:ReactPointerEvent<HTMLButtonElement>){
    if(e.pointerType==="mouse"&&e.button!==0)return;
    const rect=e.currentTarget.getBoundingClientRect();
    drag.current={id:e.pointerId,startX:e.clientX,startY:e.clientY,left:rect.left,top:rect.top,moved:false};
    suppressClick.current=false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e:ReactPointerEvent<HTMLButtonElement>){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    const dx=e.clientX-d.startX,dy=e.clientY-d.startY;
    if(!d.moved&&Math.hypot(dx,dy)<7)return;
    if(!d.moved){d.moved=true;setDragging(true)}
    setPosition(bounded(d.left+dx,d.top+dy));
  }
  function up(e:ReactPointerEvent<HTMLButtonElement>){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    if(d.moved){const p=bounded(d.left+e.clientX-d.startX,d.top+e.clientY-d.startY);setPosition(p);persist(p);suppressClick.current=true}
    drag.current=null;setDragging(false);
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  }
  function cancel(){drag.current=null;setDragging(false);suppressClick.current=true}
  const side=position&&typeof window!=="undefined"&&position.x+size/2<window.innerWidth/2?"left":"right";

  return <aside ref={widget} className="profile-index-widget profile-pet-widget" data-side={side} data-positioned={Boolean(position)} data-dragging={dragging} style={position?{left:position.x,top:position.y}:undefined} aria-label="Debangan Roy's interactive portfolio guide">
    {open&&<section className="profile-index-window" role="dialog" aria-modal="false" aria-label="Debangan Roy profile index">
      <header className="profile-index-header">
        <div className="profile-index-header-body">
          <div className="profile-index-photo" aria-hidden="true"><Image unoptimized src="/editorial/animated-portrait.webp" alt="" width={1145} height={1374}/></div>
          <div className="profile-index-title"><strong>Debangan <em>Roy.</em></strong><small>Developer, AI builder &amp; designer</small></div>
          <button className="profile-index-close" type="button" aria-label="Close portfolio index" onClick={()=>{setOpen(false);launcher.current?.focus()}}>×</button>
        </div>
      </header>
      <div className="profile-index-status"><span><i/> Portfolio guide</span><button type="button" onClick={clear} aria-label="Reset conversation">Reset ↺</button></div>
      <div className="profile-index-scroll" data-lenis-prevent ref={panel} role="log" aria-live="polite" aria-relevant="additions">
        {entries.length===0&&<div className="profile-index-start">
          <h3>What would you like to <em>know?</em></h3>
          <p>Ask about my work, skills, education or creative journey.</p>
          <div className="profile-index-chapters">{defaultTopics.map(topic=><button type="button" key={topic.label} onClick={()=>ask(topic.query)}><span>{topic.label}</span><span aria-hidden="true">↗</span></button>)}</div>
        </div>}
        {entries.map(entry=>entry.role==="query"?<div className="profile-query" key={entry.key}><span>You</span><p>{entry.text}</p></div>:<article className="profile-response" key={entry.key}><div className="profile-response-label"><strong>{friendlyTitle(entry.answer?.title||"Portfolio")}</strong></div><p>{entry.text}</p>{Boolean(entry.answer?.links?.length)&&<div className="profile-response-links">{entry.answer?.links?.map(item=><a key={item.href} href={item.href} onClick={()=>{if(item.href.startsWith("#"))setOpen(false)}} target={item.href.startsWith("#")?undefined:"_blank"} rel="noreferrer">{item.label} <span aria-hidden="true">↗</span></a>)}</div>}</article>)}
      </div>
      {entries.length>0&&<div className="profile-index-shortcuts" aria-label="Related portfolio chapters">{defaultTopics.slice(0,4).map(topic=><button key={topic.label} type="button" onClick={()=>ask(topic.query)}>{topic.label}</button>)}</div>}
      <form className="profile-index-input" onSubmit={submit}><input value={input} onChange={e=>setInput(e.target.value)} aria-label="Ask about Debangan" placeholder="Ask about my work…" maxLength={280}/><button type="submit" aria-label="Send question" disabled={!input.trim()}>↗</button></form>
      <p className="profile-index-footer">Automated answers from my portfolio, not live chat.</p>
    </section>}
    <button ref={launcher} type="button" className="profile-pet-launcher" aria-label={open?"Close portfolio index":"Open portfolio index"} aria-expanded={open} title="Ask me! Drag to move" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onClick={()=>{if(suppressClick.current){suppressClick.current=false;return}setOpen(!open)}} onKeyDown={e=>{
      const vectors:Record<string,[number,number]>={ArrowLeft:[-25,0],ArrowRight:[25,0],ArrowUp:[0,-25],ArrowDown:[0,25]};
      const vector=vectors[e.key];if(!vector)return;e.preventDefault();const rect=e.currentTarget.getBoundingClientRect();const p=bounded(rect.left+vector[0],rect.top+vector[1]);setPosition(p);persist(p);
    }}>
      <ProfilePet/>
      <span className="profile-pet-bubble">{open?"Close":"Ask me!"}</span>
    </button>
  </aside>;
}
