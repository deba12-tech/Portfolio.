"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const GREETINGS = [
  { text: "hello", lang: "English" },
  { text: "नमस्ते", lang: "Hindi" },
  { text: "হ্যালো", lang: "Bengali" },
  { text: "bonjour", lang: "French" },
  { text: "hola", lang: "Spanish" },
  { text: "ciao", lang: "Italian" },
  { text: "olá", lang: "Portuguese" },
  { text: "hallo", lang: "German" },
  { text: "你好", lang: "Chinese" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "안녕하세요", lang: "Korean" },
  { text: "namaste", lang: "Hindi (Roman)" },
  { text: "nomoshkar", lang: "Bengali (Roman)" },
] as const;

const HOLD_MS = 3000;
const ease = [0.16, 1, 0.3, 1] as const;

export function HelloCycler() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (inView) setActive(true);
  }, [inView]);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % GREETINGS.length);
    }, HOLD_MS);
    return () => clearInterval(id);
  }, [active, reducedMotion]);

  const current = GREETINGS[reducedMotion ? 0 : index];

  return (
    <span ref={ref} className="hello-cycler" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={current.text}
          className="hello-cycler__word"
          initial={{ opacity: 0, filter: "blur(14px)", y: 12, scale: 0.96 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)", y: -10, scale: 0.98 }}
          transition={{ duration: 0.42, ease }}
          aria-label={`${current.lang}: ${current.text}`}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ContactHeading() {
  return (
    <h2 className="section-heading contact-heading">
      Say <HelloCycler />
      <span aria-hidden="true">.</span>
    </h2>
  );
}
