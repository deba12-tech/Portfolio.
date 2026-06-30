"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollReveal } from "@/hooks/useScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "B.Tech Computer Science Engineering",
    company: "Engineering College",
    period: "2023 — Present",
    description:
      "Studying core CS fundamentals while spending the parallel hours building real projects. The classroom gives theory. The keyboard gives context.",
    type: "education",
  },
  {
    title: "Independent Developer",
    company: "Self",
    period: "2025 — Present",
    description:
      "Designed, built, and deployed multiple full-stack products independently. This includes an AI code review platform, a Chrome extension, and several client web projects. All live. All shipped solo.",
    type: "work",
  },
  {
    title: "Frontend Developer",
    company: "Projects",
    period: "2025",
    description:
      "TypeScript, React, Next.js, FastAPI. Worked across the full stack, handled auth flows, database migrations, API design, and production deployment on Vercel.",
    type: "work",
  },
];

export function Experience() {
  const headerRef = useScrollReveal({ y: 60 });
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = timelineRef.current?.querySelectorAll(".timeline-item");
    const line = lineRef.current;
    if (!items?.length || !line) return;

    gsap.fromTo(
      line,
      { scaleY: 0, transformOrigin: "top center" },
      {
        scaleY: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 78%",
        },
      },
    );

    items.forEach((item, i) => {
      gsap.from(item, {
        x: i % 2 === 0 ? -60 : 60,
        opacity: 0,
        duration: 0.9,
        delay: i * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 78%",
        },
      });
    });
  }, []);

  return (
    <section id="experience" className="section">
      <div className="container">
        <div ref={headerRef} style={{ marginBottom: 56 }}>
          <p className="section-label section-label--rose" data-reveal>
            Background
          </p>
          <h2 className="section-heading" data-reveal>
            Where I have been.
          </h2>
        </div>

        <div ref={timelineRef} style={{ position: "relative", paddingLeft: 48 }}>
          <div
            ref={lineRef}
            style={{
              position: "absolute",
              left: 20,
              top: 0,
              bottom: 0,
              width: 1,
              background: "linear-gradient(to bottom, var(--lavender), var(--rose))",
              opacity: 0.35,
              transformOrigin: "top center",
            }}
            aria-hidden="true"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="timeline-item"
                style={{ display: "flex", gap: 32, alignItems: "flex-start" }}
              >
                <div style={{ flexShrink: 0, position: "relative", zIndex: 1, marginLeft: -48 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        exp.type === "work"
                          ? "rgba(196, 181, 253, 0.1)"
                          : "rgba(253, 164, 175, 0.08)",
                      border:
                        exp.type === "work"
                          ? "1px solid rgba(196, 181, 253, 0.25)"
                          : "1px solid rgba(253, 164, 175, 0.2)",
                    }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: exp.type === "work" ? "var(--lavender)" : "var(--rose)",
                      }}
                    />
                  </div>
                </div>

                <div className="glass-card" style={{ padding: 24, flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <div>
                      <h3>{exp.title}</h3>
                      <p style={{ fontSize: 14, color: "var(--lavender)", marginTop: 4 }}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="mono-label">{exp.period}</span>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 12, lineHeight: 1.7 }}>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
