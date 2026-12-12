import { FiZap, FiBarChart2, FiCode, FiCheck, FiArrowRight } from "react-icons/fi";
import type { IconType } from "react-icons";
import { services } from "../../data/content";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import Tilt3D from "../ui/Tilt3D";

const icons: IconType[] = [FiZap, FiBarChart2, FiCode];

const serviceTags: string[][] = [
  ["n8n", "Apify", "Webhooks"],
  ["Python", "Power BI", "SQL"],
  ["React", "Django", "FastAPI"],
];

export default function Services() {
  const handleRequestService = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-subject", {
        detail: `Inquiry: ${serviceTitle}`,
      })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section
      id="services"
      eyebrow="What I offer"
      title="Services"
      subtitle="How I can help bring your product ideas to life."
    >
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          const tags = serviceTags[i] ?? [];
          const number = String(i + 1).padStart(2, "0");

          return (
            <Reveal key={service.title} delay={i * 0.1} className="h-full">
              <Tilt3D maxTilt={10} scale={1.025} className="h-full rounded-3xl">
                {/* Gradient border wrapper */}
                <div className="group relative h-full rounded-3xl bg-gradient-to-br from-brand-500/20 via-transparent to-accent/20 p-[1.5px] shadow-soft transition-all duration-300 hover:from-brand-500/60 hover:via-indigo-400/40 hover:to-accent/60 hover:shadow-card">
                  <div
                    style={{ transformStyle: "preserve-3d" }}
                    className="glass relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.5rem-1.5px)] p-6"
                  >
                    {/* Ambient top-right glow & watermark number */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-brand-500/20 to-accent/20 opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-90" />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-5 top-4 select-none font-display text-4xl font-extrabold tracking-tight text-gradient opacity-15 transition-opacity duration-300 group-hover:opacity-35"
                    >
                      {number}
                    </span>

                    <div>
                      {/* 3D Floating Icon */}
                      <div
                        style={{ transform: "translateZ(30px)" }}
                        className="relative inline-flex"
                      >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-500 to-accent opacity-40 blur-md transition-opacity group-hover:opacity-75" />
                        <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent text-white shadow-glow">
                          <Icon size={22} />
                        </div>
                      </div>

                      <h3
                        style={{ transform: "translateZ(20px)" }}
                        className="mt-5 font-display text-lg font-bold tracking-tight transition-colors group-hover:text-brand-500"
                      >
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {service.points.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm">
                            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-500">
                              <FiCheck size={11} />
                            </span>
                            <span className="text-muted">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-brand-500/10 pt-4">
                      {/* Tech stack mini-pills */}
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-brand-500/20 bg-brand-500/5 px-2.5 py-0.5 text-[0.68rem] font-medium text-brand-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRequestService(service.title)}
                        style={{ transform: "translateZ(22px)" }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500/10 to-accent/10 px-4 py-2.5 text-xs font-semibold text-brand-500 ring-1 ring-brand-500/20 transition-all hover:from-brand-500 hover:to-accent hover:text-white hover:shadow-glow"
                      >
                        <span>Request Service</span>
                        <FiArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
