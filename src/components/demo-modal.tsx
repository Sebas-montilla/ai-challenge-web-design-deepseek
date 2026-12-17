"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Check, Close, ArrowRight } from "@/components/icons";

type DemoModalContextValue = {
  openDemo: () => void;
  closeDemo: () => void;
};

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function useDemoModal(): DemoModalContextValue {
  const ctx = useContext(DemoModalContext);
  if (!ctx) {
    throw new Error("useDemoModal must be used within a <DemoModalProvider>.");
  }
  return ctx;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDemo = useCallback(() => setOpen(true), []);
  const closeDemo = useCallback(() => setOpen(false), []);

  return (
    <DemoModalContext.Provider value={{ openDemo, closeDemo }}>
      {children}
      <DemoModal open={open} onClose={closeDemo} />
    </DemoModalContext.Provider>
  );
}

function DemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Lock body scroll and remember the triggering element while open.
  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Move focus into the dialog on open, restore it on close.
  useEffect(() => {
    if (open) {
      const dialog = dialogRef.current;
      if (dialog) {
        const first =
          dialog.querySelector<HTMLElement>(
            "input, button, select, textarea",
          ) ?? dialog;
        first.focus();
      }
    } else if (previouslyFocusedRef.current) {
      previouslyFocusedRef.current.focus();
      previouslyFocusedRef.current = null;
    }
  }, [open]);

  // Escape-to-close plus a Tab focus trap.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        aria-describedby="demo-modal-desc"
        tabIndex={-1}
        className="relative w-full max-w-lg rounded-t-2xl border border-white/10 bg-panel shadow-2xl shadow-black/60 outline-none sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Kinetix Flow
            </p>
            <h2
              id="demo-modal-title"
              className="mt-1 text-xl font-semibold text-offwhite"
            >
              Book your live demo
            </h2>
            <p id="demo-modal-desc" className="mt-1 text-sm text-muted">
              See the platform running against your facility&apos;s floor plan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-2 text-muted transition-colors hover:bg-white/5 hover:text-offwhite focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <DemoForm />
      </div>
    </div>
  );
}

type FormStatus = "idle" | "error" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function DemoForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setStatus("error");
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      setError("Please enter a valid work email address.");
      return;
    }

    setStatus("success");
    setError("");
  }

  if (status === "success") {
    return (
      <div className="px-6 py-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-offwhite">
          Request received
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
          Thanks{name.trim() ? `, ${name.trim()}` : ""} — a solutions engineer
          will reach out within one business day to schedule your walkthrough.
        </p>
        <p className="mt-6 text-xs text-muted">
          (Demo form is client-side only in this build.)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-6">
      <div>
        <label
          htmlFor="demo-name"
          className="mb-1.5 block text-sm font-medium text-offwhite"
        >
          Full name
        </label>
        <input
          id="demo-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Jordan Rivera"
          className="w-full rounded-lg border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-offwhite placeholder:text-muted/60 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
        />
      </div>

      <div>
        <label
          htmlFor="demo-email"
          className="mb-1.5 block text-sm font-medium text-offwhite"
        >
          Work email
        </label>
        <input
          id="demo-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="jordan@warehouse.com"
          className="w-full rounded-lg border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-offwhite placeholder:text-muted/60 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
        />
      </div>

      <div>
        <label
          htmlFor="demo-company"
          className="mb-1.5 block text-sm font-medium text-offwhite"
        >
          Company <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="demo-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          placeholder="Northline Logistics"
          className="w-full rounded-lg border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-offwhite placeholder:text-muted/60 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
        />
      </div>

      <div aria-live="polite">
        {status === "error" && <p className="text-sm text-red-400">{error}</p>}
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        Request my demo
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-center text-xs text-muted">
        No credit card required. We&apos;ll never share your data.
      </p>
    </form>
  );
}
