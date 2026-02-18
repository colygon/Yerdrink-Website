import { motion } from "framer-motion";
import impactImage from "@assets/Untitled+design+(3)_1764826738982.webp";
import { Droplet, Globe, Heart } from "lucide-react";

export default function Mission() {
  return (
    <section id="mission" className="py-24 bg-blue-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img src={impactImage} alt="Clean Water Impact" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-bold text-lg">Project Location: Kenya, 2024</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8 order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/20 rounded-full backdrop-blur-sm text-sm font-bold tracking-wider mb-2">
              <Globe className="w-4 h-4" />
              OUR MISSION
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-black leading-none">
              HYDRATE HERE.<br />
              <span className="text-blue-200">WELLS BUILT THERE.</span>
            </h2>
            
            <p className="text-xl text-blue-50 max-w-xl leading-relaxed font-medium">
              Every can of Yerdrink helps bring clean water to communities in need. We believe beverage can be a force multiplier for community and global good.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/20">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Droplet className="w-6 h-6 text-blue-300" />
                  <h3 className="text-3xl font-bold">1 CAN</h3>
                </div>
                <p className="text-blue-100">Contributes directly to sustainable water infrastructure projects.</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-6 h-6 text-blue-300" />
                  <h3 className="text-3xl font-bold">100%</h3>
                </div>
                <p className="text-blue-100">Transparent impact tracking. Know exactly where your impact goes.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
