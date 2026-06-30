"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useMagnetic } from "@/components/cursor/CursorProvider";
import { siteConfig } from "@/config/site";
import { ContactHeading } from "@/components/contact/HelloCycler";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Contact() {
  const headerRef = useScrollReveal({ y: 60 });
  const cardRef = useScrollReveal({ y: 40, scale: 0.92 });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const submitMagnetic = useMagnetic<HTMLButtonElement>();
  const githubMagnetic = useMagnetic<HTMLAnchorElement>();
  const linkedinMagnetic = useMagnetic<HTMLAnchorElement>();
  const emailMagnetic = useMagnetic<HTMLAnchorElement>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={headerRef} style={{ marginBottom: 56, textAlign: "center" }}>
          <p className="section-label section-label--lavender" data-reveal>
            Contact
          </p>
          <div data-reveal>
            <ContactHeading />
          </div>
          <p
            style={{
              marginTop: 16,
              maxWidth: 420,
              marginLeft: "auto",
              marginRight: "auto",
              color: "var(--text-muted)",
            }}
            data-reveal
          >
            Open to internships, freelance projects, and interesting collaborations. I read every
            message.
          </p>
        </div>

        <div ref={cardRef} style={{ maxWidth: 560, margin: "0 auto" }} data-reveal>
          {submitted ? (
            <div className="glass-card" style={{ padding: 40, textAlign: "center" }}>
              <CheckCircle size={40} style={{ color: "var(--lavender)", margin: "0 auto 16px" }} />
              <h3 style={{ marginBottom: 8 }}>Message sent.</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>I will get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card" style={{ padding: "36px 32px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { label: "Name", key: "name", type: "text", placeholder: "Your name" },
                  { label: "Email", key: "email", type: "email", placeholder: "your@email.com" },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      className="mono-label"
                      style={{
                        display: "block",
                        marginBottom: 8,
                        fontSize: 11,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      value={formState[field.key as keyof typeof formState]}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, [field.key]: e.target.value }))
                      }
                      className="form-input"
                    />
                  </div>
                ))}

                <div>
                  <label
                    className="mono-label"
                    style={{
                      display: "block",
                      marginBottom: 8,
                      fontSize: 11,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="What's on your mind?"
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    className="form-input"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  className="btn-glass btn-glass--primary"
                  ref={submitMagnetic.ref}
                  style={{
                    ...submitMagnetic.style,
                    width: "100%",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontSize: 18,
                    padding: "14px 28px",
                    opacity: sending ? 0.6 : 1,
                  }}
                  onMouseEnter={(e) => {
                    submitMagnetic.onMouseEnter(e);
                    if (!sending) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "rgba(253, 164, 175, 0.08)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "rgba(253, 164, 175, 0.3)";
                    }
                  }}
                  onMouseMove={submitMagnetic.onMouseMove}
                  onMouseLeave={(e) => {
                    submitMagnetic.onMouseLeave();
                    (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-glass)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "rgba(196, 181, 253, 0.3)";
                  }}
                >
                  {sending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={14} />
                      Send message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 24,
              marginTop: 32,
            }}
          >
            <motion.a
              href={`mailto:${siteConfig.email}`}
              className="social-icon-link"
              aria-label="Email"
              ref={emailMagnetic.ref}
              style={emailMagnetic.style}
              onMouseEnter={emailMagnetic.onMouseEnter}
              onMouseMove={emailMagnetic.onMouseMove}
              onMouseLeave={emailMagnetic.onMouseLeave}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
            </motion.a>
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
              <GithubIcon size={20} />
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
              <LinkedinIcon size={20} />
            </motion.a>
          </div>

          {siteConfig.availability && (
            <p
              style={{
                textAlign: "center",
                marginTop: 24,
                fontSize: 13,
                color: "var(--text-muted)",
              }}
            >
              Open to internships and freelance work. Response time: under 24 hours.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
