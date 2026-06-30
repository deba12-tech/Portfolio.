"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "dr-preloader-seen";

type PreloaderProps = {
  onComplete: () => void;
};

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"init" | "logo" | "line" | "exit" | "done">("init");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (seen) {
      setVisible(false);
      onComplete();
      return;
    }

    setPhase("logo");
    const t1 = setTimeout(() => setPhase("line"), 1100);
    const t2 = setTimeout(() => setPhase("exit"), 1600);
    const t3 = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
      setPhase("done");
      onComplete();
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          animate={phase === "exit" ? { y: "-100vh" } : { y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "var(--bg-base)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <motion.span
            initial={{ scale: 0.7, opacity: 0, filter: "blur(20px)" }}
            animate={
              phase === "init"
                ? { scale: 0.7, opacity: 0, filter: "blur(20px)" }
                : { scale: 1, opacity: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 140,
              color: "var(--lavender)",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            DR
          </motion.span>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === "line" || phase === "exit"
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              right: 0,
              height: 1,
              background: "var(--lavender)",
              transformOrigin: "left center",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
