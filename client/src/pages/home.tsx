import Hero from "@/components/Hero";
import Opportunity from "@/components/Opportunity";
import ProblemSolution from "@/components/ProblemSolution";
import Product from "@/components/Product";
import Impact from "@/components/Impact";
import Founders from "@/components/Founders";
import Distribution from "@/components/Distribution";
import BusinessModel from "@/components/BusinessModel";
import Closing from "@/components/Closing";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />

      <main>
        <Hero />
        <Opportunity />
        <ProblemSolution />
        <Product />
        <Impact />
        <Founders />
        <Distribution />
        <BusinessModel />
        <Closing />
      </main>

      <footer className="py-8 bg-black text-zinc-500 text-center text-sm">
        <p>© 2025 Yerdrink. More than a Mate.</p>
      </footer>
    </div>
  );
}
