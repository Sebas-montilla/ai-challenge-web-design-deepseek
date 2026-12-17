import { Eye, Network, Activity, ArrowUpRight } from "@/components/icons";

const PIPELINE_STEPS = [
  { label: "Capture", note: "4K stereo" },
  { label: "Infer", note: "11 ms" },
  { label: "Act", note: "< 1 ms" },
];

export function ArchitectureGrid() {
  return (
    <section id="platform" className="scroll-mt-24 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Platform
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
            Three subsystems. One coordinated fleet.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Every deployment runs the same resilient architecture — from
            20-robot pilots to 500+ robot sites.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {/* Edge Vision — featured, spans 2 columns x 2 rows */}
          <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-amber-400/40 md:col-span-2 md:row-span-2 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
                <Eye className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-offwhite">
                Edge Vision
              </h3>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              On-robot computer vision reads barcodes, inspects damage, and
              validates every pick locally — no cloud round-trip, no latency,
              no data leaves the floor.
            </p>

            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                99.97% read rate at full conveyor speed
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Damage detection before shipping
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                On-device inference keeps PII on-prem
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center">
              {PIPELINE_STEPS.map((step, index) => (
                <div key={step.label} className="flex items-center gap-2">
                  <div className="flex-1 rounded-lg border border-white/10 bg-obsidian px-4 py-3 sm:flex-none">
                    <p className="text-sm font-semibold text-offwhite">
                      {step.label}
                    </p>
                    <p className="font-mono text-xs text-cyan-400">
                      {step.note}
                    </p>
                  </div>
                  {index < PIPELINE_STEPS.length - 1 && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" />
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Swarm Routing */}
          <article className="group rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-cyan-400/40">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
              <Network className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-offwhite">
              Swarm Routing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Real-time task allocation treats 100+ robots as a single system —
              dynamic rebalancing, deadlock avoidance, and wave-picking
              optimized on the fly.
            </p>
            <p className="mt-4 font-mono text-xs text-amber-400">
              31% higher throughput vs. zone routing
            </p>
          </article>

          {/* Predictive Maintenance */}
          <article className="group rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-amber-400/40">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
              <Activity className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-offwhite">
              Predictive Maintenance
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Vibration and thermal telemetry flags failing drives 14 days
              before unplanned downtime — service scheduled, never discovered.
            </p>
            <p className="mt-4 font-mono text-xs text-cyan-400">
              96% failure-prediction accuracy
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
