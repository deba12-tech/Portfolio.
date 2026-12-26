"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { profileAnswer, defaultTopics, type ProfileAnswer } from "@/config/portfolio-knowledge";

type Entry = { key:number; role:"query"|"answer"; text:string; answer?:ProfileAnswer };

/** A local professional index. All matching is deterministic and entirely in
 * the browser; there are no models, API keys, downloads, or network lookups. */
export function PortfolioChat({open,onOpenChange}:{open:boolean;onOpenChange:(value:boolean)=>void}){
  const setOpen=onOpenChange;
  const [input,setInput]=useState("");
  const [entries,setEntries]=useState<Entry[]>([]);
  const sequence=useRef(1),lastTopic=useRef<string|undefined>(undefined);
  const panel=useRef<HTMLDivElement>(null),launcher=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    if(open && panel.current)panel.current.scrollTop=panel.current.scrollHeight;
  },[entries,open]);
  useEffect(()=>{
    if(!open)return;
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);launcher.current?.focus()}};
    window.addEventListener("keydown",key);
    return()=>window.removeEventListener("keydown",key);
  },[open,setOpen]);

  function ask(q:string){
    const query=q.trim().slice(0,280);if(!query)return;
    const answer=profileAnswer(query,lastTopic.current);
    if(answer.id!=="unknown"&&answer.id!=="private")lastTopic.current=answer.id;
    const queryEntry:Entry={key:sequence.current++,role:"query",text:query};
    const responseEntry:Entry={key:sequence.current++,role:"answer",text:answer.text,answer};
    setEntries(prev=>[...prev.slice(-16),queryEntry,responseEntry]);
    setInput("");
  }
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();ask(input)}
  function clear(){setEntries([]);lastTopic.current=undefined;setInput("")}

  return <aside className="profile-index-widget" aria-label="Debangan Roy's interactive portfolio index">
    {open&&<section className="profile-index-window" role="dialog" aria-modal="false" aria-label="Debangan Roy profile index">
      <header className="profile-index-header">
        <div className="profile-index-kicker"><span>DR / IN CONVERSATION</span><span>01 — 07</span></div>
        <div className="profile-index-header-body">
          <div className="profile-index-photo" aria-hidden="true"><Image unoptimized src="/editorial/animated-portrait.webp" alt="" width={1145} height={1374}/></div>
          <div className="profile-index-title"><span>INTERACTIVE PROFILE</span><strong>Inside <em>Debangan.</em></strong><small>Developer · AI builder · Designer</small></div>
          <button className="profile-index-close" type="button" aria-label="Close portfolio index" onClick={()=>{setOpen(false);launcher.current?.focus()}}>×</button>
        </div>
      </header>
      <div className="profile-index-status"><span><i/> PORTFOLIO KNOWLEDGE</span><button type="button" onClick={clear} aria-label="Reset conversation">RESET ↺</button></div>
      <div className="profile-index-scroll" ref={panel} role="log" aria-live="polite" aria-relevant="additions">
        {entries.length===0&&<div className="profile-index-start">
          <p className="profile-index-eyebrow">START HERE / SELECT A CHAPTER</p>
          <h3>Let&apos;s get <em>acquainted.</em></h3>
          <p>Ask about my work, skills, education or creative journey.</p>
          <div className="profile-index-chapters">{defaultTopics.map((topic,i)=><button type="button" key={topic.label} onClick={()=>ask(topic.query)}><span className="chapter-number">0{i+1}</span><span>{topic.label}</span><span aria-hidden="true">↗</span></button>)}</div>
        </div>}
        {entries.map(entry=>entry.role==="query"?<div className="profile-query" key={entry.key}><span>YOU / QUERY</span><p>{entry.text}</p></div>:<article className="profile-response" key={entry.key}><div className="profile-response-label"><span>✦ DR / RESPONSE</span><span>{entry.answer?.title}</span></div><p>{entry.text}</p>{Boolean(entry.answer?.links?.length)&&<div className="profile-response-links">{entry.answer?.links?.map(item=><a key={item.href} href={item.href} onClick={()=>{if(item.href.startsWith("#"))setOpen(false)}} target={item.href.startsWith("#")?undefined:"_blank"} rel="noreferrer">{item.label} <span aria-hidden="true">↗</span></a>)}</div>}</article>)}
      </div>
      {entries.length>0&&<div className="profile-index-shortcuts" aria-label="Related portfolio chapters">{defaultTopics.slice(0,4).map((topic,i)=><button key={topic.label} type="button" onClick={()=>ask(topic.query)}><span>0{i+1}</span> {topic.label}</button>)}</div>}
      <form className="profile-index-input" onSubmit={submit}><span aria-hidden="true">DR&gt;</span><input value={input} onChange={e=>setInput(e.target.value)} aria-label="Ask about Debangan" placeholder="Ask about my work…" maxLength={280}/><button type="submit" aria-label="Send question" disabled={!input.trim()}>↗</button></form>
      <p className="profile-index-footer"><span>LOCAL / PORTFOLIO INDEX</span><span>Automated guide, not live chat.</span></p>
    </section>}
    <button ref={launcher} type="button" className="profile-index-launcher" aria-label={open?"Close portfolio index":"Open portfolio index"} aria-expanded={open} title="Explore my profile" onClick={()=>setOpen(!open)}>
      {open?<span className="profile-index-x" aria-hidden="true">×</span>:<span className="profile-launcher-avatar" aria-hidden="true"><Image unoptimized src="/editorial/animated-portrait.webp" alt="" width={1145} height={1374}/></span>}
      {!open&&<span className="profile-launcher-tip">PROFILE / INDEX</span>}
    </button>
  </aside>;
}
