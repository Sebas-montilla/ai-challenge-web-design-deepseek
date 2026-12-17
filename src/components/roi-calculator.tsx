"use client";

import { useMemo, useState } from "react";
import { computeRoi, formatCurrency, formatInteger } from "@/lib/roi";

const SQFT_MIN = 20_000;
const SQFT_MAX = 500_000;
const ORDERS_MIN = 500;
const ORDERS_MAX = 50_000;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function RoiCalculator() {
  const [sqft, setSqft] = useState(120_000);
  const [orders, setOrders] = useState(8_000);

  const result = useMemo(() => computeRoi(sqft, orders), [sqft, orders]);
  const recoveryPercent = Math.min(100, Math.round(result.yearOneRecovery * 100));

  return (
    <section id="roi" className="scroll-mt-24 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            ROI Estimator
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
            Model your fleet payback in seconds.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Adjust your facility size and order volume to estimate annual
            savings and time to value.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8 rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
            <SliderField
              id="sqft"
              label="Warehouse size"
              value={sqft}
              min={SQFT_MIN}
              max={SQFT_MAX}
              step={1000}
              onChange={setSqft}
              format={(value) => `${formatInteger(value)} sq ft`}
            />
            <SliderField
              id="orders"
              label="Daily order volume"
              value={orders}
              min={ORDERS_MIN}
              max={ORDERS_MAX}
              step={100}
              onChange={setOrders}
              format={(value) => `${formatInteger(value)} orders`}
            />
          </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
            <div>
              <p className="text-sm text-muted">Estimated annual savings</p>
              <p className="mt-1 font-mono text-4xl font-semibold tabular-nums text-amber-400 sm:text-5xl">
                {formatCurrency(result.annualSavings)}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <ResultStat
                label="Payback period"
                value={`${result.paybackMonths} mo`}
                accent="text-cyan-400"
              />
              <ResultStat label="Fleet size" value={`${result.robots} robots`} />
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-muted">
                <span>First-year cost recovery</span>
                <span className="font-mono tabular-nums text-offwhite">
                  {recoveryPercent}%
                </span>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-obsidian"
                role="progressbar"
                aria-valuenow={recoveryPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="First-year cost recovery"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-cyan-400 transition-all duration-500"
                  style={{ width: `${recoveryPercent}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <BreakdownRow
                label="Labor savings"
                value={formatCurrency(result.laborSavings)}
              />
              <BreakdownRow
                label="Error-reduction savings"
                value={formatCurrency(result.errorSavings)}
              />
              <BreakdownRow
                label="Upfront fleet cost"
                value={formatCurrency(result.upfrontCost)}
              />
            </dl>

            <p className="mt-auto pt-6 text-xs leading-relaxed text-muted">
              Estimates use industry-average planning assumptions. Schedule a
              demo for a facility-specific model.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}

function SliderField({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-offwhite">
          {label}
        </label>
        <input
          type="number"
          id={`${id}-number`}
          aria-label={`${label} (manual entry)`}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => {
            const parsed = Number(event.target.value);
            if (Number.isFinite(parsed)) onChange(clamp(parsed, min, max));
          }}
          className="w-32 rounded-md border border-white/10 bg-obsidian px-2.5 py-1.5 text-right font-mono text-sm text-offwhite focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
        />
      </div>
      <input
        type="range"
        id={id}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-4 w-full cursor-pointer"
      />
      <div className="mt-2 flex justify-between text-xs text-muted">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function ResultStat({
  label,
  value,
  accent = "text-offwhite",
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-obsidian px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${accent}`}>
        {value}
      </p>
    </div>
  );
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="font-mono tabular-nums text-offwhite">{value}</dd>
    </div>
  );
}