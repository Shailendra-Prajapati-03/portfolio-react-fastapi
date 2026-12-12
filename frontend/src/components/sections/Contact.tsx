import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { profile } from "../../data/content";
import { sendContactMessage, type ContactPayload } from "../../lib/api";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import Tilt3D from "../ui/Tilt3D";

type Status = "idle" | "loading" | "success" | "error";

function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 10) {
    const local = digits.slice(-10);
    const prefix = phone.startsWith("+") ? `+${digits.slice(0, digits.length - 10)} ` : "";
    return `${prefix}${local.slice(0, 4)}••••••`;
  }
  return phone;
}

const contactInfo = [
  {
    icon: FiMail,
    label: "Email",
    value: profile.email,
    copyValue: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: maskPhone(profile.phone),
    copyValue: profile.phone,
  },
  { icon: FiMapPin, label: "Location", value: profile.location },
];

const quickTopics = [
  "AI Automation",
  "Data Analysis",
  "Full-Stack App",
  "Hiring / Full-Time",
];

const initialForm: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactPayload>(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (
    e: React.MouseEvent,
    label: string,
    value: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1600);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const subject = (e as CustomEvent<string>).detail;
      if (typeof subject === "string" && subject) {
        setForm((f) => ({ ...f, subject }));
      }
    };
    window.addEventListener("portfolio:prefill-subject", onPrefill);
    return () => window.removeEventListener("portfolio:prefill-subject", onPrefill);
  }, []);

  const update =
    (field: keyof ContactPayload) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const result = await sendContactMessage(form);
    if (result.ok) {
      setStatus("success");
      setFeedback("Thanks! Your message has been sent. I'll get back to you soon.");
      setForm(initialForm);
    } else {
      setStatus("error");
      setFeedback(result.error ?? "Something went wrong. Please try again.");
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Let's connect"
      title="Get In Touch"
      subtitle="Have a project in mind or just want to say hi? My inbox is always open."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Info column */}
        <Reveal className="space-y-4">
          {contactInfo.map((info) => {
            const Wrapper = info.href ? "a" : "div";
            const copyValue = info.copyValue;
            const isCopied = copiedLabel === info.label;
            return (
              <Tilt3D key={info.label} maxTilt={8} scale={1.02} className="rounded-2xl">
                <div className="group rounded-2xl bg-gradient-to-br from-brand-500/20 via-transparent to-accent/20 p-[1.5px] shadow-soft transition-all duration-300 hover:from-brand-500/60 hover:to-accent/60 hover:shadow-card">
                  <Wrapper
                    {...(info.href ? { href: info.href } : {})}
                    className="flex items-center justify-between gap-3 rounded-[calc(1rem-1.5px)] surface p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                        <info.icon size={19} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-muted">
                          {info.label}
                        </p>
                        <p className="font-medium [overflow-wrap:anywhere]">
                          {info.value}
                        </p>
                      </div>
                    </div>

                    {copyValue && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, info.label, copyValue)}
                        aria-label={`Copy ${info.label}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border surface px-2.5 py-1 text-[0.7rem] font-semibold text-muted transition-colors hover:border-brand-500 hover:text-brand-500"
                      >
                        {isCopied ? (
                          <>
                            <FiCheck size={11} className="text-emerald-500" />
                            <span className="text-emerald-500">Copied</span>
                          </>
                        ) : (
                          <>
                            <FiCopy size={11} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </Wrapper>
                </div>
              </Tilt3D>
            );
          })}

          <Tilt3D maxTilt={7} scale={1.015} className="rounded-2xl">
            <div className="rounded-2xl bg-gradient-to-br from-brand-500/25 via-transparent to-accent/25 p-[1.5px] shadow-soft">
              <div className="glass rounded-[calc(1rem-1.5px)] p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-lg font-semibold">
                    Prefer a quick chat?
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online · IST
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  I usually respond within 24 hours. Drop a message and let's build
                  something great together.
                </p>
              </div>
            </div>
          </Tilt3D>
        </Reveal>

        {/* Form column */}
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-gradient-to-br from-brand-500/25 via-transparent to-accent/25 p-[1.5px] shadow-card">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-[calc(1.5rem-1.5px)] p-6 sm:p-7"
              noValidate
            >
              {/* Quick Topic Chips */}
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  Quick Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickTopics.map((topic) => {
                    const active = form.subject === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, subject: topic }))}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          active
                            ? "bg-gradient-to-r from-brand-500 to-accent text-white shadow-glow"
                            : "border surface text-muted hover:border-brand-400 hover:text-brand-500"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                id="name"
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
                minLength={2}
                maxLength={120}
                required
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="mt-4">
              <Field
                label="Subject"
                id="subject"
                value={form.subject}
                onChange={update("subject")}
                placeholder="What's this about?"
                minLength={2}
                maxLength={200}
                required
              />
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                value={form.message}
                onChange={update("message")}
                placeholder="Tell me about your project..."
                rows={5}
                minLength={5}
                maxLength={5000}
                required
                className="w-full resize-none rounded-xl border surface px-4 py-3 text-sm outline-none transition-all
                  placeholder:text-muted focus:border-brand-400 focus:ring-2 focus:ring-brand-400/40"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </button>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                    status === "success"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-rose-500/10 text-rose-500"
                  }`}
                >
                  {status === "success" ? (
                    <FiCheckCircle className="shrink-0" />
                  ) : (
                    <FiAlertCircle className="shrink-0" />
                  )}
                  {feedback}
                </motion.div>
              )}
            </AnimatePresence>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
}

function Field({ label, id, type = "text", ...rest }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        {...rest}
        className="w-full rounded-xl border surface px-4 py-3 text-sm outline-none transition-all
          placeholder:text-muted focus:border-brand-400 focus:ring-2 focus:ring-brand-400/40"
      />
    </div>
  );
}
