"use client";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Approach", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");
  useEffect(() => {
    const sections = ["hero", "projects", "skills", "about", "contact"]
      .map(id => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive("#" + entry.target.id);
    }, { rootMargin: "-15% 0px -60% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return <header className="site-header">
    <a className="wordmark" href="#hero" aria-label="Debangan Roy, home" onClick={() => setOpen(false)}>
      <span className="symbol" aria-hidden="true">D<span>/</span>R</span>
      <span className="wordmark-text">DEBANGAN<br/>ROY<span>.</span></span>
    </a>
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(link => <a key={link.href} href={link.href} className={active === link.href ? "active" : undefined} aria-current={active === link.href ? "location" : undefined}>{link.label}</a>)}
    </nav>
    <a className="nav-contact" href={`mailto:${siteConfig.email}`}><span className="status-dot"/> Available for work <span aria-hidden="true">↗</span></a>
    <button className="mobile-menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? "Close −" : "Menu +"}</button>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map((link,i) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}><span>0{i+1}</span>{link.label}<span>↗</span></a>)}</nav>}
    <span className="progress-line" aria-hidden="true"/>
  </header>;
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!copied) return; const timer = setTimeout(() => setCopied(false), 2400); return () => clearTimeout(timer); }, [copied]);
  async function copy() {
    try { await navigator.clipboard.writeText(siteConfig.email); setCopied(true); setFailed(false); }
    catch { setFailed(true); }
  }
  return <div className="copy-wrap"><button type="button" className="copy-email" onClick={copy}>{copied ? "Copied ✓" : "Copy email +"}</button><span className="sr-only" role="status">{copied ? "Email copied" : ""}</span>{failed && <span className="copy-feedback">Select the address above to copy.</span>}</div>;
}

export function DesignPlayground() {
  const [mode, setMode] = useState<"layout" | "type" | "code">("layout");
  const notes = {
    layout: ["01 / Structure", "A grid establishes the relationships before the colour arrives."],
    type: ["02 / Hierarchy", "Scale, weight and spacing create a reading order."],
    code: ["03 / Implementation", "The same visual rules become reusable CSS, not pixel-perfect fragility."],
  };
  return <div className={`playground mode-${mode}`}>
    <div className="playground-top"><span>INTERACTIVE STUDY / 01</span><span>DESIGN ↔ CODE</span></div>
    <div className="playground-stage" aria-label="Original interface composition showing layout, typography and code">
      <div className="study-grid" aria-hidden="true"/>
      <div className="study-preview">
        <span className="study-kicker">FIELD NOTES / 26</span>
        <strong>Form<br/><em>follows</em><br/>feeling.</strong>
        <div className="study-block"><svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 54 54 10M15 10h39v39" stroke="currentColor" strokeWidth="5" fill="none"/></svg></div>
        <span className="study-line">OBJECT · SPACE · RHYTHM</span>
      </div>
      {mode === "code" && <pre className="study-code"><code>{".composition {\n  display: grid;\n  gap: clamp(1rem, 4vw, 4rem);\n  color: var(--ink);\n}\n\n.type {\n  letter-spacing: -0.06em;\n}"}</code></pre>}
      {mode === "layout" && <div className="study-annotation">12-column grid<br/>Responsive spacing</div>}
      {mode === "type" && <div className="study-annotation">Display / 800<br/>Serif / italic<br/>Caption / mono</div>}
    </div>
    <div className="playground-controls" aria-label="Change design study">
      {(["layout", "type", "code"] as const).map(item => <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}
    </div>
    <p className="playground-note" aria-live="polite"><strong>{notes[mode][0]}</strong> {notes[mode][1]}</p>
  </div>;
}
