"use client";

import { useState } from "react";

type SkillGroup = {n:string;label:string;code:string;skills:string[];description:string};
const useCases:Record<string,{title:string;copy:string;project:string;href:string}>={
  syntax:{title:"The foundations",copy:"TypeScript and JavaScript for the web. Python for backend logic and automation.",project:"See CohortGuard",href:"#cohortguard"},
  interface:{title:"The interface",copy:"I turn a design into a responsive, interactive interface with React and Next.js.",project:"See CommitRewind",href:"#commitrewind"},
  server:{title:"Behind the interface",copy:"API routes, authentication, validation and structured backend logic.",project:"See CohortGuard",href:"#cohortguard"},
  database:{title:"What the product remembers",copy:"Data models, local storage, relational databases and persistence.",project:"See CohortGuard",href:"#cohortguard"},
  workflow:{title:"From local to live",copy:"Design, version control, API testing and deployment.",project:"See my projects",href:"#projects"},
  product:{title:"Beyond a regular website",copy:"Browser-native experiences, document preparation and reuse.",project:"See AnumatiOne",href:"#anumatione"},
};

type Ingredient = {title:string;food:string;meaning:string;polygon:string;center:[number,number];size:number;stageY:number;assembledY:number;side:"left"|"right";target:number};
const ingredients:Record<string,Ingredient>={
  interface:{title:"Frontend",food:"Top bun",meaning:"The first impression.",polygon:"465,204 467,184 480,159 503,135 533,116 566,102 605,87 639,78 656,92 672,119 703,98 723,94 753,104 790,124 823,159 842,200 852,235 848,259 827,272 786,285 714,285 650,283 596,273 543,258 504,241",center:[660,181],size:.62,stageY:82,assembledY:221,side:"right",target:442},
  syntax:{title:"Languages",food:"Cheese",meaning:"What binds it together.",polygon:"425,438 475,406 477,375 470,365 506,356 573,348 646,344 742,344 785,345 810,358 821,407 854,426 918,449 886,465 846,472 816,489 732,497 671,517 631,491 582,464 527,452 483,446",center:[670,425],size:.49,stageY:194,assembledY:288,side:"left",target:195},
  server:{title:"Backend & APIs",food:"Patty",meaning:"The substance behind it.",polygon:"453,653 468,627 493,610 532,596 580,586 630,575 679,568 730,578 774,583 817,601 851,625 874,650 881,679 882,709 863,739 828,763 785,780 737,791 684,798 625,793 574,782 532,768 495,752 469,727 456,700",center:[668,683],size:.57,stageY:301,assembledY:348,side:"right",target:444},
  database:{title:"Data & storage",food:"Tomato slices",meaning:"The juicy information inside.",polygon:"433,928 444,906 472,890 518,880 562,875 605,880 652,897 661,871 677,853 700,845 731,842 772,851 815,868 858,897 892,925 915,941 914,961 895,984 867,999 828,1008 781,1008 739,1002 695,1005 652,1016 595,1018 544,1011 501,999 464,982 438,961",center:[674,931],size:.51,stageY:405,assembledY:417,side:"left",target:196},
  product:{title:"Browser & product",food:"Lettuce",meaning:"Fresh texture for the experience.",polygon:"295,1420 322,1428 343,1400 332,1379 366,1354 406,1348 417,1316 444,1299 463,1319 475,1347 500,1332 528,1314 554,1321 579,1337 602,1325 615,1314 639,1323 653,1359 682,1350 701,1322 722,1306 747,1320 757,1340 780,1330 802,1358 812,1384 834,1398 829,1426 873,1400 906,1389 941,1403 965,1422 998,1413 1025,1418 1049,1441 1042,1467 1076,1444 1086,1469 1071,1496 1082,1515 1061,1545 1035,1566 1009,1575 978,1606 949,1610 921,1595 904,1567 878,1565 855,1547 818,1546 792,1520 770,1549 726,1560 696,1549 671,1518 630,1536 601,1545 560,1522 519,1526 490,1552 450,1540 428,1581 392,1584 365,1567 340,1567 318,1549 302,1525 298,1504 290,1472",center:[690,1454],size:.32,stageY:501,assembledY:486,side:"right",target:445},
  workflow:{title:"Tools & deployment",food:"Bottom bun",meaning:"The foundation that holds it all.",polygon:"513,1631 536,1596 580,1580 636,1569 689,1568 746,1573 804,1586 854,1600 892,1618 916,1630 922,1665 916,1692 901,1713 877,1730 837,1743 793,1755 747,1758 699,1753 656,1746 612,1733 570,1715 543,1694 522,1669",center:[715,1662],size:.58,stageY:602,assembledY:551,side:"left",target:201},
};
const order=["interface","syntax","server","database","product","workflow"];
function StackAssembly({active,groups,onSelect}:{active:string;groups:SkillGroup[];onSelect:(code:string)=>void}){
  const [assembled,setAssembled]=useState(false);
  const current=ingredients[active];
  return <div className="stack-assembly-wrap burger-wrap">
    <div className="burger-top"><div><div className="burger-kicker">A little food for thought</div><h3>Full stack<span>.</span><em> Literally.</em></h3></div><button className="burger-toggle" type="button" aria-pressed={assembled} onClick={()=>setAssembled(v=>!v)}>{assembled?"Unstack it":"Stack it"} <span aria-hidden="true">{assembled?"↑":"↓"}</span></button></div>
    <div className="burger-stage" data-assembled={assembled}>
      <svg viewBox="0 0 640 680" className="burger-artwork" aria-label="Six real burger ingredients as an interactive metaphor for my skill stack">
        <defs>
          <image id="burger-photo" href="/editorial/burger-exploded-alternate.jpg" width="1400" height="2100"/>
          {order.map(code=><clipPath key={code} id={"burger-clip-"+code}><polygon points={ingredients[code].polygon}/></clipPath>)}
          <radialGradient id="burger-glow"><stop offset="0" stopColor="#41292b" stopOpacity=".55"/><stop offset="100%" stopColor="#151517" stopOpacity="0"/></radialGradient>
        </defs>
        <ellipse cx="320" cy="340" rx="280" ry="310" fill="url(#burger-glow)"/>
        <path className="burger-guide" d="M320 15V660" strokeDasharray="3 8" fill="none" stroke="#9a756b" opacity=".32"/>
        {[...order].reverse().map(code=>{
          const ing=ingredients[code], [x,y]=ing.center,k=ing.size,tx=320-x*k,ty=ing.stageY-y*k;
          return <g key={code} role="button" tabIndex={0} className={"burger-layer"+(active===code?" burger-layer-active":"")} aria-label={"Explore "+ing.title+": "+ing.food} aria-pressed={active===code} style={{"--stack-shift":(ing.assembledY-ing.stageY)+"px"} as React.CSSProperties} onClick={()=>onSelect(code)} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();onSelect(code)}}}>
            <g className="burger-ingredient">
              <g transform={"matrix("+k+" 0 0 "+k+" "+tx+" "+ty+")"} clipPath={"url(#burger-clip-"+code+")"}><use href="#burger-photo"/></g>
            </g>
          </g>
        })}
        {order.map((code,i)=>{
          const ing=ingredients[code],right=ing.side==="right",lx=right?620:20,elbow=right?510:130,dy=ing.stageY;
          return <g key={code} className={"burger-callout"+(active===code?" burger-callout-active":"")} onClick={()=>onSelect(code)}>
            <path d={"M"+ing.target+" "+dy+" L"+elbow+" "+(dy+10)+" H"+(right?lx-6:lx+6)}/>
            <circle cx={ing.target} cy={dy} r="3.5"/>
            <text className="burger-label" x={lx} y={dy-6} textAnchor={right?"end":"start"}>{ing.title}</text>
            <text className="burger-food" x={lx} y={dy+29} textAnchor={right?"end":"start"}>{ing.food}</text>
            <text className="burger-num" x={lx} y={dy-29} textAnchor={right?"end":"start"}>{String(i+1).padStart(2,"0")}</text>
          </g>
        })}
      </svg>
      {assembled&&<p className="burger-served">Order up. Six skills, one build.</p>}
    </div>
    <div className="assembly-foot burger-foot"><span>{current.food}: {current.meaning} <span className="burger-count">{groups.findIndex(g=>g.code===active)+1}/{groups.length}</span></span><details className="assembly-credits"><summary>Photo credit</summary><div><p><a href="https://www.pexels.com/photo/cheeseburger-on-wooden-cutting-board-14935009/" target="_blank" rel="noreferrer">Mario Mota, Pexels</a>. Photo cropped and rearranged from one burger, under the <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">Pexels License</a>.</p></div></details></div>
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
