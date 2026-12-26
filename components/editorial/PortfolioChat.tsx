"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

type Answer = { text: string; link?: { label: string; href: string }; lookup?: string };
type ChatMessage = Answer & { role: "visitor" | "guide"; id: number };
type LocalSession = { prompt: (question: string, options?: {signal?:AbortSignal}) => Promise<string>; destroy:()=>void };
type LocalModel = {
  availability: (options?: object) => Promise<"unavailable"|"downloadable"|"downloading"|"available">;
  create: (options: {initialPrompts: {role:"system";content:string}[]; monitor?: (target:EventTarget)=>void}) => Promise<LocalSession>;
};

const publicContext = `You are the clearly identified automated portfolio assistant of Debangan Roy, not Debangan himself. Use a warm conversational style. Answer simple general questions briefly; use "I" only when describing verified portfolio facts in Debangan's voice. Do not invent personal details, availability commitments, metrics, or current facts. Never ask for sensitive information, never promise to send messages. If unknown say so.
Verified portfolio: Debangan Roy, B.Tech Computer Science and Engineering student at Siliguri Institute of Technology, 2024–expected 2028; Class XII PCMB at AIHO High School, completed 2024 with 76%. Designer and Social Media Manager, Sambhala Food Products Pvt. Ltd., October–December 2026. Smart India Hackathon college-round runner-up 2025, CivicConnect backend and AI duplicate detection, six-person team. Frontend developer, AI builder, graphic designer and video editor. Skills: JavaScript, TypeScript, Python, HTML, CSS, React, Next.js, Vite, Tailwind CSS, Framer Motion, Shadcn/UI, Recharts, Node.js, Express.js, FastAPI, SQLAlchemy, Alembic, REST APIs, JWT, OAuth 2.0, SQLite, PostgreSQL, Supabase, MongoDB, Firebase, Git, GitHub, Vercel, Postman, Figma, VS Code, Chrome Extensions and Manifest V3. Kodeye AI code reviewer; LifeLink privacy-first browser extension; Elisaa, Rock Inn Cafe and Cafe Pal web projects. Based in Siliguri, India, open to internships, freelance projects and collaborations. Contact via portfolio contact form or ${siteConfig.email}. Résumé is on the portfolio. Keep answers under 100 words.`;
const localOptions = {initialPrompts:[{role:"system" as const,content:publicContext}]};
const getModel = () => (globalThis as typeof globalThis & {LanguageModel?:LocalModel}).LanguageModel;
const CTA=(text:string,label:string,href:string):Answer=>({text,link:{label,href}});
const fallback = (q: string):Answer => ({
  text:"I don't have a general language model available in this browser. I can answer portfolio and common questions instantly, or look up a public factual topic using Wikipedia. That lookup is not an AI service.",
  lookup:q,
});

const glossary: [RegExp,string][] = [
  [/\b(what is|define|explain|meaning of)\s+(artificial intelligence|ai)\b/i,"AI is software designed to perform tasks that normally require human intelligence, such as recognizing patterns, understanding language, or making predictions."],
  [/\b(what is|define|explain|meaning of)\s+machine learning\b/i,"Machine learning is a branch of AI where models learn patterns from data instead of having every rule explicitly programmed."],
  [/\b(what is|define|explain|meaning of)\s+(javascript|js)\b/i,"JavaScript is a programming language used to make websites interactive. It also runs on servers through runtimes such as Node.js."],
  [/\b(what is|define|explain|meaning of)\s+typescript\b/i,"TypeScript is JavaScript with optional static types. It helps developers catch mistakes and maintain larger codebases."],
  [/\b(what is|define|explain|meaning of)\s+(react|reactjs|react.js)\b/i,"React is a JavaScript library for building user interfaces using reusable components."],
  [/\b(what is|define|explain|meaning of)\s+(next.js|nextjs)\b/i,"Next.js is a React framework that includes routing, rendering, server features and deployment optimizations for websites."],
  [/\b(what is|define|explain|meaning of)\s+(python)\b/i,"Python is a readable general-purpose programming language used for automation, data, AI and backend development."],
  [/\b(what is|define|explain|meaning of)\s+(api|rest api)\b/i,"An API is a defined way for software systems to communicate. A REST API usually exposes resources through HTTP requests."],
  [/\b(what is|define|explain|meaning of)\s+(github|git)\b/i,"Git tracks changes in source code; GitHub hosts Git repositories and helps people collaborate on software."],
  [/\b(what is|define|explain|meaning of)\s+(full stack|full-stack)\b/i,"Full-stack development covers both the visible frontend and the backend services, databases and APIs that power an application."],
  [/\b(what is|define|explain|meaning of)\s+(internship)\b/i,"An internship is a limited-term work or learning opportunity where someone gains practical experience in a field."],
  [/\bcapital of india\b/i,"New Delhi is the capital of India."],
  [/\b(what is|define|explain)\s+photosynthesis\b/i,"Photosynthesis is the process where plants use sunlight, water and carbon dioxide to produce sugars and release oxygen."],
  [/\b(what is|define|explain)\s+(gravity)\b/i,"Gravity is the interaction that attracts objects with mass or energy towards one another."],
];

function instantAnswer(question: string): Answer | undefined {
  const q=question.toLowerCase().trim().replace(/[’‘]/g,"'");
  const math=q.replace(/^(what is|calculate|solve|how much is)\s+/,"").match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/×÷])\s*(-?\d+(?:\.\d+)?)\s*[?=]?$/);
  if(math){const a=Number(math[1]),b=Number(math[3]),op=math[2];const n=op==="+"?a+b:op==="-"?a-b:op==="*"||op==="×"?a*b:b===0?NaN:a/b;return{text:Number.isFinite(n)?`${a} ${op} ${b} = ${Number(n.toPrecision(12))}`:"Division by zero is undefined."}}
  if (/^(hi|hey|hello|hii+|good (morning|evening|afternoon))[! .]*$/.test(q)) return {text:"Hey! Good to see you. Ask me about Debangan’s skills, projects, education, or anything you’re curious about."};
  if (/^how are (you|u)[?!. ]*$/.test(q)) return {text:"Doing well! I’m Debangan’s little automated portfolio guide. What would you like to explore?"};
  if (/^(thanks|thank you|ty|thx)[!. ]*$/.test(q)) return {text:"You’re welcome!"};
  if (/\b(today'?s date|what date is it|what day is it)\b/.test(q)) return {text:new Date().toLocaleDateString("en-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})+" (your device’s local date)."};
  for(const [pattern,text] of glossary) if(pattern.test(q)) return {text};
  if (/kodeye|code review|kod eye/.test(q)) return CTA("Kodeye is my full-stack AI-powered code reviewer. It analyzes code, tracks findings, exports PDF reports and integrates with GitHub. Built using React, TypeScript and FastAPI.","Explore Kodeye","#kodeye");
  if (/lifelink|life link|chrome extension|browser extension/.test(q)) return CTA("LifeLink is my privacy-first Chrome extension for tracking attention and focus. Its browser analytics and Internet Receipt stay on the device.","Explore LifeLink","#lifelink");
  if (/elisaa|hospitality|rock inn|cafe pal|café pal/.test(q)) return CTA("I’ve built hospitality and café websites including Elisaa, Rock Inn Cafe and Cafe Pal, focused on responsive design and practical business needs.","See development projects","#projects");
  if (/resume|résumé|\bcv\b|curriculum vitae/.test(q)) return CTA("Here's my updated one-page résumé with technical skills, selected projects, experience and education.","View résumé","/Debangan-Roy-Resume.pdf");
  if (/school|class\s*(12|xii)|higher secondary|aiho|pcmb|76%|12th|graduat|degree|b[ .-]?tech|college|education|institute|university|study|studying/.test(q)) return CTA("I’m pursuing B.Tech in Computer Science and Engineering at Siliguri Institute of Technology, from 2024 with expected graduation in 2028. I completed Class XII at AIHO High School in 2024 with 76% in PCMB.","Education timeline","#experience");
  if (/experience|employment|previous job|sambhala|shambhala|mailee|social media manager|hackathon|civicconnect/.test(q)) return CTA("I worked as a Designer and Social Media Manager at Sambhala Food Products Pvt. Ltd. from October to December 2026. I also placed runner-up in the 2025 Smart India Hackathon college round, working on CivicConnect.","Experience","#experience");
  if (/available|hire|hiring|job|internship|freelance|collab|opportunity|work with|contact|email|reach you|let'?s talk/.test(q)) return CTA("I’m open to internships, freelance projects and creative collaborations. Share a little about the opportunity in my contact form and I’ll reply directly.","Let's talk","#contact");
  if (/github|repo(sitory|sitories)?|source code/.test(q)) return CTA("You can explore my source code, web projects and AI tools on GitHub.","GitHub",siteConfig.github);
  if (/linkedin/.test(q)) return CTA("You can connect with me on LinkedIn.","LinkedIn",siteConfig.linkedin);
  if (/design work|graphic design|designer portfolio|posters|gallery|video editing|creative work/.test(q)) return CTA("Design is part of how I approach development. I work on graphic design, visual communication, social media creatives and video editing. My gallery has actual selected design work.","Creative gallery","#gallery");
  if (/skill|tech stack|languages|framework|technology|technologies|frontend|backend|full[- ]stack|developer|programming|can you code|do you know/.test(q)) return CTA("My core stack includes TypeScript, JavaScript, Python, React, Next.js, Node.js, Express, FastAPI, REST APIs, PostgreSQL, SQLite, Git and Vercel. I also build browser extensions and AI tools.","Technical skills","#skills");
  if (/projects?|what have you built|what do you build|builds/.test(q)) return CTA("I build AI tools, browser extensions and responsive websites. Highlights include Kodeye, LifeLink, Elisaa, Rock Inn Cafe and Cafe Pal.","Selected development projects","#projects");
  if (/who are you|about you|about yourself|tell me about|introduce yourself|who is debangan|about debangan|name|where (are|do) you|location|siliguri/.test(q)) return CTA("I’m Debangan Roy, a CSE undergraduate based in Siliguri, India. My work blends full-stack development, AI tools and visual design. I’m interested in building useful, thoughtful digital experiences.","About me","#about");
  if (/\b(age|birthday|family|home address|phone number|salary|girlfriend|private|personal life|password)\b|debangan|roydebangan/.test(q)) return {text:"I only share Debangan’s public portfolio information. For anything personal or specific, please contact him directly.",link:{label:"Contact Debangan",href:"#contact"}};
  return undefined;
}

export function PortfolioChat() {
  const [open,setOpen]=useState(false);
  const [input,setInput]=useState("");
  const [messages,setMessages]=useState<ChatMessage[]>([{id:0,role:"guide",text:"Hey! I’m Debangan’s automated portfolio guide. Ask me about my work, skills, or a basic question."}]);
  const [busy,setBusy]=useState(false);
  const [mode,setMode]=useState<"checking"|"available"|"downloadable"|"downloading"|"unavailable">("checking");
  const [progress,setProgress]=useState(0);
  const ids=useRef(1),session=useRef<LocalSession|null>(null);
  const pending=useRef(false),list=useRef<HTMLDivElement>(null);
  const controller=useRef<AbortController|null>(null);
  const alive=useRef(true);
  useEffect(()=>{
    alive.current=true;
    return ()=>{alive.current=false;controller.current?.abort();session.current?.destroy();session.current=null};
  },[]);
  useEffect(()=>{
    if(!open)return;
    let active=true;
    Promise.resolve().then(()=>getModel()?.availability(localOptions) ?? "unavailable").then(value=>{if(active)setMode(value)}).catch(()=>{if(active)setMode("unavailable")});
    return()=>{active=false};
  },[open]);
  useEffect(()=>{
    if(open && list.current)list.current.scrollTop=list.current.scrollHeight;
  },[messages,open,busy]);
  useEffect(()=>{
    if(!open)return;
    const key=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};
    window.addEventListener("keydown",key);
    return()=>window.removeEventListener("keydown",key);
  },[open]);

  const append=(role:ChatMessage["role"],answer:Answer)=>{
    if(alive.current)setMessages(old=>[...old.slice(-24),{...answer,id:ids.current++,role}]);
  };

  async function enableLocalAI(){
    if(pending.current)return;
    const model=getModel();if(!model)return;
    pending.current=true;setBusy(true);setMode("downloading");
    try{
      const next=await model.create({...localOptions,monitor(target){target.addEventListener("downloadprogress",event=>{const value=(event as Event & {loaded?:number}).loaded;if(typeof value==="number" && alive.current)setProgress(Math.round(value*100))})}});
      if(!alive.current){next.destroy();return}
      session.current?.destroy();session.current=next;setMode("available");
      append("guide",{text:"On-device AI is ready. General questions now run locally in this browser, without an API key."});
    }catch{if(alive.current){setMode("unavailable");append("guide",{text:"This browser couldn’t prepare its local language model. Portfolio answers still work instantly."})}}
    finally{pending.current=false;if(alive.current)setBusy(false)}
  }

  async function ask(question:string){
    const q=question.trim().slice(0,280);if(!q||pending.current)return;
    setInput("");append("visitor",{text:q});
    const answer=instantAnswer(q);
    if(answer){append("guide",answer);return}
    const model=getModel();
    if(mode!=="available"||!model){append("guide",fallback(q));return}
    pending.current=true;setBusy(true);
    const abort=new AbortController();controller.current=abort;
    const timer=window.setTimeout(()=>abort.abort(),15000);
    try{
      if(!session.current)session.current=await model.create(localOptions);
      const text=await session.current.prompt(q,{signal:abort.signal});
      append("guide",{text:text.trim().slice(0,1800)||"I couldn’t generate a useful answer to that question."});
    }catch{append("guide",fallback(q))}
    finally{window.clearTimeout(timer);controller.current=null;pending.current=false;if(alive.current)setBusy(false)}
  }

  async function publicLookup(q:string){
    if(pending.current)return;
    pending.current=true;setBusy(true);
    const abort=new AbortController();controller.current=abort;
    const timer=window.setTimeout(()=>abort.abort(),8000);
    try{
      // Explicit opt-in: this is a read-only public encyclopedia lookup, not AI.
      const search=q.replace(/^(what is|what are|who is|who was|explain|define|tell me about)\s+/i,"").replace(/[?]+$/,"").trim().slice(0,120);
      const params=new URLSearchParams({action:"query",generator:"search",gsrsearch:search,gsrnamespace:"0",gsrlimit:"1",prop:"extracts",exintro:"1",explaintext:"1",exsentences:"2",format:"json",formatversion:"2",origin:"*"});
      const response=await fetch("https://en.wikipedia.org/w/api.php?"+params,{signal:abort.signal,credentials:"omit",referrerPolicy:"no-referrer"});
      const result=await response.json() as {query?:{pages?:{pageid:number;title:string;extract?:string}[]}};
      const page=result.query?.pages?.[0];
      if(!response.ok||!page?.extract)throw new Error("No result");
      append("guide",{text:page.title+": "+page.extract.slice(0,620),link:{label:"Source · Wikipedia",href:`https://en.wikipedia.org/?curid=${page.pageid}`}});
    }catch{append("guide",{text:"I couldn’t find a public factual answer just now. Try a shorter topic or ask me about the portfolio."})}
    finally{window.clearTimeout(timer);controller.current=null;pending.current=false;if(alive.current)setBusy(false)}
  }

  function send(event:FormEvent<HTMLFormElement>){event.preventDefault();void ask(input)}
  const quick=["Skills","Projects","Experience","Contact"];
  return <aside className="portfolio-chat" aria-label="Portfolio chat guide">
    {open&&<section className="chat-window" role="dialog" aria-modal="false" aria-label="Ask Debangan">
      <header className="chat-header"><div className="chat-emblem">DR<span>✦</span></div><div><strong>Ask Debangan.</strong><small>Automated guide · no AI API key</small></div><button type="button" aria-label="Close chat" onClick={()=>setOpen(false)}>×</button></header>
      <div className="chat-mode"><i/>{mode==="available"?"On-device AI available":mode==="downloading"?`Preparing local AI ${progress}%`:"Instant portfolio answers"}
        {(mode==="downloadable"||(mode==="downloading"&&!busy))&&<button type="button" onClick={enableLocalAI} disabled={busy} title="The browser may download a sizable local model">Enable local AI</button>}
      </div>
      <div ref={list} className="chat-messages" role="log" aria-live="polite" aria-relevant="additions">
        {messages.map(m=><div key={m.id} className={`chat-message chat-${m.role}`}>
          <div>{m.text}</div>
          {m.link&&<a href={m.link.href} onClick={()=>{if(m.link?.href.startsWith("#"))setOpen(false)}} target={m.link.href.startsWith("#")?undefined:"_blank"} rel="noreferrer">{m.link.label} &#x2197;</a>}
          {m.lookup&&<button type="button" className="chat-lookup" disabled={busy} onClick={()=>void publicLookup(m.lookup!)}>Look up public facts &#x2197;<small>Shares this question with Wikipedia, not an AI service.</small></button>}
        </div>)}
        {busy&&<div className="chat-message chat-guide chat-thinking">Thinking<span>…</span></div>}
      </div>
      <div className="chat-quick" aria-label="Suggested questions">{quick.map(q=><button key={q} type="button" disabled={busy} onClick={()=>void ask(q)}>{q}</button>)}</div>
      <form onSubmit={send} className="chat-input-row"><input value={input} onChange={e=>setInput(e.target.value)} aria-label="Ask a question" placeholder="Ask me anything…" maxLength={280}/><button type="submit" aria-label="Send chat message" disabled={busy||!input.trim()}>&#x2191;</button></form>
      <p className="chat-note">Portfolio answers stay local. General AI depends on your browser.</p>
    </section>}
    <button type="button" className="chat-launcher" aria-label={open?"Close Debangan chat":"Open Debangan chat"} aria-expanded={open} onClick={()=>setOpen(!open)}>
      {open?<span aria-hidden="true">×</span>:<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 10h8M8 13h5"/></svg>}
      {!open&&<span className="chat-launcher-label">Ask me</span>}
    </button>
  </aside>;
}
