import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Instagram } from "lucide-react";
import heroCan from "@/assets/images/yerdrink-can-hero.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-primary uppercase tracking-widest">Next Gen Energy</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] italic">
            Clean <span className="text-outline-thick text-primary">Energy.</span> <br />
            Real <span className="text-secondary">Impact.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
            YERDRINK is the next-generation yerba mate energy drink powering performance while funding clean water projects worldwide.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 h-14 rounded-full group">
              <Instagram className="mr-2 h-5 w-5" />
              Follow the Movement
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-lg px-8 h-14 rounded-full">
              Learn More
            </Button>
          </div>
          
          <div className="flex items-center gap-8 mt-8 opacity-70">
            <div className="text-center">
              <p className="text-2xl font-bold font-display">160mg</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Caffeine</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-2xl font-bold font-display">0g</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Sugar</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-2xl font-bold font-display">100%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Purpose</p>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring" }}
          className="relative flex justify-center"
        >
          <div className="relative z-10 animate-float">
            <img 
              src={heroCan} 
              alt="YERDRINK Can" 
              className="w-full max-w-[400px] drop-shadow-[0_0_50px_rgba(204,255,41,0.3)] transform hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          {/* Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full z-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full z-0" />
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
