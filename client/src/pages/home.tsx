import Navbar from "@/components/Navbar";
import VibeHero from "@/components/VibeHero";
import VibeDefinition from "@/components/VibeDefinition";
import TourFormat from "@/components/TourFormat";
import Roadmap from "@/components/Roadmap";
import BusinessModel from "@/components/BusinessModel";
import TargetAudience from "@/components/TargetAudience";
import VibeClosing from "@/components/VibeClosing";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />

      <main className="relative">
        <VibeHero />
        <VibeDefinition />
        <TourFormat />
        <TargetAudience />
        <BusinessModel />
        <Roadmap />
        <VibeClosing />
      </main>

      <footer className="py-8 bg-black text-zinc-500 text-center text-sm relative z-10 border-t border-white/5">
        <p>© 2025 The Vibe Code Tour™</p>
      </footer>
    </div>
  );
}
