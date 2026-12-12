import { FiArrowUp } from "react-icons/fi";
import { navLinks, profile } from "../../data/content";
import SocialIcons from "../ui/SocialIcons";
import Logo from "../ui/Logo";

export default function Footer() {
  const year = 2026; // build-time constant; update on release

  return (
    <footer className="relative overflow-hidden border-t surface">
      {/* Top gradient accent hairline + ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/70 to-transparent"
      />
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-hero-glow" />

      <div className="container-page py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Logo textClassName="text-xl" />
            <p className="mt-3 max-w-xs text-sm text-muted">{profile.tagline}</p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border surface px-3 py-1 text-xs font-medium text-muted shadow-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available for opportunities</span>
            </div>

            <SocialIcons className="mt-5" />
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Navigate
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="inline-block text-muted transition-all hover:translate-x-0.5 hover:text-brand-500"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-brand-500 [overflow-wrap:anywhere]"
                >
                  {profile.email}
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-9 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted sm:flex-row"
          style={{ borderColor: "rgb(var(--border))" }}
        >
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500/10 to-accent/10 px-4 py-2 text-xs font-semibold text-brand-500 ring-1 ring-brand-500/25 transition-all hover:-translate-y-1 hover:from-brand-500 hover:to-accent hover:text-white hover:shadow-glow"
          >
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
