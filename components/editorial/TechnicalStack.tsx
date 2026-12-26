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

type Part = {image:string;label:string;object:string;position:string;credit:string;source:string;license:string;licenseUrl:string};
const parts:Record<string,Part>={
  syntax:{image:"part-cpu.webp",label:"Languages",object:"Processor",position:"chip",credit:"Fritzchens Fritz / AGreuet",source:"https://commons.wikimedia.org/wiki/File:AMD_Ryzen_5_2600_(39851733273)_remix_transparent.png",license:"CC0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"},
  interface:{image:"part-display.webp",label:"Frontend",object:"Display",position:"display",credit:"Zzubnik / AGreuet",source:"https://commons.wikimedia.org/wiki/File:Computer_monitor_remix_transparent.png",license:"Public domain",licenseUrl:"https://commons.wikimedia.org/wiki/File:Computer_monitor_remix_transparent.png"},
  server:{image:"part-board.webp",label:"Backend & APIs",object:"Circuit board",position:"board",credit:"Creative Tools / JotaCartas",source:"https://commons.wikimedia.org/wiki/File:Arduino-uno-perspective-transparent.png",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"},
  database:{image:"part-disk.webp",label:"Data & storage",object:"Storage drive",position:"disk",credit:"Evan-Amos / AGreuet",source:"https://commons.wikimedia.org/wiki/File:Laptop-hard-drive-exposed_remix_transparent.png",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"},
  workflow:{image:"part-keyboard.webp",label:"Tools & deployment",object:"Keyboard",position:"keyboard",credit:"Fletcher / AGreuet",source:"https://commons.wikimedia.org/wiki/File:Apple_Magic_Keyboard_-_US_remix_transparent.png",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"},
  product:{image:"part-plugin.webp",label:"Browser & product",object:"Mouse",position:"mouse",credit:"Tiia Monto",source:"https://commons.wikimedia.org/wiki/File:Roccat_Kova.png",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"},
};

function StackAssembly({active,groups,onSelect}:{active:string;groups:SkillGroup[];onSelect:(code:string)=>void}){
  const activePart=parts[active];
  const index=groups.findIndex(group=>group.code===active);
  return <div className="stack-assembly-wrap">
    <div className="stack-assembly-caption"><span>Inside the build.</span><span>{String(index+1).padStart(2,"0")} <small>of</small> {String(groups.length).padStart(2,"0")}</span></div>
    <div className="stack-assembly" aria-label="Exploded visual metaphor for my software stack" data-active={activePart.position}>
      <div className="assembly-light" aria-hidden="true"/>
      <div className="assembly-axis" aria-hidden="true"/>
      {groups.map(group=>{
        const part=parts[group.code];
        return <button type="button" className={`assembly-part assembly-${part.position} ${group.code===active?"assembly-part-active":""}`} key={group.code} aria-label={`Explore ${part.label}: ${part.object}`} aria-pressed={group.code===active} onClick={()=>onSelect(group.code)}>
          <span className="assembly-image">
            {/* Real product photographs, isolated by source photographers. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/editorial/${part.image}`} alt="" loading="lazy" decoding="async"/>
            {part.position==="display"&&<span className="assembly-screen" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/editorial/elisaa-hero.webp" alt="" loading="lazy" decoding="async"/>
            </span>}
          </span>
          <span className="assembly-label"><span>{part.label}</span><small>{part.object}</small></span>
        </button>;
      })}
    </div>
    <div className="assembly-foot">
      <span>Six components. One complete build.</span>
      <details className="assembly-credits"><summary>Image credits</summary><div>{Object.values(parts).map(part=><p key={part.image}><a href={part.source} target="_blank" rel="noreferrer">{part.object}: {part.credit}</a> · <a href={part.licenseUrl} target="_blank" rel="noreferrer">{part.license}</a> · resized for web</p>)}</div></details>
    </div>
  </div>;
}

export function TechnicalStack({groups}:{groups:SkillGroup[]}){
  const [selected,setSelected]=useState("interface");
  const active=groups.find(group=>group.code===selected)??groups[0];
  const useCase=useCases[active.code];
  return <div className="stack-board">
    <div className="stack-art">
      <StackAssembly active={active.code} groups={groups} onSelect={setSelected}/>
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
