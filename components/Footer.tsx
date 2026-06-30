"use client";

import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { siteConfig } from "@/config/site";

export function Footer() {
  const githubMagnetic = useMagnetic<HTMLAnchorElement>();
  const linkedinMagnetic = useMagnetic<HTMLAnchorElement>();

  return (
    <footer
      style={{
        padding: "var(--space-md) 0",
        borderTop: "1px solid var(--border-glass)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <p className="mono-label" style={{ fontSize: 12, color: "var(--text-muted)" }}>
          Debangan Roy{" "}
          <span className="footer-heart" aria-hidden="true">
            ♥
          </span>{" "}
          Built in 2025.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <motion.a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="GitHub"
            ref={githubMagnetic.ref}
            style={githubMagnetic.style}
            onMouseEnter={githubMagnetic.onMouseEnter}
            onMouseMove={githubMagnetic.onMouseMove}
            onMouseLeave={githubMagnetic.onMouseLeave}
          >
            <GithubIcon size={17} />
          </motion.a>
          <motion.a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="LinkedIn"
            ref={linkedinMagnetic.ref}
            style={linkedinMagnetic.style}
            onMouseEnter={linkedinMagnetic.onMouseEnter}
            onMouseMove={linkedinMagnetic.onMouseMove}
            onMouseLeave={linkedinMagnetic.onMouseLeave}
          >
            <LinkedinIcon size={17} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
