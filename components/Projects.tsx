"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { featuredProjects, type Project } from "@/config/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card p-6 flex flex-col group cursor-default"
      style={{
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "transform 0.3s ease, border-color 0.3s ease, background 0.3s ease",
      }}
      data-cursor-hover
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="tag mb-3 inline-block">{project.category}</span>
          <h3
            className="font-display text-xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {project.name}
          </h3>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(79, 255, 176, 0.3)";
              el.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "var(--border)";
              el.style.color = "var(--text-muted)";
            }}
            aria-label={`${project.name} GitHub`}
          >
            <Github size={14} />
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: "rgba(79, 255, 176, 0.1)",
                border: "1px solid rgba(79, 255, 176, 0.2)",
                color: "var(--accent)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(79, 255, 176, 0.18)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(79, 255, 176, 0.1)";
              }}
              aria-label={`${project.name} live demo`}
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed flex-1 mb-5"
        style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}
      >
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5 rounded-md font-mono"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              color: "var(--text-muted)",
              border: "1px solid var(--border)",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Demo link row */}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center gap-2 text-sm font-medium transition-all duration-200 group/link w-fit"
          style={{ color: "var(--accent)" }}
        >
          <span>View live</span>
          <ExternalLink
            size={13}
            className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      )}
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p
            className="text-xs font-medium tracking-widest uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Projects
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Things I have{" "}
            <span className="gradient-text">shipped.</span>
          </h2>
          <p
            className="mt-4 max-w-lg text-base"
            style={{ color: "var(--text-muted)" }}
          >
            All projects here were built and deployed in 2025. Real products, real URLs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/deba12-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)";
            }}
          >
            <Github size={15} />
            More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
