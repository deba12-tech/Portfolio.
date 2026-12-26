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

function StackDrawing({active}:{active:string}){
  const layer=(name:string)=>`stack-layer ${active===name?"stack-layer-active":""}`;
  return <svg className="stack-drawing" viewBox="0 0 640 480" aria-hidden="true">
    <defs>
      <linearGradient id="stack-face" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#391922"/><stop offset="100%" stopColor="#21191d"/></linearGradient>
      <linearGradient id="stack-side" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2e1721"/><stop offset="100%" stopColor="#161216"/></linearGradient>
      <linearGradient id="stack-hot" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#a91d3b"/><stop offset="100%" stopColor="#421828"/></linearGradient>
      <radialGradient id="stack-light"><stop offset="0%" stopColor="#642036" stopOpacity=".5"/><stop offset="100%" stopColor="#151417" stopOpacity="0"/></radialGradient>
      <pattern id="stack-grid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0v30" stroke="#f9bdc6" strokeOpacity=".065" strokeWidth=".8" fill="none"/></pattern>
    </defs>
    <rect x="30" y="8" width="580" height="456" rx="4" fill="url(#stack-grid)"/>
    <ellipse cx="320" cy="260" rx="265" ry="200" fill="url(#stack-light)"/>
    <g fill="none" stroke="#a45366" strokeWidth="1" strokeDasharray="4 6" opacity=".45"><path d="M150 140v210M490 140v210M320 69v325M150 350l170 74 170-74"/></g>
    <g className={layer("database")}>
      <path className="stack-plane" d="M130 304 320 225 510 304 320 383Z" fill="url(#stack-face)" stroke="#ba4b64" strokeWidth="1.2"/>
      <path d="M130 304v21l190 79v-21Z" fill="url(#stack-side)" stroke="#6a3348"/>
      <path d="M320 383v21l190-79v-21Z" fill="#1a141a" stroke="#6a3348"/>
      <g fill="none" stroke="#e9a8b8" strokeWidth="1.6">
        <ellipse cx="320" cy="285" rx="57" ry="20"/>
        <path d="M263 285v38c0 12 26 21 57 21s57-9 57-21v-38"/>
        <path d="M263 304c0 12 26 21 57 21s57-9 57-21"/>
        <ellipse cx="320" cy="285" rx="42" ry="13" opacity=".4"/>
      </g>
      <path d="M510 313h44l25 13" stroke="#a35e70" strokeWidth="1.3" fill="none"/>
      <circle cx="580" cy="326" r="3" fill="#ef4263"/>
      <text x="585" y="347" fill="#c7a8b2" fontSize="12" textAnchor="end">Data</text>
    </g>
    <g className={layer("server")}>
      <path className="stack-plane" d="M130 217 320 138 510 217 320 296Z" fill="url(#stack-face)" stroke="#ba4b64" strokeWidth="1.2"/>
      <path d="M130 217v20l190 79v-20Z" fill="url(#stack-side)" stroke="#6a3348"/>
      <path d="M320 296v20l190-79v-20Z" fill="#1a141a" stroke="#6a3348"/>
      <g fill="#24151c" stroke="#ecb6c0" strokeWidth="1.5">
        <path d="M237 213 315 181 396 215 318 247Z"/>
        <path d="M237 213v16l81 34v-16Z" fill="#37212c"/>
        <path d="M318 247v16l78-32v-16Z"/>
        <path d="M250 231l17 7m7 3 17 7m50 4 18-7m6-2 14-6" stroke="#ff516f"/>
        <path d="M278 213l38-16 39 16-38 16Z" fill="#6b2239"/>
        <circle cx="317" cy="213" r="4" fill="#ffc5cd"/>
      </g>
      <path d="M130 226H82l-21 14" stroke="#a35e70" strokeWidth="1.3" fill="none"/>
      <circle cx="60" cy="241" r="3" fill="#ef4263"/>
      <text x="45" y="263" fill="#c7a8b2" fontSize="12">APIs</text>
    </g>
    <g className={layer("interface")}>
      <path className="stack-plane" d="M130 130 320 51 510 130 320 209Z" fill="url(#stack-face)" stroke="#ba4b64" strokeWidth="1.2"/>
      <path d="M130 130v20l190 79v-20Z" fill="url(#stack-side)" stroke="#6a3348"/>
      <path d="M320 209v20l190-79v-20Z" fill="#1a141a" stroke="#6a3348"/>
      <g fill="#28161f" stroke="#f0b6c7" strokeWidth="1.5">
        <path d="M216 125 320 82 424 126 320 170Z" fill="#191418"/>
        <path d="M216 125l104 45 104-44 0 14-104 45-104-45Z" fill="#36202a"/>
        <path d="M231 125 320 89 409 126 320 163Z" fill="#311b25"/>
        <path d="M258 126l22 9 38-16 34 14m-65-3 32 14 47-19" stroke="#eb536c" strokeWidth="2" fill="none"/>
        <path d="M303 161l17 7 17-7" fill="none" stroke="#ffc9d1"/>
      </g>
      <path d="M510 139h45l24-17" stroke="#a35e70" strokeWidth="1.3" fill="none"/>
      <circle cx="580" cy="122" r="3" fill="#ef4263"/>
      <text x="583" y="108" fill="#c7a8b2" fontSize="12" textAnchor="end">Interface</text>
    </g>
    <g className={layer("syntax")}>
      <path d="M130 130h-42L66 105" fill="none" stroke="#a35e70" strokeWidth="1.3"/>
      <circle className="stack-node" cx="65" cy="91" r="27" fill="#25191f" stroke="#ba4b64" strokeWidth="1.4"/>
      <path d="m60 84-8 7 8 7m10-14 8 7-8 7m-3-17-4 20" fill="none" stroke="#f2bac7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="65" y="54" fill="#c7a8b2" fontSize="12" textAnchor="middle">Languages</text>
    </g>
    <g className={layer("product")}>
      <path d="M510 217h43l15-14" fill="none" stroke="#a35e70" strokeWidth="1.3"/>
      <circle className="stack-node" cx="575" cy="190" r="27" fill="#25191f" stroke="#ba4b64" strokeWidth="1.4"/>
      <rect x="562" y="181" width="26" height="18" rx="2" fill="none" stroke="#f2bac7" strokeWidth="1.6"/>
      <path d="M562 186h26m-17 5h8m-8 4h5" stroke="#f2bac7" strokeWidth="1.3" strokeLinecap="round"/>
      <text x="575" y="228" fill="#c7a8b2" fontSize="12" textAnchor="middle">Browser</text>
    </g>
    <g className={layer("workflow")}>
      <path d="M130 314H81l-13 27" fill="none" stroke="#a35e70" strokeWidth="1.3"/>
      <circle className="stack-node" cx="65" cy="361" r="27" fill="#25191f" stroke="#ba4b64" strokeWidth="1.4"/>
      <path d="M58 352v17m0-8h14m-14 8a3 3 0 1 0 0 .1m0-17a3 3 0 1 0 0 .1m14 9a3 3 0 1 0 0 .1" fill="none" stroke="#f2bac7" strokeWidth="1.6" strokeLinecap="round"/>
      <text x="65" y="401" fill="#c7a8b2" fontSize="12" textAnchor="middle">Workflow</text>
    </g>
    <g fill="#a85f72" opacity=".45"><circle cx="119" cy="56" r="2"/><circle cx="519" cy="53" r="2"/><circle cx="542" cy="413" r="2"/><circle cx="99" cy="427" r="2"/></g>
  </svg>;
}

export function TechnicalStack({groups}:{groups:SkillGroup[]}){
  const [selected,setSelected]=useState("interface");
  const active=groups.find(group=>group.code===selected)??groups[0];
  const useCase=useCases[active.code];
  return <div className="stack-board">
    <div className="stack-art">
      <div className="stack-art-stage">
        <div className="stack-art-caption"><span>Explore my stack</span><span aria-hidden="true">✦</span></div>
        <StackDrawing active={active.code}/>
      </div>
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
