"use client";

import { useEffect, useState } from "react";
import { Activity, Moon, Sun } from "@/components/icons";

type Shift = "day" | "night";

interface Metrics {
  active: number;
  accuracy: number;
  latency: number;
}

interface ShiftConfig {
  label: string;
  fleet: number;
  activeRange: [number, number];
  accuracyRange: [number, number];
  latencyRange: [number, number];
  initial: Metrics;
}

const SHIFT_CONFIG: Record<Shift, ShiftConfig> = {
  day: {
    label: "Day Shift",
    fleet: 180,
    activeRange: [138, 172],
    accuracyRange: [98.6, 99.7],
    latencyRange: [108, 168],
    initial: { active: 152, accuracy: 99.21, latency: 128 },
  },
  night: {
    label: "Night Shift",
    fleet: 180,
    activeRange: [46, 78],
    accuracyRange: [99.0, 99.9],
    latencyRange: [58, 96],
    initial: { active: 64, accuracy: 99.47, latency: 74 },
  },
};

const CELL_COUNT = 40;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function randomInRange([min, max]: [number, number]): number {
  return min + Math.random() * (max - min);
}

/** Deterministic pseudo-random so server and client render identically. */
function cellIsActive(index: number, shift: Shift, activeRatio: number): boolean {
  const seed = shift === "day" ? 0 : 7;
  const value = Math.sin((index + seed) * 12.9898) * 43758.5453;
  const pseudoRandom = value - Math.floor(value);
  return pseudoRandom < activeRatio;
}

export function FleetWidget() {
  const [shift, setShift] = useState<Shift>("day");
  const [metrics, setMetrics] = useState<Metrics>(SHIFT_CONFIG.day.initial);
  const [prevShift, setPrevShift] = useState<Shift>("day");

  // Jump to a representative baseline whenever the shift changes. Uses the
  // "adjust state during render" pattern to avoid a cascading setState effect.
  if (prevShift !== shift) {
    setPrevShift(shift);
    const config = SHIFT_CONFIG[shift];
    setMetrics({
      active: Math.round(randomInRange(config.activeRange)),
      accuracy: randomInRange(config.accuracyRange),
      latency: Math.round(randomInRange(config.latencyRange)),
    });
  }

  // Random-walk the metrics to simulate live telemetry.
  useEffect(() => {
    const id = window.setInterval(() => {
      setMetrics((previous) => {
        const config = SHIFT_CONFIG[shift];
        return {
          active: Math.round(
            clamp(
              previous.active + (Math.random() - 0.5) * 5,
              config.activeRange[0],
              config.activeRange[1],
            ),
          ),
          accuracy: clamp(
            previous.accuracy + (Math.random() - 0.5) * 0.14,
            config.accuracyRange[0],
            config.accuracyRange[1],
          ),
          latency: Math.round(
            clamp(
              previous.latency + (Math.random() - 0.5) * 12,
              config.latencyRange[0],
              config.latencyRange[1],
            ),
          ),
        };
      });
    }, 1600);
    return () => window.clearInterval(id);
  }, [shift]);

  const config = SHIFT_CONFIG[shift];
  const activeRatio = metrics.active / config.fleet;
  const activeColor = shift === "day" ? "bg-amber-400" : "bg-cyan-400";
  const activeGlow =
    shift === "day"
      ? "shadow-[0_0_6px_rgba(245,158,11,0.9)]"
      : "shadow-[0_0_6px_rgba(6,182,212,0.9)]";

  return (
    <div
      id="telemetry"
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-panel p-5 shadow-2xl shadow-black/30 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-semibold text-offwhite">
            Fleet Telemetry
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </span>
            Live
          </span>
        </div>

        <div
          role="group"
          aria-label="Shift view"
          className="flex rounded-lg border border-white/10 bg-obsidian p-0.5"
        >
          {(["day", "night"] as const).map((value) => {
            const isActive = shift === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setShift(value)}
                aria-pressed={isActive}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  isActive
                    ? "bg-white/10 text-offwhite"
                    : "text-muted hover:text-offwhite"
                }`}
              >
                {value === "day" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
                {SHIFT_CONFIG[value].label.replace(" Shift", "")}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <MetricTile
          label="Active units"
          value={`${metrics.active}`}
          suffix={`/ ${config.fleet}`}
        />
        <MetricTile
          label="Pick accuracy"
          value={metrics.accuracy.toFixed(2)}
          suffix="%"
        />
        <MetricTile
          label="Avg latency"
          value={`${metrics.latency}`}
          suffix="ms"
        />
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs text-muted">
          <span>Fleet status grid</span>
          <span className="font-mono tabular-nums">
            {Math.round(activeRatio * 100)}% active
          </span>
        </div>
        <div
          className="grid grid-cols-8 gap-1.5 sm:grid-cols-10"
          aria-hidden="true"
        >
          {Array.from({ length: CELL_COUNT }, (_, index) => {
            const active = cellIsActive(index, shift, activeRatio);
            return (
              <span
                key={index}
                className={`aspect-square rounded-[3px] transition-colors duration-500 ${
                  active ? `${activeColor} ${activeGlow}` : "bg-white/[0.06]"
                }`}
              />
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted">
        Simulated live telemetry — metrics refresh every 1.6&nbsp;s to preview
        the Kinetix Flow console.
      </p>
    </div>
  );
}

function MetricTile({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-obsidian px-3 py-3">
      <p className="text-[11px] font-medium text-muted">{label}</p>
      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-offwhite sm:text-2xl">
        {value}
        {suffix && (
          <span className="ml-0.5 text-xs font-medium text-muted">
            {suffix}
          </span>
        )}
      </p>
    </div>
  );
}
