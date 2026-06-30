"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Cpu, Video, Globe } from "lucide-react";

const traits = [
  {
    icon: Code2,
    label: "Frontend first",
    desc: "TypeScript and React are home base. I care about the interface, the interaction, and the milliseconds.",
  },
  {
    icon: Cpu,
    label: "AI-curious",
    desc: "I build tools that use AI in practical ways, not for the label, but because it makes the product genuinely better.",
  },
  {
    icon: Globe,
    label: "Full-stack aware",
    desc: "FastAPI, SQLite, JWT auth, REST APIs. I understand the full picture even when the frontend is where I live.",
  },
  {
    icon: Video,
    label: "Visual thinker",
    desc: "Video editing shaped how I think about pacing, composition, and user attention. Good design and good editing share the same brain.",
  },
];

function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div>
            <FadeUp>
              <p
                className="text-xs font-medium tracking-widest uppercase mb-4"
                style={{ color: "var(--accent)" }}
              >
                About
              </p>
              <h2
                className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                I build things,
                <br />
                then make them{" "}
                <span className="gradient-text">look right.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}
              >
                I study Computer Science and spend most of my time writing code that ships.
                The projects on this page are not academic exercises. They are real tools with
                live deployments, real use cases, and the kind of detail work that comes from
                genuinely caring about the outcome.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}
              >
                My stack is TypeScript and React on the front end, Python and FastAPI when I need
                a backend, and whatever the problem actually calls for. I have shipped a Chrome
                extension, an AI-powered developer tool, and several client-facing web products.
                Each one taught me something the classroom did not.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}
              >
                Outside of code I edit video, which sounds unrelated but is not. Both disciplines
                reward the same thing: noticing when something is slightly off and fixing it before
                anyone else has to ask.
              </p>
            </FadeUp>

            <FadeUp delay={0.25}>
              <div className="mt-8 flex gap-6">
                <div>
                  <p
                    className="font-display text-3xl font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    2025
                  </p>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    All projects shipped this year
                  </p>
                </div>
                <div>
                  <p
                    className="font-display text-3xl font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    5+
                  </p>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    Live deployments
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Trait cards */}
          <div className="grid grid-cols-1 gap-4">
            {traits.map((trait, i) => (
              <FadeUp key={trait.label} delay={0.1 + i * 0.08}>
                <div
                  className="glass-card p-5 flex gap-4 items-start group"
                  data-cursor-hover
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300"
                    style={{
                      background: "rgba(79, 255, 176, 0.08)",
                      border: "1px solid rgba(79, 255, 176, 0.15)",
                    }}
                  >
                    <trait.icon
                      size={18}
                      style={{ color: "var(--accent)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-display font-semibold text-sm mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {trait.label}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {trait.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
