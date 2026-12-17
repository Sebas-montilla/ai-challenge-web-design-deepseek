"use client";

import { useState, type FormEvent } from "react";
import { LogoMark, Mail, ArrowRight, Check } from "@/components/icons";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Telemetry", href: "#telemetry" },
      { label: "ROI Calculator", href: "#roi" },
      { label: "Security", href: "#security" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "System Status", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Security", href: "#security" },
    ],
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Static site — pinned at build time to keep the page fully prerenderable.
const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("success");
    setMessage("You're subscribed. Watch your inbox for fleet updates.");
    setEmail("");
  }

  return (
    <footer className="border-t border-white/10 bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <a href="#main" className="flex items-center gap-2.5 text-offwhite">
              <LogoMark className="h-8 w-8" />
              <span className="text-lg font-semibold tracking-tight">
                Kinetix <span className="text-amber-400">Flow</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              The AI telemetry platform for warehouse robotics — built for
              logistics directors who need uptime, accuracy, and a clear
              payback.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-sm">
              <label
                htmlFor="newsletter-email"
                className="mb-2 block text-sm font-medium text-offwhite"
              >
                Fleet &amp; logistics updates
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder="you@company.com"
                    aria-invalid={status === "error"}
                    aria-describedby="newsletter-message"
                    className="w-full rounded-lg border border-white/10 bg-panel py-2.5 pl-9 pr-3 text-sm text-offwhite placeholder:text-muted/60 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div
                id="newsletter-message"
                aria-live="polite"
                className="mt-2 min-h-[1.25rem] text-sm"
              >
                {status === "error" && <p className="text-red-400">{message}</p>}
                {status === "success" && (
                  <p className="flex items-center gap-1.5 text-cyan-400">
                    <Check className="h-4 w-4" />
                    {message}
                  </p>
                )}
              </div>
            </form>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-offwhite">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-offwhite"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {COPYRIGHT_YEAR} Kinetix Flow. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}