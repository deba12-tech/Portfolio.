"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    id: "a",
    color: "var(--lavender)",
    size: 600,
    duration: 18,
    positions: [
      { x: "-10%", y: "-5%" },
      { x: "5%", y: "8%" },
      { x: "-3%", y: "12%" },
    ],
    style: { top: "-8%", left: "-5%" },
  },
  {
    id: "b",
    color: "var(--rose)",
    size: 600,
    duration: 24,
    positions: [
      { x: "0%", y: "0%" },
      { x: "-8%", y: "-6%" },
      { x: "6%", y: "-10%" },
    ],
    style: { bottom: "-10%", right: "-5%" },
  },
  {
    id: "c",
    color: "var(--peach)",
    size: 600,
    duration: 20,
    positions: [
      { x: "0%", y: "0%" },
      { x: "-12%", y: "8%" },
      { x: "8%", y: "-5%" },
    ],
    style: { top: "35%", right: "10%" },
  },
];

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          animate={{
            x: orb.positions.map((p) => p.x),
            y: orb.positions.map((p) => p.y),
          }}
          transition={{
            duration: orb.duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "mirror",
          }}
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            filter: "blur(120px)",
            opacity: 0.12,
            ...orb.style,
          }}
        />
      ))}

      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,181,253,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
