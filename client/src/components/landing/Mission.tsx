import { motion } from "framer-motion";
import { Droplet, Globe, Heart } from "lucide-react";

export default function Mission() {
  return (
    <section id="mission" className="py-24 bg-blue-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/20 rounded-full backdrop-blur-sm text-sm font-bold tracking-wider mb-2">
              <Globe className="w-4 h-4" />
              GIVING BACK
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-black leading-none">
              HYDRATE HERE.<br />
              <span className="text-blue-200">WELLS BUILT THERE.</span>
            </h2>
            
            <p className="text-xl text-blue-50 max-w-xl mx-auto leading-relaxed font-medium text-center">
              Every can of Yerdrink helps bring clean water to communities in need. We believe beverage can be a force multiplier for community and global good.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/20 text-left">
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
