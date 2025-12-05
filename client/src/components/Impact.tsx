import { motion } from "framer-motion";
import impactImage from "@assets/Untitled+design+(3)_1764826738982.webp";
import arrowIcon from "@assets/(↔)_1764921360877.png";

export default function Impact() {
  return (
    <section className="py-24 bg-secondary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent opacity-20"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-white/20 rounded-full backdrop-blur-sm text-sm font-bold tracking-wider mb-4">
              OUR MISSION
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-black leading-none">
              HYDRATE HERE.<br />
              <span className="text-white/70">WELLS BUILT THERE.</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-xl leading-relaxed">
              Every can of Yerdrink helps bring clean water to communities in need. We believe beverage can be a force multiplier for community and global good.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/20">
              <div>
                <h3 className="text-4xl font-bold mb-2">1 CAN</h3>
                <p className="text-blue-200">Contributes directly to infrastructure projects.</p>
              </div>
              <div>
                <h3 className="text-4xl font-bold mb-2">100%</h3>
                <p className="text-blue-200">Transparent impact tracking and reporting.</p>
              </div>
            </div>
            
            <div className="pt-8 flex flex-col items-center justify-center gap-4">
              <p className="text-2xl md:text-3xl font-display font-black italic tracking-wide text-white/90">
                HYDRATE YOURSELF
              </p>
              <img 
                src={arrowIcon} 
                alt="Arrow Icon" 
                className="w-12 h-12 invert brightness-0"
              />
              <p className="text-2xl md:text-3xl font-display font-black italic tracking-wide text-white/90">
                HYDRATE OTHERS
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src={impactImage} alt="Clean Water Impact" className="w-full h-auto" />
            </div>
          </motion.div>

        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent opacity-10"></div>
    </section>
  );
}
