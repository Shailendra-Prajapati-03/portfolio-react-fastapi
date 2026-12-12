import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiAward, FiBriefcase, FiLayers } from "react-icons/fi";
import { timeline } from "../../data/content";
import Section from "../ui/Section";
import Tilt3D from "../ui/Tilt3D";

type FilterType = "all" | "experience" | "education";

const filterTabs: Array<{ id: FilterType; label: string; Icon: typeof FiLayers }> = [
  { id: "all", label: "All", Icon: FiLayers },
  { id: "experience", label: "Experience", Icon: FiBriefcase },
  { id: "education", label: "Education", Icon: FiAward },
];

const milestoneHighlights: Record<string, { year: string; chips: string[] }> = {
  "Data Analyst & AI Automation Developer": {
    year: "July 2026 — Present",
    chips: ["Data Cleaning", "Lead Scraping", "Validation", "WhatsApp Marketing", "AI Automation"],
  },
  "Python & AI Automation Developer": {
    year: "2025 — 2026",
    chips: ["n8n", "Apify", "Django", "AI Dashboards", "QA Testing"],
  },
  "Full Stack Developer (Course)": {
    year: "2025",
    chips: ["React", "Python", "Django", "SQL", "REST APIs"],
  },
  "B.Com": {
    year: "2018 — 2021",
    chips: ["University of Mumbai", "Commerce", "6.49 CGPA"],
  },
  "Higher Secondary (12th)": {
    year: "2016 — 2018",
    chips: ["HSC", "60%", "Mumbai"],
  },
};

function getTotalExperienceLabel(): string {
  const start = new Date(2025, 4, 1); // May 2025
  const now = new Date();
  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ") || "1+ yr";
}

export default function Qualification() {
  const [filter, setFilter] = useState<FilterType>("all");
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const filteredItems =
    filter === "all"
      ? timeline
      : timeline.filter((item) => item.type === filter);

  return (
    <Section
      id="qualification"
      eyebrow="My journey"
      title="Education & Experience"
      subtitle="The milestones that shaped my path as a developer."
    >
      {/* Total Experience Badge + Filter Tabs */}
      <div className="mb-10 flex flex-col items-center gap-4">
        <div className="glass inline-flex items-center gap-2 rounded-full border border-brand-500/25 px-4 py-1.5 text-xs font-semibold shadow-soft sm:text-sm">
          <FiBriefcase size={14} className="text-brand-500" />
          <span className="text-muted">Total Experience:</span>
          <span className="text-gradient font-bold">{getTotalExperienceLabel()}</span>
        </div>

        <div className="glass inline-flex items-center gap-1 rounded-full p-1 shadow-soft">
          {filterTabs.map(({ id, label, Icon }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? "text-white" : "text-muted hover:text-[rgb(var(--fg))]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="qual-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-accent shadow-glow"
                  />
                )}
                <Icon size={14} className="relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={listRef} className="relative mx-auto max-w-3xl">
        {/* Static track line */}
        <div
          className="absolute left-4 top-0 h-full w-px sm:left-1/2 sm:-translate-x-1/2"
          style={{ background: "rgb(var(--border))" }}
        />

        {/* Scroll-animated gradient progress line */}
        <motion.div
          aria-hidden
          style={{ scaleY: lineScaleY }}
          className="absolute left-4 top-0 h-full w-[2px] origin-top rounded-full bg-gradient-to-b from-brand-500 via-brand-400 to-accent shadow-glow sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => {
              const left = i % 2 === 0;
              const NodeIcon = item.type === "experience" ? FiBriefcase : FiAward;
              const isCurrent = item.period.toLowerCase().includes("present");

              return (
                <motion.div
                  key={`${item.title}-${item.period}`}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <div style={{ perspective: 1000 }}>
                    <motion.div
                      initial={{ opacity: 0, y: 24, rotateX: -16 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.55,
                        delay: i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`relative flex items-start gap-6 pl-12 sm:pl-0 ${
                        left ? "sm:flex-row" : "sm:flex-row-reverse"
                      }`}
                    >
                      {/* Node with 3D hover spin */}
                      <div className="absolute left-4 top-1 -translate-x-1/2 sm:left-1/2">
                        <motion.div
                          whileHover={{ scale: 1.18, rotateY: 180 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className={`relative grid h-8 w-8 place-items-center rounded-full border-2 bg-[rgb(var(--bg))] shadow-glow ${
                            isCurrent
                              ? "border-emerald-500 text-emerald-500"
                              : "border-brand-500 text-brand-500"
                          }`}
                        >
                          {isCurrent && (
                            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/35" />
                          )}
                          <NodeIcon size={15} className="relative z-10" />
                        </motion.div>
                      </div>

                      {/* Card with 3D pop-out depth */}
                      <div className="w-full sm:w-1/2">
                        <Tilt3D
                          maxTilt={9}
                          scale={1.02}
                          className={`rounded-2xl ${left ? "sm:mr-10" : "sm:ml-10"}`}
                        >
                          <div
                            style={{ transformStyle: "preserve-3d" }}
                            className="rounded-2xl border surface p-5 text-left shadow-soft transition-[box-shadow,border-color] duration-300 ease-out hover:border-brand-400/60 hover:shadow-card"
                          >
                            <div
                              style={{ transform: "translateZ(26px)" }}
                              className="flex flex-wrap items-center justify-start gap-2"
                            >
                              <span className="inline-block rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-500">
                                {item.period}
                              </span>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[0.7rem] font-semibold text-emerald-500">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                  Current
                                </span>
                              )}
                            </div>

                            <h3
                              style={{ transform: "translateZ(18px)" }}
                              className="mt-3 font-display text-base font-semibold leading-snug"
                            >
                              {item.title}
                            </h3>
                            <p
                              style={{ transform: "translateZ(12px)" }}
                              className="mt-0.5 text-sm font-medium text-muted"
                            >
                              {item.subtitle}
                            </p>
                            {item.detail && (
                              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                                {item.detail}
                              </p>
                            )}
                          </div>
                        </Tilt3D>
                      </div>
                      {/* Opposite side: Connected Year + Tech Highlights aligned with node */}
                      <div
                        className={`hidden sm:flex sm:w-1/2 sm:items-start sm:pt-2.5 ${
                          left
                            ? "sm:flex-row sm:justify-start sm:text-left"
                            : "sm:flex-row-reverse sm:justify-start sm:text-right"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`mt-3.5 h-px w-8 shrink-0 ${
                            left
                              ? "mr-3 bg-gradient-to-r from-brand-500/70 to-transparent"
                              : "ml-3 bg-gradient-to-l from-brand-500/70 to-transparent"
                          }`}
                        />
                        <div>
                          <p className="font-display text-2xl font-bold leading-none tracking-tight text-gradient opacity-90">
                            {milestoneHighlights[item.title]?.year ?? item.period}
                          </p>
                          <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-widest text-muted">
                            {item.type}
                          </p>
                          {milestoneHighlights[item.title]?.chips && (
                            <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-muted">
                              {milestoneHighlights[item.title].chips.join(" · ")}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
