import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

/**
 * Shared wrapper for the line-icon set. Every decorative icon inherits a
 * consistent stroke, size, and `aria-hidden` so callers only override when an
 * icon genuinely conveys meaning (e.g. a status badge).
 */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Brand mark — a hex "swarm" node with amber + cyan satellites. */
export function LogoMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 3.5l10.5 6v13L16 28.5 5.5 22.5v-13L16 3.5z"
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <circle cx="16" cy="16" r="3" fill="#F59E0B" />
      <circle cx="22.5" cy="12" r="2" fill="#06B6D4" />
      <circle cx="9.5" cy="20" r="2" fill="currentColor" opacity="0.85" />
      <path
        d="M16 16l6.5-4M16 16l-6.5 4"
        stroke="currentColor"
        strokeWidth={1.2}
        opacity="0.5"
      />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </Svg>
  );
}

export function Close(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17L17 7M8 7h9v9" />
    </Svg>
  );
}

export function Check(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </Svg>
  );
}

export function Bolt(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M13 2L4.5 13.5H11L9 22l8.5-11.5H12L13 2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Eye(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.75" />
    </Svg>
  );
}

export function Network(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="5" cy="5.5" r="1.4" />
      <circle cx="19" cy="5.5" r="1.4" />
      <circle cx="5" cy="18.5" r="1.4" />
      <circle cx="19" cy="18.5" r="1.4" />
      <path d="M6.3 6.8l4.4 4.4M17.7 6.8l-4.4 4.4M6.3 17.2l4.4-4.4M17.7 17.2l-4.4-4.4" />
    </Svg>
  );
}

export function Activity(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
    </Svg>
  );
}

export function Shield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3l7 3v5.2c0 4.4-2.9 7.6-7 9.3-4.1-1.7-7-4.9-7-9.3V6l7-3z" />
    </Svg>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3l7 3v5.2c0 4.4-2.9 7.6-7 9.3-4.1-1.7-7-4.9-7-9.3V6l7-3z" />
      <path d="M8.75 12l2.25 2.25L15.5 9.5" />
    </Svg>
  );
}

export function Lock(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="1.75" />
      <path d="M8 10.5V7.5a4 4 0 018 0v3" />
    </Svg>
  );
}

export function Box(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.8l8.25 4.4v9.6L12 21.2l-8.25-4.4V7.2L12 2.8z" />
      <path d="M3.9 7.3L12 11.6l8.1-4.3M12 11.6v9.4" />
    </Svg>
  );
}

export function Cpu(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.75" />
      <rect x="10" y="10" width="4" height="4" rx="0.75" />
      <path d="M9.5 2.5v4M14.5 2.5v4M9.5 17.5v4M14.5 17.5v4M2.5 9.5h4M2.5 14.5h4M17.5 9.5h4M17.5 14.5h4" />
    </Svg>
  );
}

export function Sun(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
    </Svg>
  );
}

export function Moon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 13.2A8.2 8.2 0 1110.8 4a6.6 6.6 0 009.2 9.2z" />
    </Svg>
  );
}

export function TrendingUp(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 17l6-6 4 4 7.5-8" />
      <path d="M14 7h6.5v6.5" />
    </Svg>
  );
}

export function Sparkles(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3.5l1.6 4.3 4.3 1.6-4.3 1.6L12 15.3l-1.6-4.3-4.3-1.6 4.3-1.6L12 3.5z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </Svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </Svg>
  );
}

export function Robot(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="5" y="8" width="14" height="11" rx="2" />
      <path d="M12 8V5M9 5h6" />
      <circle cx="9.5" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function Gauge(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 15a8 8 0 1116 0" />
      <path d="M12 15l3.5-4.5" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function Warehouse(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 21V8l9-5 9 5v13" />
      <path d="M7 21v-8h10v8M7 13h10M10 17h4" />
    </Svg>
  );
}
