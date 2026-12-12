import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiRotateCcw, FiAward, FiZap } from "react-icons/fi";
import { FaBug } from "react-icons/fa";
import type { IconType } from "react-icons";
import { skillGroups } from "../../data/content";

interface Orb {
  id: number;
  name: string;
  Icon: IconType;
  isBug: boolean;
  x: number; // percentage 8..92
  y: number; // px from top
  speed: number; // px per frame (60fps normalized)
  drift: number;
}

interface PopText {
  id: number;
  x: number;
  y: number;
  text: string;
  isBug: boolean;
}

const GAME_DURATION = 30;
const BEST_SCORE_KEY = "portfolio_skill_game_best";

export default function SkillCatchGame() {
  const allSkills = useMemo(
    () =>
      skillGroups.flatMap((g) =>
        g.skills.map((s) => ({ name: s.name, Icon: s.icon }))
      ),
    []
  );

  const [status, setStatus] = useState<"idle" | "playing" | "over">("idle");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [caught, setCaught] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || "0");
    } catch {
      return 0;
    }
  });
  const [orbs, setOrbs] = useState<Orb[]>([]);
  const [pops, setPops] = useState<PopText[]>([]);

  const arenaRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setCombo(1);
    setCaught(0);
    setTimeLeft(GAME_DURATION);
    setOrbs([]);
    setPops([]);
    setStatus("playing");
  };

  // Countdown timer
  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setStatus("over");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [status]);

  // Save best score when game ends
  useEffect(() => {
    if (status !== "over") return;
    setBestScore((prev) => {
      const next = Math.max(prev, scoreRef.current);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, [status]);

  // Spawn orbs + 60fps falling animation
  useEffect(() => {
    if (status !== "playing") return;

    const spawnOrb = () => {
      const isBug = Math.random() < 0.24;
      const skill = allSkills[Math.floor(Math.random() * allSkills.length)];
      const orb: Orb = {
        id: nextIdRef.current++,
        name: isBug ? "Bug!" : skill.name,
        Icon: isBug ? FaBug : skill.Icon,
        isBug,
        x: 10 + Math.random() * 80,
        y: -36,
        speed: 1.7 + Math.random() * 1.9,
        drift: (Math.random() - 0.5) * 0.22,
      };
      setOrbs((prev) => [...prev.slice(-14), orb]);
    };

    spawnOrb();
    const spawner = setInterval(spawnOrb, 650);

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      const arenaHeight = arenaRef.current?.clientHeight ?? 380;

      setOrbs((prev) =>
        prev
          .map((o) => ({
            ...o,
            y: o.y + o.speed * dt,
            x: Math.max(8, Math.min(92, o.x + o.drift * dt)),
          }))
          .filter((o) => o.y < arenaHeight + 40)
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      clearInterval(spawner);
      cancelAnimationFrame(rafId);
    };
  }, [status, allSkills]);

  const handleCatch = (orb: Orb) => {
    if (status !== "playing") return;

    setOrbs((prev) => prev.filter((o) => o.id !== orb.id));

    const popId = nextIdRef.current++;
    if (orb.isBug) {
      scoreRef.current = Math.max(0, scoreRef.current - 15);
      setScore(scoreRef.current);
      setCombo(1);
      setPops((prev) => [
        ...prev.slice(-6),
        { id: popId, x: orb.x, y: orb.y, text: "-15 Bug!", isBug: true },
      ]);
    } else {
      const points = 10 * combo;
      scoreRef.current += points;
      setScore(scoreRef.current);
      setCaught((c) => c + 1);
      setCombo((c) => Math.min(c + 1, 5));
      setPops((prev) => [
        ...prev.slice(-6),
        { id: popId, x: orb.x, y: orb.y, text: `+${points}`, isBug: false },
      ]);
    }

    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 700);
  };

  const rank =
    score >= 350
      ? "10x Full-Stack Wizard"
      : score >= 180
        ? "Automation Pro"
        : "Rising Developer";

  return (
    <div className="glass relative overflow-hidden rounded-3xl border border-brand-500/20 shadow-card">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-500/15 bg-brand-500/5 px-5 py-3.5">
        <div className="flex items-center gap-4 text-sm font-semibold">
          <span>
            Score:{" "}
            <span className="font-display text-base text-brand-500 tabular-nums">
              {score}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-500/15 px-2.5 py-0.5 text-xs text-brand-500">
            <FiZap size={12} /> {combo}x Combo
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted sm:text-sm">
            <FiAward className="text-amber-500" /> Best:{" "}
            <span className="tabular-nums text-[rgb(var(--fg))]">{bestScore}</span>
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold tabular-nums ${
              timeLeft <= 7 && status === "playing"
                ? "bg-rose-500/20 text-rose-500"
                : "bg-brand-500/10 text-brand-500"
            }`}
          >
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* Play Arena */}
      <div
        ref={arenaRef}
        className="relative h-[370px] w-full overflow-hidden bg-gradient-to-b from-brand-500/5 via-transparent to-accent/10 select-none"
      >
        {/* Falling Orbs */}
        {orbs.map((orb) => (
          <button
            key={orb.id}
            type="button"
            onPointerDown={() => handleCatch(orb)}
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}px`,
              transform: "translate(-50%, -50%)",
            }}
            className={`absolute flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-card backdrop-blur-md transition-transform active:scale-90 ${
              orb.isBug
                ? "border-rose-500/50 bg-rose-500/15 text-rose-500 hover:bg-rose-500/25"
                : "surface border-brand-400/40 hover:scale-105 hover:border-brand-500"
            }`}
          >
            <orb.Icon
              size={15}
              className={orb.isBug ? "text-rose-500" : "text-brand-500"}
            />
            <span className="whitespace-nowrap">{orb.name}</span>
          </button>
        ))}

        {/* Floating Score Pops */}
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, y: 0, scale: 0.9 }}
              animate={{ opacity: 0, y: -28, scale: 1.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65 }}
              style={{
                left: `${p.x}%`,
                top: `${p.y}px`,
                transform: "translate(-50%, -50%)",
              }}
              className={`pointer-events-none absolute font-display text-sm font-bold ${
                p.isBug ? "text-rose-500" : "text-emerald-500"
              }`}
            >
              {p.text}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Start / Game Over Overlay */}
        {status !== "playing" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[rgb(var(--bg))]/75 p-6 text-center backdrop-blur-sm">
            {status === "idle" ? (
              <>
                <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-500">
                  30-Second Arcade Challenge
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  Catch the Tech Stack!
                </h3>
                <p className="mt-2 max-w-md text-sm text-muted">
                  Click falling tech skills to build combos (+10 to +50 pts).
                  Avoid the red <span className="font-semibold text-rose-500">Bug</span> orbs (-15 pts)!
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="btn-primary mt-6"
                >
                  <FiPlay /> Start Game
                </button>
              </>
            ) : (
              <>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-500">
                  {rank}
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold text-gradient">
                  Score: {score}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  You caught <span className="font-semibold text-[rgb(var(--fg))]">{caught}</span>{" "}
                  technologies in 30 seconds!
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="btn-primary mt-6"
                >
                  <FiRotateCcw /> Play Again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
