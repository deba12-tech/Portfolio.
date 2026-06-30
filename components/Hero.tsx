"use client";

import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { RoleCycler } from "@/components/hero/RoleCycler";
import { HeroRobotScene } from "@/components/blocks/interactive-3d-robot";
import { siteConfig } from "@/config/site";

const name = "Debangan Roy";
const letters = name.split("");

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ ready = true }: { ready?: boolean }) {
  const ctaPrimary = useMagnetic<HTMLAnchorElement>();
  const ctaGithub = useMagnetic<HTMLAnchorElement>();
  const ctaLinkedin = useMagnetic<HTMLAnchorElement>();

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <HeroRobotScene ready={ready} />

      <div
        className="container"
        style={{ position: "relative", zIndex: 10, paddingTop: 100, paddingBottom: 120 }}
      >
        <motion.p
          className="section-label section-label--rose"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease, delay: ready ? 0 : 0 }}
          style={{ marginBottom: 24 }}
        >
          Computer Science Engineering Student
        </motion.p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(64px, 10vw, 108px)",
            color: "var(--text-primary)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: 24,
          }}
        >
          {letters.map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
              animate={
                ready
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 60, filter: "blur(8px)" }
              }
              transition={{
                duration: 0.7,
                ease,
                delay: ready ? 0.15 + i * 0.03 : 0,
              }}
              style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : undefined }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: ready ? 0.6 : 0 }}
        >
          <RoleCycler active={ready} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: ready ? 0.75 : 0, ease }}
          style={{
            maxWidth: 520,
            color: "var(--text-muted)",
            marginBottom: 40,
            marginTop: -24,
          }}
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: ready ? 0.9 : 0, ease }}
          style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}
        >
          <motion.a
            href="#contact"
            className="btn-glass btn-glass--primary"
            ref={ctaPrimary.ref}
            style={ctaPrimary.style}
            onMouseEnter={ctaPrimary.onMouseEnter}
            onMouseMove={ctaPrimary.onMouseMove}
            onMouseLeave={ctaPrimary.onMouseLeave}
          >
            {siteConfig.ctaLabel}
          </motion.a>
          <motion.a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass btn-glass--secondary"
            ref={ctaGithub.ref}
            style={ctaGithub.style}
            onMouseEnter={ctaGithub.onMouseEnter}
            onMouseMove={ctaGithub.onMouseMove}
            onMouseLeave={ctaGithub.onMouseLeave}
          >
            <GithubIcon size={16} />
            GitHub
          </motion.a>
          <motion.a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass btn-glass--secondary"
            ref={ctaLinkedin.ref}
            style={ctaLinkedin.style}
            onMouseEnter={ctaLinkedin.onMouseEnter}
            onMouseMove={ctaLinkedin.onMouseMove}
            onMouseLeave={ctaLinkedin.onMouseLeave}
          >
            <LinkedinIcon size={16} />
            LinkedIn
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
