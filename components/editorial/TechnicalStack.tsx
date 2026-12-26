"use client";

import { useState } from "react";

type SkillGroup = {n:string;label:string;code:string;skills:string[];description:string};
const useCases:Record<string,{title:string;copy:string;project:string;href:string}>={
  syntax:{title:"The foundations",copy:"TypeScript and JavaScript for the web. Python for backend logic and automation.",project:"See Kodeye",href:"#kodeye"},
  interface:{title:"The interface",copy:"I turn a design into a responsive, interactive interface with React and Next.js.",project:"See Elisaa",href:"#elisaa"},
  server:{title:"Behind the interface",copy:"API routes, authentication, validation and structured backend logic.",project:"See Kodeye",href:"#kodeye"},
  database:{title:"What the product remembers",copy:"Data models, local storage, relational databases and persistence.",project:"See Kodeye",href:"#kodeye"},
  workflow:{title:"From local to live",copy:"Design, version control, API testing and deployment.",project:"See my projects",href:"#projects"},
  product:{title:"Beyond a regular website",copy:"Browser-native experiences, attention tracking and PDF export.",project:"See LifeLink",href:"#lifelink"},
};

type Specimen = {image:string; alt:string; caption:string; kind:"photo"|"project"; position?:string};
const specimens:Record<string,Specimen>={
  syntax:{image:"stack-cpu.webp",alt:"Macro photograph of the gold pins on a real microprocessor",caption:"Microprocessor — the physical foundation of computing",kind:"photo",position:"center 66%"},
  interface:{image:"elisaa-hero.webp",alt:"Actual Elisaa restaurant website interface",caption:"Elisaa — responsive website interface",kind:"project"},
  server:{image:"stack-board.webp",alt:"Close-up photograph of a motherboard and interconnected components",caption:"Circuit board — a visual metaphor for interconnected services",kind:"photo",position:"center"},
  database:{image:"stack-storage.webp",alt:"Photograph of a solid-state drive circuit board and flash memory chips",caption:"SSD — the physical counterpart of persistent storage",kind:"photo"},
  workflow:{image:"kodeye-review.webp",alt:"Actual Kodeye code-review interface",caption:"Kodeye — code review and development workflow",kind:"project"},
  product:{image:"lifelink-dashboard.webp",alt:"Actual LifeLink browser extension dashboard",caption:"LifeLink — browser-native product",kind:"project"},
};

function StackSpecimens({active,groups,onSelect}:{active:string;groups:SkillGroup[];onSelect:(code:string)=>void}){
  const selected=specimens[active];
  const index=groups.findIndex(group=>group.code===active);
  const step=(direction:number)=>onSelect(groups[(index+direction+groups.length)%groups.length].code);
  return <div className="stack-art-stage">
    <div className="stack-art-caption"><span>Inside the build</span><span className="stack-photo-index">{String(index+1).padStart(2,"0")} <span>of</span> {String(groups.length).padStart(2,"0")}</span></div>
    <figure className="stack-photo-figure">
      <div className="stack-photo-viewport">
        {groups.map(group=>{
          const specimen=specimens[group.code];
          return <div key={group.code} aria-hidden={active!==group.code} className={`stack-specimen stack-layer ${active===group.code?"stack-layer-active":""} stack-specimen-${specimen.kind}`}>
            {/* Local licensed reference photography and real screenshots; no generated hardware. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/editorial/${specimen.image}`} alt={specimen.alt} loading="lazy" decoding="async" style={{objectPosition:specimen.position??"center"}}/>
          </div>;
        })}
        <div className="stack-photo-controls"><button type="button" onClick={()=>step(-1)} aria-label="Previous skill visual">←</button><button type="button" onClick={()=>step(1)} aria-label="Next skill visual">→</button></div>
      </div>
      <figcaption><span>{selected.caption}</span><span>{selected.kind==="photo"?"Reference photo":"Project image"}</span></figcaption>
    </figure>
    <div className="stack-filmstrip" aria-label="Select a technical stack visual">
      {groups.map((group,i)=><button type="button" key={group.code} aria-pressed={active===group.code} aria-label={`View ${group.label}`} onClick={()=>onSelect(group.code)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/editorial/${specimens[group.code].image}`} alt="" loading="lazy" decoding="async"/>
        <span>{String(i+1).padStart(2,"0")}</span>
      </button>)}
    </div>
  </div>
}

export function TechnicalStack({groups}:{groups:SkillGroup[]}){
  const [selected,setSelected]=useState("syntax");
  const active=groups.find(group=>group.code===selected)??groups[0];
  const useCase=useCases[active.code];
  return <div className="stack-board">
    <div className="stack-art">
      <StackSpecimens active={active.code} groups={groups} onSelect={setSelected}/>
      <div className="stack-art-detail" aria-live="polite">
        <div><p className="stack-art-category">{active.label}</p><h3>{useCase.title}<span>.</span></h3><p>{useCase.copy}</p></div>
        <a href={useCase.href} className="stack-art-link">{useCase.project} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div className="stack-families" aria-label="Explore my skill groups">
      {groups.map(group=><button type="button" className={`stack-family ${group.code===active.code?"stack-family-active":""}`} aria-pressed={group.code===active.code} key={group.code} onClick={()=>setSelected(group.code)}>
        <div className="stack-family-head"><h3>{group.label}</h3><span className="stack-family-arrow" aria-hidden="true">↖</span></div>
        <div className="stack-family-skills">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
        {group.code===active.code&&<span className="stack-family-note">{useCases[group.code].copy}</span>}
      </button>)}
    </div>
  </div>;
}
