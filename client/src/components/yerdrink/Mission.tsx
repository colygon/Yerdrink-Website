import { motion } from "framer-motion";
import missionWater from "@/assets/images/mission-water.png";
import { Button } from "@/components/ui/button";

export default function Mission() {
  return (
    <section id="mission" className="relative min-h-[80vh] flex items-center overflow-hidden py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={missionWater} 
          alt="Clean water mission" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-secondary/30">
            Our Purpose
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-[0.9] uppercase italic">
            Drink Energy. <br />
            <span className="text-secondary text-outline-thick">Build Wells.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-light leading-relaxed">
            Every case of YERDRINK funds clean water projects in communities that need it most. This isn't charity—it's our business model.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10 border-t border-white/20 pt-8">
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary font-display">12</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">Wells Funded</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary font-display">5K+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">Lives Impacted</p>
            </div>
          </div>

          <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 rounded-full h-14 px-8 text-lg">
            See Our Impact
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
