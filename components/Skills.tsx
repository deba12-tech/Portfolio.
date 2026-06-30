"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { useScrollReveal } from "@/hooks/useScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"],
  },
  {
    label: "Frameworks and Libraries",
    skills: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Recharts",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "REST APIs",
    ],
  },
  {
    label: "Tools and Platforms",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "VS Code",
      "Chrome Extensions",
      "SQLite",
      "PostgreSQL",
      "Supabase",
      "Video Editing",
      "PDF Generation",
      "OAuth 2.0",
      "Manifest V3",
    ],
  },
];

function Sparkle() {
  return (
    <svg
      className="skill-pill-sparkle"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      style={{ position: "absolute", top: -8, right: -4 }}
      aria-hidden="true"
    >
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" fill="var(--lavender)" opacity="0.9" />
      <path d="M18 14l0.8 2.8L21.6 18l-2.8 0.8L18 21.6l-0.8-2.8L14.4 18l2.8-0.8L18 14z" fill="var(--rose)" opacity="0.7" />
      <path d="M6 12l0.6 2.2L8.8 15l-2.2 0.6L6 18l-0.6-2.2L3.2 15l2.2-0.6L6 12z" fill="var(--peach)" opacity="0.8" />
    </svg>
  );
}

function SkillPill({ skill }: { skill: string }) {
  const magnetic = useMagnetic<HTMLSpanElement>(0.25);
  const [sparkle, setSparkle] = useState(false);

  return (
    <motion.span
      className="skill-pill"
      ref={magnetic.ref}
      style={{ position: "relative", ...magnetic.style }}
      onMouseEnter={(e) => {
        magnetic.onMouseEnter(e);
        setSparkle(true);
        setTimeout(() => setSparkle(false), 400);
      }}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
    >
      {skill}
      {sparkle && <Sparkle />}
    </motion.span>
  );
}

export function Skills() {
  const headerRef = useScrollReveal({ y: 60 });
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pills = gridRef.current?.querySelectorAll(".skill-pill");
    if (!pills?.length) return;

    pills.forEach((pill) => {
      const rx = gsap.utils.random(-40, 40);
      const ry = gsap.utils.random(20, 60);
      gsap.from(pill, {
        x: rx,
        y: ry,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 78%",
        },
      });
    });
  }, []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={headerRef} style={{ marginBottom: 56 }}>
          <p className="section-label section-label--lavender" data-reveal>
            Skills
          </p>
          <h2 className="section-heading" data-reveal>
            What I work with.
          </h2>
        </div>

        <div
          ref={gridRef}
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
          className="skills-grid"
        >
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-group-card glass-card" style={{ padding: 28 }}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--lavender)",
                  marginBottom: 20,
                }}
              >
                {group.label}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.skills.map((skill) => (
                  <SkillPill key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
