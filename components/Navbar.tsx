"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const magnetic = useMagnetic<HTMLAnchorElement>();
  return (
    <motion.a
      href={href}
      className={`nav-link${active ? " active" : ""}`}
      ref={magnetic.ref}
      style={magnetic.style}
      onMouseEnter={magnetic.onMouseEnter}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
    >
      {label}
    </motion.a>
  );
}

function MagneticSocial({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const magnetic = useMagnetic<HTMLAnchorElement>();
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon-link"
      aria-label={label}
      ref={magnetic.ref}
      style={magnetic.style}
      onMouseEnter={magnetic.onMouseEnter}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
    >
      {children}
    </motion.a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const hireMagnetic = useMagnetic<HTMLAnchorElement>();
  const logoMagnetic = useMagnetic<HTMLAnchorElement>();

  useEffect(() => {
    const sectionIds = ["about", "projects", "skills", "experience", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "16px 0",
          transition: "background 400ms var(--ease-cinematic), backdrop-filter 400ms var(--ease-cinematic), border-color 400ms var(--ease-cinematic)",
          background: scrolled ? "rgba(14, 11, 26, 0.75)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border-glass)" : "1px solid transparent",
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 0,
            paddingBottom: 0,
          }}
        >
          <motion.a
            href="#hero"
            style={{ textDecoration: "none", ...logoMagnetic.style }}
            ref={logoMagnetic.ref}
            onMouseEnter={logoMagnetic.onMouseEnter}
            onMouseMove={logoMagnetic.onMouseMove}
            onMouseLeave={logoMagnetic.onMouseLeave}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                color: "var(--lavender)",
                letterSpacing: "0.05em",
              }}
            >
              DR
            </span>
          </motion.a>

          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={active === link.href.slice(1)}
              />
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }} className="desktop-nav">
            <MagneticSocial href={siteConfig.github} label="GitHub">
              <GithubIcon size={18} />
            </MagneticSocial>
            <MagneticSocial href={siteConfig.linkedin} label="LinkedIn">
              <LinkedinIcon size={18} />
            </MagneticSocial>
            <motion.a
              href="#contact"
              className="btn-glass btn-glass--primary"
              style={{ padding: "8px 18px", fontSize: 13, ...hireMagnetic.style }}
              ref={hireMagnetic.ref}
              onMouseEnter={hireMagnetic.onMouseEnter}
              onMouseMove={hireMagnetic.onMouseMove}
              onMouseLeave={hireMagnetic.onMouseLeave}
            >
              Hire me
            </motion.a>
          </div>

          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "none",
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 1.5,
                  background: "var(--text-primary)",
                  borderRadius: 2,
                  transition: "transform 0.3s, opacity 0.3s",
                  transform: menuOpen
                    ? i === 0
                      ? "rotate(45deg) translate(4.5px, 4.5px)"
                      : i === 2
                        ? "rotate(-45deg) translate(4.5px, -4.5px)"
                        : "none"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="mobile-menu-link"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="mobile-menu-link"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + navLinks.length * 0.06, duration: 0.4 }}
              style={{ color: "var(--lavender)" }}
            >
              Get in touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
