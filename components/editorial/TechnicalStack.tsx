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

type Part = {label:string;object:string;box:[number,number,number,number];outline:string;center:[number,number];scale:number;labelX:number;labelY:number;side:"left"|"right";target:[number,number]};
const parts:Record<string,Part>={
  interface:{label:"Frontend",object:"LCD panel",box:[1269,77,601,376],outline:"1290,79 1857,94 1857,113 1867,116 1867,139 1858,141 1855,418 1847,435 1761,433 1760,452 1363,441 1364,422 1272,416 1270,397 1278,396 1277,112 1286,111",center:[320,91],scale:.43,labelX:622,labelY:66,side:"right",target:[472,91]},
  product:{label:"Browser & product",object:"Keyboard",box:[1292,772,578,301],outline:"1297,772 1857,779 1863,1045 1631,1048 1630,1068 1479,1071 1478,1027 1294,1023",center:[320,194],scale:.47,labelX:18,labelY:185,side:"left",target:[179,165]},
  server:{label:"Backend & APIs",object:"System board",box:[41,65,601,403],outline:"73,67 151,67 154,85 173,105 186,154 365,153 369,150 428,151 433,196 449,203 449,278 431,280 433,318 563,321 563,324 637,322 640,455 524,459 525,449 421,435 198,437 198,461 45,464 42,352 47,349 47,220 44,201 46,95 72,92",center:[320,297],scale:.44,labelX:622,labelY:270,side:"right",target:[399,294]},
  syntax:{label:"Languages",object:"Memory modules",box:[195,62,276,65],outline:"198,64 326,64 327,121 199,124 198,64 337,63 468,64 468,124 337,124 337,63",center:[239,391],scale:.47,labelX:18,labelY:371,side:"left",target:[197,384]},
  database:{label:"Data & storage",object:"Drive caddy",box:[485,76,149,210],outline:"489,78 632,79 631,282 488,282",center:[383,396],scale:.43,labelX:622,labelY:390,side:"right",target:[436,398]},
  workflow:{label:"Tools & deployment",object:"Bottom chassis",box:[27,485,616,419],outline:"32,488 634,488 641,503 639,893 634,902 40,903 30,856",center:[320,505],scale:.44,labelX:18,labelY:496,side:"left",target:[149,506]},
};
const source="https://commons.wikimedia.org/wiki/File:Disassembled_Lenovo_ThinkPad_X220_with_components_laid_out.jpg";
const order=["interface","product","server","syntax","database","workflow"];

function StackAssembly({active,groups,onSelect}:{active:string;groups:SkillGroup[];onSelect:(code:string)=>void}){
  const [assembled,setAssembled]=useState(false);
  const index=groups.findIndex(group=>group.code===active);
  return <div className="stack-assembly-wrap x220-wrap">
    <div className="stack-assembly-caption"><span>One machine. Six disciplines.</span><button className="x220-toggle" type="button" aria-pressed={assembled} onClick={()=>setAssembled(v=>!v)}>{assembled?"Explode view":"Assemble"} <span aria-hidden="true">{assembled?"↗":"↘"}</span></button></div>
    <div className="x220-stage" data-assembled={assembled} aria-label="A real ThinkPad X220 shown in an interactive exploded perspective">
      <svg viewBox="0 0 640 590" className="x220-diagram" aria-label="Interactive exploded laptop skill diagram">
        <defs>
          <image id="x220-photo" href="/editorial/laptop-teardown.webp" width="1920" height="1134" />
          <clipPath id="x220-screen"><polygon points="1300,94 1845,107 1840,408 1289,397"/></clipPath>
          {order.map(code=><clipPath key={code} id={"x220-clip-"+code}><polygon points={parts[code].outline}/></clipPath>)}
          <pattern id="x220-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#f5b9c5" strokeOpacity=".07"/></pattern>
          <radialGradient id="x220-glow"><stop offset="0" stopColor="#9e243f" stopOpacity=".32"/><stop offset="1" stopColor="#151517" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="640" height="590" fill="url(#x220-grid)"/>
        <ellipse cx="320" cy="290" rx="300" ry="290" fill="url(#x220-glow)"/>
        <g className="x220-axis" fill="none" stroke="#cd6276" strokeDasharray="3 8" strokeWidth="1" opacity=".4">
          <path d="M320 28V558M161 89V514M479 89V514M161 514l159 66 159-66"/>
        </g>
        {[...order].reverse().map(code=>{
          const p=parts[code], [x,y,w,h]=p.box, [cx,cy]=p.center, k=p.scale;
          const factor=k*.44;
          const translateX=cx-(k*(x+w/2)-k*(y+h/2));
          const translateY=cy-factor*(x+w/2+y+h/2);
          return <g key={code} className={"x220-layer"+(active===code?" x220-active":"")} style={{"--assemble-x":(320-cx)+"px","--assemble-y":(310-cy)+"px"} as React.CSSProperties} role="button" tabIndex={0} aria-pressed={active===code} aria-label={"Explore "+p.label+": "+p.object} onClick={()=>onSelect(code)} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();onSelect(code)}}}>
            <g className="x220-hardware">
              <g transform={`matrix(${k} ${factor} ${-k} ${factor} ${translateX} ${translateY})`} clipPath={"url(#x220-clip-"+code+")"}>
                <use href="#x220-photo"/>
                {code==="interface"&&<image href="/editorial/elisaa-hero.webp" x="1289" y="93" width="560" height="316" preserveAspectRatio="xMidYMid slice" clipPath="url(#x220-screen)"/>}
              </g>
            </g>
          </g>
        })}
        {order.map(code=>{
          const p=parts[code], [tx,ty]=p.target, lx=p.labelX, ly=p.labelY, right=p.side==="right", elbow=right?522:118;
          return <g key={code} className={"x220-callout"+(active===code?" x220-callout-active":"")} onClick={()=>onSelect(code)}>
            <path d={`M${tx} ${ty} L${elbow} ${ly+13} H${right?lx-6:lx+6}`}/>
            <circle cx={tx} cy={ty} r="3.3"/>
            <text x={lx} y={ly-3} textAnchor={right?"end":"start"}>{p.label}</text>
            <text className="x220-object" x={lx} y={ly+32} textAnchor={right?"end":"start"}>{p.object}</text>
          </g>
        })}
      </svg>
    </div>
    <div className="assembly-foot">
      <span>ThinkPad X220 · {String(index+1).padStart(2,"0")} of {groups.length}</span>
      <details className="assembly-credits"><summary>Image credits</summary><div><p><a href={source} target="_blank" rel="noreferrer">Disassembled Lenovo ThinkPad X220 — Siarhei V</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Cropped, projected and arranged from a single teardown photograph. Adapted photo artwork is licensed CC BY-SA 4.0.</p></div></details>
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
