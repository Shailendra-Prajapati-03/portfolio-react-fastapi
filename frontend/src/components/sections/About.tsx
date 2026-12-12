import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiMail,
  FiUser,
  FiCalendar,
  FiRefreshCw,
  FiCopy,
  FiCheck,
  FiCpu,
  FiLayers,
  FiZap,
  FiClock,
  FiExternalLink,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { profile } from "../../data/content";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";

interface FactItem {
  id: string;
  icon: IconType;
  label: string;
  value: string;
  backTitle: string;
  backSubtitle: string;
}

const facts: FactItem[] = [
  {
    id: "name",
    icon: FiUser,
    label: "Name",
    value: profile.name,
    backTitle: "@shailendra-prajapati-03",
    backSubtitle: "Available for full-time & freelance",
  },
  {
    id: "age",
    icon: FiCalendar,
    label: "Age",
    value: `${profile.age} years`,
    backTitle: "1.5+ Years Experience",
    backSubtitle: "Python · Automation · Full-Stack",
  },
  {
    id: "location",
    icon: FiMapPin,
    label: "Location",
    value: "Mumbai, Maharashtra",
    backTitle: "IST (UTC+5:30)",
    backSubtitle: "Mumbai, Maharashtra, India",
  },
  {
    id: "email",
    icon: FiMail,
    label: "Email",
    value: profile.email,
    backTitle: "Quick Connect",
    backSubtitle: "Usually replies within 24 hrs",
  },
];

const highlights = [
  { icon: FiZap, title: "Automation First", desc: "n8n workflows & Apify scraping pipelines" },
  { icon: FiLayers, title: "Full-Stack APIs", desc: "Django, DRF, FastAPI & PostgreSQL" },
  { icon: FiCpu, title: "AI-Assisted UI", desc: "React, TypeScript & interactive dashboards" },
];

function getIstTime(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

export default function About() {
  const [bioFlipped, setBioFlipped] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istTime, setIstTime] = useState<string>(getIstTime);

  useEffect(() => {
    const id = setInterval(() => setIstTime(getIstTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setCardFlipped = (id: string, state: boolean) => {
    setFlippedCards((prev) => ({ ...prev, [id]: state }));
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <Section
      id="about"
      eyebrow="Get to know me"
      title="About Me"
      subtitle="A short introduction to who I am and what drives my work."
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 lg:items-stretch">
        {/* Left: 3D Flip Bio Card */}
        <Reveal className="h-full min-h-[320px]">
          <div className="h-full" style={{ perspective: 1200 }}>
            <motion.div
              animate={{ rotateY: bioFlipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              {/* Front Face */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="glass relative h-full overflow-hidden rounded-3xl p-1 shadow-card"
              >
                <div className="flex h-full flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-brand-500/10 to-accent/10 p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-lg font-semibold leading-snug sm:text-xl">
                        I'm <span className="text-gradient">{profile.name}</span>, a
                        Data Analyst &amp; AI Automation Developer.
                      </p>
                      <button
                        type="button"
                        onClick={() => setBioFlipped(true)}
                        aria-label="Flip card for quick snapshot"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border surface px-3 py-1.5 text-xs font-medium text-muted shadow-soft transition-colors hover:border-brand-500 hover:text-brand-500"
                      >
                        <FiRefreshCw size={12} />
                        <span>Flip</span>
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {profile.bio}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      I have a high level of experience in web design and development,
                      consistently producing quality work that balances aesthetics,
                      performance, and maintainability.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <a href="#contact" className="btn-primary">
                      Let's work together
                    </a>
                    <span className="text-xs text-muted">
                      Click Flip for core focus →
                    </span>
                  </div>
                </div>
              </div>

              {/* Back Face */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="glass absolute inset-0 h-full overflow-hidden rounded-3xl p-1 shadow-card"
              >
                <div className="flex h-full flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-accent/10 to-brand-500/15 p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-500">
                        Developer Snapshot
                      </span>
                      <button
                        type="button"
                        onClick={() => setBioFlipped(false)}
                        aria-label="Flip back to bio"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border surface px-3 py-1.5 text-xs font-medium text-muted shadow-soft transition-colors hover:border-brand-500 hover:text-brand-500"
                      >
                        <FiRefreshCw size={12} />
                        <span>Back</span>
                      </button>
                    </div>

                    <div className="mt-5 space-y-3">
                      {highlights.map((h) => (
                        <div
                          key={h.title}
                          className="flex items-start gap-3 rounded-2xl border surface p-3.5 shadow-soft"
                        >
                          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-500">
                            <h.icon size={17} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{h.title}</p>
                            <p className="text-xs text-muted">{h.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-muted">
                    Open for full-time roles, automation consulting & freelance builds.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Right: 4 Interactive 3D Mini-Flip Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-fr">
          {facts.map((f, i) => {
            const isFlipped = !!flippedCards[f.id];
            return (
              <Reveal key={f.id} delay={i * 0.08} className="min-h-[156px]">
                <div
                  className="h-full cursor-pointer"
                  style={{ perspective: 1000 }}
                  onMouseEnter={() => setCardFlipped(f.id, true)}
                  onMouseLeave={() => setCardFlipped(f.id, false)}
                  onClick={() => toggleCard(f.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCard(f.id);
                    }
                  }}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative h-full w-full"
                  >
                    {/* Front Face */}
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className="flex h-full flex-col justify-between rounded-2xl border surface p-5 shadow-soft transition-colors hover:border-brand-400/60"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                          <f.icon size={18} />
                        </div>
                        <span className="text-[0.65rem] font-medium uppercase tracking-wider text-muted opacity-70">
                          Hover / Tap
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="text-[0.7rem] uppercase tracking-wider text-muted">
                          {f.label}
                        </p>
                        <p className="mt-1 text-sm font-medium [overflow-wrap:anywhere]">
                          {f.value}
                        </p>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                      className="glass absolute inset-0 flex h-full flex-col justify-between rounded-2xl border border-brand-500/40 bg-gradient-to-br from-brand-500/15 to-accent/15 p-5 shadow-glow"
                    >
                      {f.id === "location" ? (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500">
                              <FiClock size={14} /> Live Mumbai Time
                            </span>
                          </div>
                          <div>
                            <p className="font-display text-lg font-bold tabular-nums text-gradient">
                              {istTime}
                            </p>
                            <p className="mt-0.5 text-xs text-muted">
                              {f.backTitle} · {f.backSubtitle}
                            </p>
                          </div>
                        </>
                      ) : f.id === "email" ? (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-brand-500">
                              {f.backTitle}
                            </span>
                            <span className="text-[0.68rem] text-muted">24h reply</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white shadow-soft transition-transform active:scale-95"
                            >
                              {copiedEmail ? (
                                <>
                                  <FiCheck size={12} /> Copied!
                                </>
                              ) : (
                                <>
                                  <FiCopy size={12} /> Copy Email
                                </>
                              )}
                            </button>
                            <a
                              href={`mailto:${profile.email}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-xl border surface px-3 py-1.5 text-xs font-semibold transition-colors hover:border-brand-500 hover:text-brand-500"
                            >
                              <FiExternalLink size={12} /> Mail
                            </a>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-[0.68rem] uppercase tracking-wider text-brand-500 font-semibold">
                              {f.label}
                            </span>
                            {f.id === "name" && (
                              <span className="inline-flex items-center gap-1 text-[0.68rem] font-medium text-emerald-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Active
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-gradient">
                              {f.backTitle}
                            </p>
                            <p className="mt-1 text-xs text-muted">
                              {f.backSubtitle}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
