import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/vibe_code_tour_hero_image.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function VibeHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
        <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay z-10" />
        <img 
          src={heroImage} 
          alt="Vibe Code Tour Atmosphere" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="container px-4 mx-auto relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-primary mb-6">
            The National Tour 2025
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter mb-6 leading-none">
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary">VIBE CODE</span><br />
            TOUR™
          </h1>
          <p className="text-xl md:text-3xl font-light text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
            "The future isn’t coded. <span className="text-white font-bold italic">It’s vibed.</span>"
          </p>
          
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-12">
            Learn to talk to AI the way artists talk to inspiration. A live experience at the intersection of tech, culture, and creativity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="h-14 px-8 rounded-full bg-white text-black hover:bg-white/90 text-lg font-bold w-full sm:w-auto">
              Find a Show Near You
            </Button>
            <Button variant="outline" className="h-14 px-8 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white text-lg font-bold w-full sm:w-auto gap-2">
              What is Vibe Coding? <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
          <div className="w-1 h-3 bg-current rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
