"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Cpu, Video, Globe } from "lucide-react";
import { StatTiltCard } from "@/components/cards/TiltCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const traits = [
  {
    Icon: Code2,
    label: "Frontend first",
    desc: "TypeScript and React are home base. I care about the interface, the interaction, and the milliseconds.",
  },
  {
    Icon: Cpu,
    label: "AI-curious",
    desc: "I build tools that use AI practically, not for the label but because it makes the product genuinely better.",
  },
  {
    Icon: Globe,
    label: "Full-stack aware",
    desc: "FastAPI, SQLite, JWT auth, REST APIs. I understand the full picture even when the frontend is where I live.",
  },
  {
    Icon: Video,
    label: "Visual thinker",
    desc: "Video editing shaped how I think about pacing, composition, and attention. Design and editing share the same brain.",
  },
];

const stats = [
  { value: 2025, suffix: "", label: "All projects this year" },
  { value: 5, suffix: "+", label: "Live deployments" },
  { value: 4, suffix: "", label: "Featured products" },
];

const paragraphs = [
  "I study Computer Science and spend most of my time writing code that ships. The projects on this page are not academic exercises. They are real tools with live deployments, real use cases, and the kind of detail work that comes from genuinely caring about the outcome.",
  "My stack is TypeScript and React on the front end, Python and FastAPI when I need a backend, and whatever the problem actually calls for. I have shipped a Chrome extension, an AI-powered developer tool, and several client-facing web products.",
  "Outside of code I edit video, which sounds unrelated but is not. Both disciplines reward the same thing: noticing when something is slightly off and fixing it before anyone else has to ask.",
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const sectionRef = useScrollReveal({ y: 60 });
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useScrollReveal({ stagger: 0.12, y: 40 });
  const traitsRef = useScrollReveal({ stagger: 0.12, y: 40 });

  useEffect(() => {
    const lines = textRef.current?.querySelectorAll("[data-line]");
    if (!lines?.length) return;

    gsap.from(lines, {
      clipPath: "inset(0 100% 0 0)",
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 78%",
      },
    });
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}
          className="about-grid"
        >
          <div>
            <p className="section-label section-label--lavender" data-reveal>
              About
            </p>
            <h2 className="section-heading" style={{ marginBottom: 32 }} data-reveal>
              I build things,
              <br />
              then make them look right.
            </h2>

            <div ref={textRef}>
              {paragraphs.map((text, i) => (
                <p
                  key={i}
                  data-line
                  style={{ marginBottom: i < paragraphs.length - 1 ? 20 : 0 }}
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div ref={statsRef} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {stats.map((stat) => (
              <div key={stat.label} data-reveal>
                <StatTiltCard>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 64,
                    color: "var(--lavender)",
                    lineHeight: 1,
                    fontWeight: 400,
                  }}
                >
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "var(--rose)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginTop: 8,
                  }}
                >
                  {stat.label}
                </p>
                </StatTiltCard>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
            marginTop: 56,
          }}
          className="traits-grid"
          ref={traitsRef}
        >
          {traits.map((t) => (
            <div
              key={t.label}
              className="glass-card"
              data-reveal
              style={{ padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start" }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "rgba(196, 181, 253, 0.08)",
                  border: "1px solid rgba(196, 181, 253, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <t.Icon size={18} color="var(--lavender)" />
              </div>
              <div>
                <h3 style={{ marginBottom: 5 }}>{t.label}</h3>
                <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.7 }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .traits-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
