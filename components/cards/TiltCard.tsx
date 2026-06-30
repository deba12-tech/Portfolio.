"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { isTouchDevice } from "@/lib/utils";
import type { Project } from "@/config/projects";

type TiltCardProps = {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  tiltStrength?: number;
  magnetic?: ReturnType<typeof useMagnetic>;
};

export function TiltCardWrapper({
  children,
  className = "",
  style,
  tiltStrength = 1,
  magnetic,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useReducedMotion();
  const touch = useRef(false);

  useEffect(() => {
    touch.current = isTouchDevice();
  }, []);

  const rotateX = useSpring(0, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    if (touch.current || reducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateX.set(((e.clientY - cy) / rect.height) * -15 * tiltStrength);
    rotateY.set(((e.clientX - cx) / rect.width) * 15 * tiltStrength);
    magnetic?.onMouseMove?.(e);
  };

  const handleLeave = () => {
    setHovering(false);
    rotateX.set(0);
    rotateY.set(0);
    magnetic?.onMouseLeave?.();
  };

  return (
    <motion.div
      ref={(node) => {
        cardRef.current = node;
        if (magnetic?.ref) {
          (magnetic.ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      }}
      className={`tilt-card ${className}`}
      onMouseEnter={(e) => {
        setHovering(true);
        magnetic?.onMouseEnter?.(e);
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: touch.current || reducedMotion ? undefined : 800,
        ...magnetic?.style,
        ...style,
      }}
    >
      <motion.div
        style={{
          rotateX: touch.current || reducedMotion ? 0 : rotateX,
          rotateY: touch.current || reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
          transition: "box-shadow 400ms var(--ease-cinematic), border-color 400ms var(--ease-cinematic)",
          borderColor: hovering ? "var(--border-lavender)" : "var(--border-glass)",
          boxShadow: hovering ? "var(--shadow-lift)" : "var(--shadow-glass)",
        }}
        className="glass-card tilt-card__inner"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ProjectTiltCard({ project }: { project: Project }) {
  const magnetic = useMagnetic<HTMLDivElement>();
  const demoMagnetic = useMagnetic<HTMLAnchorElement>();
  const githubMagnetic = useMagnetic<HTMLAnchorElement>();

  return (
    <TiltCardWrapper magnetic={magnetic} style={{ height: "100%" }}>
      <div
        className="tilt-layer tilt-layer--accent"
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--lavender), var(--rose))",
          filter: "blur(30px)",
          opacity: 0.25,
          transform: "translateZ(10px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="tilt-layer tilt-layer--bar"
        style={{
          height: 2,
          width: "100%",
          background: "linear-gradient(90deg, var(--lavender), var(--rose))",
          borderRadius: "20px 20px 0 0",
          marginBottom: 20,
          transform: "translateZ(0)",
        }}
      />

      <div className="tilt-layer tilt-layer--content" style={{ transform: "translateZ(20px)", flex: 1, display: "flex", flexDirection: "column" }}>
        <span
          className="mono-label"
          style={{
            display: "inline-block",
            marginBottom: 10,
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--rose)",
          }}
        >
          {project.category}
        </span>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 26,
            color: "var(--text-primary)",
            fontWeight: 400,
            lineHeight: 1.15,
            marginBottom: 12,
          }}
        >
          {project.name}
        </h3>
        <p style={{ fontSize: 14, color: "var(--text-body)", lineHeight: 1.7, flex: 1, marginBottom: 20 }}>
          {project.description}
        </p>
      </div>

      <div
        className="tilt-layer tilt-layer--tags"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20,
          transform: "translateZ(35px)",
        }}
      >
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">
            {t}
          </span>
        ))}
      </div>

      <div
        className="tilt-layer tilt-layer--cta"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginTop: "auto",
          transform: "translateZ(50px)",
        }}
      >
        <motion.a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          ref={githubMagnetic.ref}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "var(--text-muted)",
            textDecoration: "none",
            ...githubMagnetic.style,
          }}
          onMouseEnter={githubMagnetic.onMouseEnter}
          onMouseMove={githubMagnetic.onMouseMove}
          onMouseLeave={githubMagnetic.onMouseLeave}
        >
          <GithubIcon size={14} />
          Source
        </motion.a>
        {project.demoUrl && (
          <motion.a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass btn-glass--rose"
            ref={demoMagnetic.ref}
            style={{ padding: "6px 16px", fontSize: 13, ...demoMagnetic.style }}
            onMouseEnter={demoMagnetic.onMouseEnter}
            onMouseMove={demoMagnetic.onMouseMove}
            onMouseLeave={demoMagnetic.onMouseLeave}
          >
            Live Demo
            <ExternalLink size={12} />
          </motion.a>
        )}
      </div>
    </TiltCardWrapper>
  );
}

export function StatTiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const magnetic = useMagnetic<HTMLDivElement>();

  return (
    <TiltCardWrapper
      magnetic={magnetic}
      tiltStrength={0.5}
      className={className}
      style={{ flex: 1, minWidth: 140 }}
    >
      <div style={{ padding: "28px 24px", transform: "translateZ(20px)" }}>{children}</div>
    </TiltCardWrapper>
  );
}
