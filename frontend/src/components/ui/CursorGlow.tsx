import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Ambient GPU-accelerated 3D cursor spotlight aura across the viewport.
 */
export default function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(-500);
  const rawY = useMotionValue(-500);

  const x = useSpring(rawX, { stiffness: 180, damping: 28 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28 });

  useEffect(() => {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 180);
      rawY.set(e.clientY - 180);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [prefersReduced, rawX, rawY]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),rgba(6,182,212,0.06)_45%,transparent_70%)] blur-xl md:block"
    />
  );
}
