import { motion } from "framer-motion";
import impactBadge from "@assets/Screenshot_2025-12-03_at_7.21.42_PM_1764825134420.png";

export default function Impact() {
  return (
    <section className="py-24 bg-[#1A3C28] text-[#F3F0E6] relative overflow-hidden">
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8 text-center lg:text-left"
          >
            <div className="inline-block px-4 py-1 bg-[#F3F0E6]/10 rounded-full backdrop-blur-sm text-sm font-bold tracking-wider mb-4">
              OUR MISSION
            </div>
            <h2 className="text-5xl md:text-7xl font-display leading-none">
              HYDRATE HERE.<br />
              <span className="text-[#F3F0E6]/60 font-serif italic">WELLS BUILT THERE.</span>
            </h2>
            <p className="text-xl text-[#F3F0E6]/80 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Every can of Yerdrink helps bring clean water to communities in need. We believe beverage can be a force multiplier for community and global good.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#F3F0E6]/20">
              <div>
                <h3 className="text-4xl font-display mb-2">1 CAN</h3>
                <p className="text-[#F3F0E6]/60">Contributes directly to infrastructure.</p>
              </div>
              <div>
                <h3 className="text-4xl font-display mb-2">100%</h3>
                <p className="text-[#F3F0E6]/60">Transparent impact tracking.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 360 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-[#F3F0E6]/5 rounded-full blur-3xl animate-pulse" />
              <img 
                src={impactBadge} 
                alt="Yerdrink Impact Badge" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
