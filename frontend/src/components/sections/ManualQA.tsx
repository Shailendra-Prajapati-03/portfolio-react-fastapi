import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiCheck,
  FiGlobe,
  FiTool,
  FiExternalLink,
  FiRefreshCw,
  FiShield,
} from "react-icons/fi";
import { qaExperience } from "../../data/content";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";

/** Subsection label with a small brand-tinted icon (matches the card style). */
function GroupLabel({
  icon: Icon,
  children,
}: {
  icon: typeof FiGlobe;
  children: React.ReactNode;
}) {
  return (
    <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
      <Icon className="text-brand-500" size={14} />
      {children}
    </h4>
  );
}

const sampleBugs = [
  {
    id: "QA-104",
    title: "Form submission allowed duplicate lead entries on slow network",
    severity: "High",
    status: "Verified Fixed",
    env: "Chrome · Mobile · Production",
  },
  {
    id: "QA-112",
    title: "Responsive table overflow on 375px viewport in ticket dashboard",
    severity: "Medium",
    status: "Verified Fixed",
    env: "Safari · Edge · Responsive",
  },
  {
    id: "QA-119",
    title: "API 422 validation error message not surfaced to UI toast",
    severity: "Medium",
    status: "Verified Fixed",
    env: "REST API · Postman · Chrome",
  },
];

export default function ManualQA() {
  const qa = qaExperience;
  const [flipped, setFlipped] = useState(false);

  return (
    <Section
      id="qa"
      eyebrow="Quality Assurance"
      title="Manual QA Testing Experience"
      subtitle="Hands-on experience testing real-world web applications by identifying bugs, validating workflows, improving usability, and ensuring software quality."
    >
      <Reveal>
        <div style={{ perspective: 1400 }}>
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full"
          >
            {/* FRONT FACE */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="rounded-3xl bg-gradient-to-br from-brand-500/25 via-transparent to-accent/25 p-[1.5px] shadow-soft transition-all duration-300 hover:from-brand-500/60 hover:via-indigo-400/40 hover:to-accent/60 hover:shadow-card"
            >
              <div className="glass rounded-[calc(1.5rem-1.5px)] p-6 sm:p-8">
                {/* Role header + 3D Flip button */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent text-white shadow-glow">
                      <FiCheckCircle size={22} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold leading-tight">
                        {qa.role}
                      </h3>
                      <p className="text-sm text-muted">{qa.roleLabel}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent px-4 py-2 text-xs font-semibold text-white shadow-glow transition-transform active:scale-95"
                  >
                    <FiRefreshCw size={13} />
                    <span>Flip to QA Report (3D)</span>
                  </button>
                </div>

                {/* Summary */}
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {qa.description}
                </p>

                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  {/* Left: websites + tools */}
                  <div className="space-y-6">
                    <div>
                      <GroupLabel icon={FiGlobe}>Websites Tested</GroupLabel>
                      <div className="flex flex-wrap gap-2">
                        {qa.websites.map((w) => (
                          <a
                            key={w.label}
                            href={w.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 rounded-full border border-brand-500/20
                              bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-500 transition-all duration-300
                              hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white hover:shadow-glow"
                          >
                            {w.label}
                            <FiExternalLink
                              size={12}
                              className="opacity-70 transition-opacity group-hover:opacity-100"
                            />
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <GroupLabel icon={FiTool}>Tools &amp; Skills</GroupLabel>
                      <div className="flex flex-wrap gap-2">
                        {qa.tools.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-500"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: responsibilities checklist */}
                  <div>
                    <GroupLabel icon={FiCheckCircle}>Responsibilities</GroupLabel>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {qa.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm">
                          <FiCheck
                            className="mt-0.5 shrink-0 text-brand-500"
                            size={15}
                          />
                          <span className="text-muted">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* BACK FACE (3D Flipped QA Report & Test Matrix) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/30 via-transparent to-brand-500/30 p-[1.5px] shadow-card"
            >
              <div className="glass flex h-full flex-col justify-between overflow-y-auto rounded-[calc(1.5rem-1.5px)] p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent text-white shadow-glow">
                        <FiShield size={20} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold">
                          QA Bug &amp; Verification Log
                        </h3>
                        <p className="text-xs text-muted">
                          Real-world defects caught &amp; verified across production workflows
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="inline-flex items-center gap-2 rounded-full border surface px-4 py-2 text-xs font-semibold text-muted shadow-soft transition-colors hover:border-brand-500 hover:text-brand-500"
                    >
                      <FiRefreshCw size={13} />
                      <span>Flip Back</span>
                    </button>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {sampleBugs.map((bug) => (
                      <div
                        key={bug.id}
                        className="flex flex-col justify-between rounded-2xl border surface p-4 shadow-soft"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-brand-500">
                              {bug.id}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold ${
                                bug.severity === "High"
                                  ? "bg-rose-500/15 text-rose-500"
                                  : "bg-amber-500/15 text-amber-500"
                              }`}
                            >
                              {bug.severity}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm font-medium leading-snug">
                            {bug.title}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-brand-500/10 pt-3">
                          <p className="text-[0.7rem] text-muted">{bug.env}</p>
                          <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                            <FiCheckCircle size={12} /> {bug.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-500/10 pt-4 text-xs text-muted">
                  <span>Coverage: Functional · Regression · UI/UX · API · Cross-Browser</span>
                  <span className="font-semibold text-brand-500">
                    {qa.websites.length} Live Production Apps Tested
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Reveal>
    </Section>
  );
}
