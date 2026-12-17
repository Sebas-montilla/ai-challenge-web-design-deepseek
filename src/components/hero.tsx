"use client";

import { ArrowRight, Bolt } from "@/components/icons";
import { useDemoModal } from "@/components/demo-modal";
import { FleetWidget } from "@/components/fleet-widget";

export function Hero() {
  const { openDemo } = useDemoModal();

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_450px_at_75%_10%,rgba(245,158,11,0.07),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-cyan-400">
            <Bolt className="h-3.5 w-3.5" />
            Autonomous fleet platform for logistics directors
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-offwhite sm:text-5xl lg:text-6xl">
            Run your warehouse on a{" "}
            <span className="text-amber-400">live nervous system</span> of
            robots.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Kinetix Flow unifies edge vision, swarm routing, and predictive
            maintenance into one telemetry platform — so your AMR fleet moves
            more orders with fewer people and zero surprises.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Book Live Demo
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#roi"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-offwhite transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Calculate ROI
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
            <li>No hardware lock-in</li>
            <li>Deploys in 6 weeks</li>
            <li>SOC 2 Type II</li>
          </ul>
        </div>

        <FleetWidget />
      </div>
    </section>
  );
}
