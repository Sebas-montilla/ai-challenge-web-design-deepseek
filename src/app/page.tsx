import { DemoModalProvider } from "@/components/demo-modal";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { ArchitectureGrid } from "@/components/architecture-grid";
import { RoiCalculator } from "@/components/roi-calculator";
import { SocialProof } from "@/components/social-proof";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <DemoModalProvider>
      <Navigation />
      <main id="main" className="flex-1">
        <Hero />
        <ArchitectureGrid />
        <RoiCalculator />
        <SocialProof />
      </main>
      <Footer />
    </DemoModalProvider>
  );
}

