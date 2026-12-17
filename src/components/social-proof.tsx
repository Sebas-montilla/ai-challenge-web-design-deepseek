import { ShieldCheck } from "@/components/icons";

const METRICS = [
  { value: "99.98%", label: "Fleet uptime" },
  { value: "2.4M", label: "Picks automated / day" },
  { value: "38%", label: "Avg. opex reduction" },
  { value: "500+", label: "Facilities live" },
];

const BADGES = ["ISO 27001", "SOC 2 Type II", "GDPR Ready", "ISO 9001"];

export function SocialProof() {
  return (
    <section
      id="security"
      className="scroll-mt-24 border-b border-white/10 bg-panel/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col text-center lg:text-left"
            >
              <dt className="order-2 mt-1 text-sm text-muted">
                {metric.label}
              </dt>
              <dd className="order-1 font-mono text-3xl font-semibold tabular-nums text-offwhite sm:text-4xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-col items-center gap-6 border-t border-white/10 pt-8 lg:flex-row lg:justify-between">
          <p className="text-sm text-muted">
            Audited, encrypted, and compliant by design.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {BADGES.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-offwhite"
              >
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
