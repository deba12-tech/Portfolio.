"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type MotionStyle,
} from "framer-motion";

type CursorMode = "default" | "interactive" | "text";

type CursorContextValue = {
  setMode: (mode: CursorMode) => void;
};

const CursorContext = createContext<CursorContextValue>({
  setMode: () => {},
});

export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength = 0.35) {
  const ref = useRef<T>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });
  const { setMode } = useContext(CursorContext);

  const updateOffset = useCallback(
    (clientX: number, clientY: number) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((clientX - cx) * strength);
      y.set((clientY - cy) * strength);
    },
    [strength, x, y],
  );

  const onMouseEnter = useCallback(
    (e: React.MouseEvent) => {
      setMode("interactive");
      updateOffset(e.clientX, e.clientY);
    },
    [setMode, updateOffset],
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      updateOffset(e.clientX, e.clientY);
    },
    [updateOffset],
  );

  const onMouseLeave = useCallback(() => {
    setMode("default");
    x.set(0);
    y.set(0);
  }, [setMode, x, y]);

  return {
    ref: ref as RefObject<T>,
    style: { x: springX, y: springY } as MotionStyle,
    onMouseEnter,
    onMouseMove,
    onMouseLeave,
  };
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<CursorMode>("default");
  const [enabled, setEnabled] = useState(true);
  const dotRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const orbX = useSpring(mouseX, { stiffness: 90, damping: 16, mass: 0.9 });
  const orbY = useSpring(mouseY, { stiffness: 90, damping: 16, mass: 0.9 });

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!coarse && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor='interactive']")) {
        setMode("interactive");
      } else if (
        target.closest("p, h1, h2, h3, h4, span, label, li") &&
        !target.closest("a, button")
      ) {
        setMode("text");
      } else {
        setMode("default");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled, mouseX, mouseY]);

  const orbSize =
    mode === "interactive" ? 68 : mode === "text" ? 24 : 36;

  const orbBg =
    mode === "interactive"
      ? "rgba(253,164,175,0.15)"
      : mode === "text"
        ? "white"
        : "rgba(196,181,253,0.08)";

  const orbBorder =
    mode === "interactive"
      ? "rgba(253,164,175,0.2)"
      : mode === "text"
        ? "transparent"
        : "rgba(196,181,253,0.2)";

  return (
    <CursorContext.Provider value={{ setMode }}>
      {children}
      {enabled && (
        <>
          <div
            ref={dotRef}
            className="cursor-dot"
            aria-hidden="true"
            style={{ mixBlendMode: "difference" }}
          />
          <motion.div
            className="cursor-orb"
            aria-hidden="true"
            animate={{
              width: orbSize,
              height: orbSize,
              background: orbBg,
              borderColor: orbBorder,
            }}
            transition={{ duration: 0.25 }}
            style={{
              x: orbX,
              y: orbY,
              mixBlendMode: mode === "text" ? "difference" : "normal",
            }}
          />
        </>
      )}
    </CursorContext.Provider>
  );
}
