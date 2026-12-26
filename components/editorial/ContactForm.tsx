"use client";

import { useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

const recipient=siteConfig.email;
const choices=["Opportunity","Internship","Freelance project","Collaborate"] as const;
type Status={kind:"idle"|"sending"|"success"|"error"|"activation";text:string};

/** Form submissions are emailed to the owner's inbox, with the visitor's
 * address as Reply-To. FormSubmit handles one-time inbox activation and spam
 * protection. No mailbox credentials or API keys are used in the browser. */
export function ContactForm(){
  const ref=useRef<HTMLFormElement>(null);
  const busy=useRef(false);
  const [status,setStatus]=useState<Status>({kind:"idle",text:""});

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(busy.current)return;
    const form=event.currentTarget;
    if(!form.reportValidity())return;
    const data=new FormData(form);
    if(String(data.get("_honey")||""))return;
    const name=String(data.get("name")||"").trim(),email=String(data.get("email")||"").trim();
    const purpose=String(data.get("purpose")||""),message=String(data.get("message")||"").trim();
    if(!name||!email||!message||!choices.includes(purpose as typeof choices[number])){
      setStatus({kind:"error",text:"Please complete the required fields."});return;
    }
    busy.current=true;setStatus({kind:"sending",text:"Sending your message…"});
    const abort=new AbortController(),timer=window.setTimeout(()=>abort.abort(),30000);
    try{
      const response=await fetch(`https://formsubmit.co/ajax/${recipient}`,{
        method:"POST",headers:{Accept:"application/json"},
        body:new URLSearchParams({name,email,purpose,message,_subject:`Portfolio inquiry · ${purpose} · ${name}`,_template:"table",_honey:"",_url:window.location.href.split("#")[0]}),
        signal:abort.signal,
      });
      const result=await response.json() as {success?:boolean|string;message?:string};
      const reply=String(result.message||"");
      if (/activat|confirm.*email|verify.*email/i.test(reply)){
        setStatus({kind:"activation",text:"The contact inbox is awaiting its one-time activation. Your message has not yet been confirmed as delivered."});
      }else if(response.ok&&(result.success===true||result.success==="true")){
        form.reset();setStatus({kind:"success",text:"Thanks! Your message was accepted for delivery. I’ll get back to you soon."});
      }else{
        setStatus({kind:"error",text:"The message couldn’t be sent yet. Please try again."});
      }
    }catch{
      setStatus({kind:"error",text:"I couldn’t confirm delivery. Your message is still here. Please wait a moment before retrying."});
    }finally{
      window.clearTimeout(timer);busy.current=false;
    }
  }

  function secureSubmit(){
    const form=ref.current;
    if(form?.reportValidity())form.submit();
  }

  return <div className="contact-panel contact-form-panel">
    <span><i className="available-dot"/> AVAILABLE FOR PROJECTS</span>
    <h3>Let&apos;s <em>talk.</em></h3>
    <p className="contact-form-intro">Tell me what you have in mind.</p>
    <form ref={ref} className="portfolio-contact-form" action={`https://formsubmit.co/${recipient}`} method="POST" onSubmit={submit}>
      <input type="hidden" name="_subject" value="New portfolio inquiry"/>
      <input type="hidden" name="_template" value="table"/>
      <div className="contact-honeypot" aria-hidden="true"><label>Leave this empty<input name="_honey" tabIndex={-1} autoComplete="off"/></label></div>
      <div className="contact-form-row">
        <label htmlFor="contact-name">Your name <span>*</span></label>
        <input required id="contact-name" name="name" type="text" placeholder="e.g. Alex" autoComplete="name" maxLength={100}/>
      </div>
      <div className="contact-form-row">
        <label htmlFor="contact-email">Your email <span>*</span></label>
        <input required id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254}/>
      </div>
      <div className="contact-form-row contact-form-wide">
        <label htmlFor="contact-purpose">Purpose <span>*</span></label>
        <select id="contact-purpose" name="purpose" required defaultValue="">
          <option value="" disabled>Select a purpose</option>
          {choices.map(choice=><option key={choice} value={choice}>{choice}</option>)}
        </select>
      </div>
      <div className="contact-form-row contact-form-wide">
        <label htmlFor="contact-message">Your message <span>*</span></label>
        <textarea id="contact-message" required name="message" placeholder="Tell me about the idea, role or project…" rows={3} maxLength={3000}/>
      </div>
      <button className="contact-submit" type="submit" disabled={status.kind==="sending"}><span>{status.kind==="sending"?"Sending…":"Send message"}</span><span aria-hidden="true">&#x2197;</span></button>
      {status.kind!=="idle"&&<div role={status.kind==="error"?"alert":"status"} className={`contact-form-status status-${status.kind}`}>{status.text}</div>}
      {status.kind==="error"&&<button type="button" className="contact-secure-fallback" onClick={secureSubmit}>Try secure form submission &#x2197;</button>}
      <p className="contact-privacy">Messages are delivered to my inbox via <a href="https://formsubmit.co/" target="_blank" rel="noreferrer">FormSubmit</a>. I’ll reply at the email address you provide.</p>
    </form>
  </div>;
}
