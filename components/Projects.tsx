"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GithubIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { ProjectTiltCard } from "@/components/cards/TiltCard";
import { featuredProjects } from "@/config/projects";
import { useScrollReveal } from "@/hooks/useScrollReveal";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const headerRef = useScrollReveal({ y: 60 });
  const gridRef = useRef<HTMLDivElement>(null);
  const githubMagnetic = useMagnetic<HTMLAnchorElement>();

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".project-card");
    if (!cards?.length) return;

    gsap.fromTo(
      cards,
      { y: 80, opacity: 0, rotateX: 8 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 78%",
        },
      },
    );
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={headerRef} style={{ marginBottom: 56 }}>
          <p className="section-label section-label--rose" data-reveal>
            Projects
          </p>
          <h2 className="section-heading" data-reveal>
            Things I have shipped.
          </h2>
          <p style={{ marginTop: 16, maxWidth: 480, color: "var(--text-muted)" }} data-reveal>
            All projects here were built and deployed in 2025. Real products, real URLs.
          </p>
        </div>

        <div
          ref={gridRef}
          style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}
          className="projects-grid"
        >
          {featuredProjects.map((project) => (
            <div key={project.slug} className="project-card">
              <ProjectTiltCard project={project} />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ marginTop: 40, textAlign: "center" }}
        >
          <motion.a
            href="https://github.com/deba12-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            style={{ fontSize: 14, gap: 8, display: "inline-flex", alignItems: "center", ...githubMagnetic.style }}
            ref={githubMagnetic.ref}
            onMouseEnter={githubMagnetic.onMouseEnter}
            onMouseMove={githubMagnetic.onMouseMove}
            onMouseLeave={githubMagnetic.onMouseLeave}
          >
            <GithubIcon size={15} />
            More on GitHub
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
