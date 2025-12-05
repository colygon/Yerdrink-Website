import Hero from "@/components/Hero";
import Opportunity from "@/components/Opportunity";
import MarketBreakouts from "@/components/MarketBreakouts";
import ProblemSolution from "@/components/ProblemSolution";
import Product from "@/components/Product";
import Impact from "@/components/Impact";
import Founders from "@/components/Founders";
import ParentCompany from "@/components/ParentCompany";
import Distribution from "@/components/Distribution";
import BusinessModel from "@/components/BusinessModel";
import Closing from "@/components/Closing";
import BrandTicker from "@/components/BrandTicker";
import FloatingElements from "@/components/FloatingElements";
import TastePositioning from "@/components/TastePositioning";
import HowToEnjoy from "@/components/HowToEnjoy";
import CulturalShift from "@/components/CulturalShift";
import MarketingStrategy from "@/components/MarketingStrategy";
import Traction from "@/components/Traction";
import Investment from "@/components/Investment";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />

      <main className="relative">
        <Hero />
        <BrandTicker />
        
        <div className="relative">
          <FloatingElements />
          <Opportunity />
          <MarketBreakouts />
          <ProblemSolution />
        </div>
        
        <Product />
        <TastePositioning />
        <HowToEnjoy />
        <CulturalShift />
        
        <div className="relative">
          <Impact />
        </div>
        
        <Founders />
        <ParentCompany />
        <Traction />
        <Distribution />
        <MarketingStrategy />
        <BusinessModel />
        <Investment />
        <Contact />
        <Closing />
      </main>

      <footer className="py-8 bg-black text-zinc-500 text-center text-sm relative z-10">
        <p>© 2025 Tom Adams Inc.</p>
      </footer>
    </div>
  );
}
