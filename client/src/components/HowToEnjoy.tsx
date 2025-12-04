import { motion } from "framer-motion";
import cocktailImage from "@assets/generated_images/lighter_golden_cocktail_with_minimal_ice_showing_full_glass.png";

export default function HowToEnjoy() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="absolute inset-0 bg-yellow-500/20 blur-[100px] rounded-full transform scale-75" />
            <img 
              src={cocktailImage} 
              alt="Golden Yerdrink Cocktail" 
              className="relative z-10 w-full max-w-lg mx-auto rounded-3xl shadow-2xl border border-white/10 rotate-2 hover:rotate-0 transition-transform duration-700"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8 text-center lg:text-left"
          >
            <h2 className="text-5xl md:text-7xl font-display font-black text-primary leading-tight">
              HOW TO<br />ENJOY
            </h2>
            
            <div className="space-y-6 text-2xl font-light leading-relaxed text-zinc-200">
              <p>Drink it straight.</p>
              <p>Pour it over ice.</p>
              <p>Mix it up.</p>
              <p className="text-white font-bold">Or make it your own.</p>
            </div>

            <div className="pt-8 border-t border-white/20">
              <p className="text-3xl font-display font-bold italic text-secondary">
                It's more than a mate —<br />it's Yerdrink.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
