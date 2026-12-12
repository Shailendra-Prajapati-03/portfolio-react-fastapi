import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiMaximize2, FiStar } from "react-icons/fi";
import type { Project } from "../../data/content";
import { projects as fallbackProjects } from "../../data/content";
import { fetchProjects } from "../../lib/api";
import { staggerContainer } from "../../lib/motion";
import Section from "../ui/Section";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal from "../ui/ProjectModal";
import Tilt3D from "../ui/Tilt3D";

export default function Projects() {
  const [items, setItems] = useState<Project[]>(fallbackProjects);
  const [filter, setFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    let active = true;
    fetchProjects().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const tags = new Set<string>();
    items.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags)];
  }, [items]);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? items
        : items.filter((p) => p.tags.includes(filter)),
    [items, filter]
  );

  // When showing "All" with 4+ projects, feature the first project as a
  // full-width Spotlight card so the remaining 3 fill a balanced 3-column row.
  const showSpotlight = filter === "All" && filtered.length >= 4;
  const spotlight = showSpotlight ? filtered[0] : null;
  const gridProjects = showSpotlight ? filtered.slice(1) : filtered;

  return (
    <Section
      id="projects"
      eyebrow="My work"
      title="Featured Projects"
      subtitle="A selection of things I've designed and built — from playful apps to full platforms."
    >
      {/* Animated filter chips */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors duration-300 ${
                active
                  ? "text-white"
                  : "border surface text-muted hover:border-brand-400 hover:text-brand-500"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-accent shadow-glow"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Spotlight Hero Project Card */}
      {spotlight && (
        <div className="mb-6">
          <Tilt3D maxTilt={5} scale={1.01} className="rounded-3xl">
            <div className="group rounded-3xl bg-gradient-to-br from-brand-500/30 via-indigo-400/20 to-accent/30 p-[1.5px] shadow-card transition-all duration-300 hover:from-brand-500/70 hover:to-accent/70">
              <div
                onClick={() => setSelectedProject(spotlight)}
                style={{ transformStyle: "preserve-3d" }}
                className="glass grid cursor-pointer items-center gap-6 overflow-hidden rounded-[calc(1.5rem-1.5px)] p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border surface bg-slate-100">
                  <img
                    src={spotlight.image}
                    alt={spotlight.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    style={{ transform: "translateZ(24px)" }}
                    className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow-glow"
                  >
                    <FiStar size={12} /> Spotlight Project
                  </span>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3
                      style={{ transform: "translateZ(20px)" }}
                      className="font-display text-xl font-bold tracking-tight transition-colors group-hover:text-brand-500 sm:text-2xl"
                    >
                      {spotlight.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {spotlight.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {spotlight.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {spotlight.demoUrl && (
                      <a
                        href={spotlight.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-primary !py-2.5 !px-4 text-xs"
                      >
                        <FiExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    {spotlight.repoUrl && (
                      <a
                        href={spotlight.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-ghost !py-2.5 !px-4 text-xs"
                      >
                        <FiGithub size={14} /> Source Code
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(spotlight);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border surface px-3.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-brand-500 hover:text-brand-500"
                    >
                      <FiMaximize2 size={13} /> Quick View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Tilt3D>
        </div>
      )}

      {/* Balanced 3-Column Grid */}
      <motion.div
        layout
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {gridProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
