import { motion } from "framer-motion";
import { ArrowDown, Zap, Droplets, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/hero_background_with_yerba_mate_splash_and_energy_elements.png";
import logo from "@assets/Untitled_(Logo)_copy_1764825943898.png";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Yerba Mate Splash" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
      </div>

      <div className="container relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img 
            src={logo} 
            alt="Yerdrink Logo" 
            className="w-64 md:w-80 mx-auto mb-8 drop-shadow-[0_0_15px_rgba(132,204,22,0.5)]"
          />
          <h2 className="text-primary text-xl md:text-2xl font-bold tracking-widest uppercase mb-4 max-w-5xl mx-auto leading-relaxed">
            Yerba Mate + Coconut Water + Lime + Electrolytes = <br className="hidden md:block" /> Hydration + Clean Energy + Sparkling + Water Equity
          </h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-tight text-white mb-6 drop-shadow-2xl">
            MORE THAN<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-lime-300 to-primary">A MATE</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto mb-10 font-light">
            Hydration. Electrolytes. Clean Water Impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 py-6 rounded-full font-bold">
              Request Deck
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 text-lg px-8 py-6 rounded-full font-bold">
              Taste the Future
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
