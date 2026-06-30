"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Computer Science Engineering Student",
  "Frontend Developer",
  "Aspiring Full Stack Developer",
  "AI-Powered Builder",
];

type Phase = "typing" | "holding" | "deleting" | "pause";

export function RoleCycler({ active = true }: { active?: boolean }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    if (!active) return;

    const currentRole = ROLES[roleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayText.length < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 55);
      } else {
        timer = setTimeout(() => setPhase("holding"), 0);
      }
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("deleting"), 1800);
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30);
      } else {
        timer = setTimeout(() => setPhase("pause"), 0);
      }
    } else if (phase === "pause") {
      timer = setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setPhase("typing");
      }, 400);
    }

    return () => clearTimeout(timer);
  }, [active, displayText, phase, roleIndex]);

  return (
    <p
      style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(24px, 3.5vw, 36px)",
        color: "var(--lavender)",
        textShadow: "0 0 30px rgba(196,181,253,0.3)",
        minHeight: "1.4em",
        marginBottom: 40,
      }}
    >
      {displayText}
      <span className="typewriter-cursor">|</span>
    </p>
  );
}
