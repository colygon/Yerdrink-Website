import { motion } from "framer-motion";
import canImage from "@assets/YerDrink_CANWORKS_Template2024_12ozSTD_1_1764825134419.jpg";
import backCanImage from "@assets/YerDrink_CANWORKS_Template2024_12ozSTD_3_1764825134419.jpg";

export default function Product() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 relative flex justify-center items-center gap-4"
          >
            <div className="absolute inset-0 bg-[#F3F0E6] rounded-full blur-[80px] scale-90 -z-10" />
            
            <img 
              src={canImage} 
              alt="Yerdrink Front" 
              className="w-1/2 max-w-[280px] drop-shadow-2xl hover:scale-105 transition-transform duration-500 z-10"
            />
             <img 
              src={backCanImage} 
              alt="Yerdrink Back" 
              className="w-1/2 max-w-[280px] drop-shadow-xl hover:scale-105 transition-transform duration-500 mt-12 -ml-12 opacity-90"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-10"
          >
            <div>
              <h2 className="text-5xl font-display font-normal text-[#1A3C28] mb-4">Pure & Organic</h2>
              <p className="text-2xl text-[#1A3C28]/70 font-serif italic">"Organic energy that hits clean. Hydration that hits back."</p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-[#F3F0E6] rounded-2xl border border-[#1A3C28]/10">
                  <h3 className="text-[#1A3C28] font-bold text-lg mb-1 font-display">THE BLEND</h3>
                  <p className="text-[#1A3C28]/80">Coconut Water + Lime + Yerba Mate</p>
                </div>
                <div className="p-6 bg-[#F3F0E6] rounded-2xl border border-[#1A3C28]/10">
                  <h3 className="text-[#1A3C28] font-bold text-lg mb-1 font-display">FUNCTION</h3>
                  <p className="text-[#1A3C28]/80">Hydration + Energy + Electrolytes</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display font-bold text-xl text-[#1A3C28]">Nutrition Highlights</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 border border-[#1A3C28]/20 rounded-xl">
                    <div className="text-2xl font-bold text-[#1A3C28]">30</div>
                    <div className="text-xs uppercase tracking-wider text-[#1A3C28]/60">Calories</div>
                  </div>
                  <div className="p-4 border border-[#1A3C28]/20 rounded-xl">
                    <div className="text-2xl font-bold text-[#1A3C28]">5g</div>
                    <div className="text-xs uppercase tracking-wider text-[#1A3C28]/60">Sugar</div>
                  </div>
                  <div className="p-4 border border-[#1A3C28]/20 rounded-xl">
                    <div className="text-2xl font-bold text-[#1A3C28]">100%</div>
                    <div className="text-xs uppercase tracking-wider text-[#1A3C28]/60">Organic</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
