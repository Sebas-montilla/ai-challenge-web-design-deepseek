import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kinetix Flow — AI Warehouse Robotics & Fleet Telemetry",
  description:
    "Kinetix Flow gives logistics directors live fleet telemetry, edge vision, swarm routing, and predictive maintenance for autonomous warehouse fleets — with a clear ROI.",
  keywords: [
    "warehouse robotics",
    "fleet telemetry",
    "AMR",
    "autonomous mobile robots",
    "logistics",
    "predictive maintenance",
    "edge vision",
  ],
  openGraph: {
    title: "Kinetix Flow — AI Warehouse Robotics & Fleet Telemetry",
    description:
      "Real-time fleet telemetry, edge vision, and predictive maintenance for autonomous warehouses.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

