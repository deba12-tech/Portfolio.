"use client";

import { useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

const choices = ["Opportunity", "Internship", "Freelance project", "Collaborate"] as const;

/** Direct sender-owned email composition. No form backend, relay, credentials,
 * external form provider, or third-party submission endpoint. */
export function ContactForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [status,setStatus] = useState("");

  function compose(form: HTMLFormElement, useGmail: boolean) {
    if (!form.reportValidity()) return;
    const data=new FormData(form);
    const name=String(data.get("name")||"").trim();
    const email=String(data.get("email")||"").trim();
    const purpose=String(data.get("purpose")||"");
    const message=String(data.get("message")||"").trim();
    if (!name || !message || !choices.includes(purpose as typeof choices[number])) {
      setStatus("Please fill in your name, purpose and message.");return;
    }
    const subject=`Portfolio inquiry · ${purpose} · ${name}`;
    const body=[`Hi Debangan,`,"",message,"",`Name: ${name}`,`Purpose: ${purpose}`,...(email?[`Reply email: ${email}`]:[])].join("\n");
    if (useGmail) {
      const params=new URLSearchParams({view:"cm",fs:"1",to:siteConfig.email,su:subject,body});
      window.open("https://mail.google.com/mail/?"+params.toString(),"_blank","noopener,noreferrer");
      setStatus("Your Gmail draft is ready to open. Press Send in Gmail to finish.");
    } else {
      const mailto=`mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Your email draft is ready to open. Press Send in your email app to finish.");
      window.location.href=mailto;
    }
  }
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();compose(event.currentTarget,false);
  }

  return <div className="contact-panel contact-form-panel">
    <span><i className="available-dot"/> AVAILABLE FOR PROJECTS</span>
    <h3>Let&apos;s <em>talk.</em></h3>
    <p className="contact-form-intro">Tell me what you have in mind.</p>
    <form ref={ref} className="portfolio-contact-form" action={`mailto:${siteConfig.email}`} method="post" encType="text/plain" onSubmit={submit}>
      <div className="contact-form-row">
        <label htmlFor="contact-name">Your name <span>*</span></label>
        <input required id="contact-name" name="name" type="text" placeholder="e.g. Alex" autoComplete="name" maxLength={100}/>
      </div>
      <div className="contact-form-row">
        <label htmlFor="contact-email">Reply email (optional)</label>
        <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254}/>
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
      <button className="contact-submit" type="submit"><span>Send via email</span><span aria-hidden="true">&#x2197;</span></button>
      <button className="contact-gmail" type="button" onClick={()=>{if(ref.current)compose(ref.current,true)}}>Open directly in Gmail <span aria-hidden="true">&#x2197;</span></button>
      {status&&<div role="status" className="contact-form-status">{status}</div>}
      <p className="contact-privacy">Your message goes directly from your own email account to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Press Send in your email app. No email relay.</p>
    </form>
  </div>;
}
