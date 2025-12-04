import { motion } from "framer-motion";
import { Moon, Sun, Music, Users, TrendingUp, Heart, ShieldCheck, Globe } from "lucide-react";
import logo from "@assets/Untitled_(Logo)_copy_1764825943898.png";

export default function CulturalShift() {
  return (
    <section className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">THE CULTURAL SHIFT</h2>
          <p className="text-xl text-primary font-medium">
            Gen Z & Millennials Are Redefining "Going Out"
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Column 1: The Shift */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm h-full">
              <h3 className="text-3xl font-display font-bold mb-8 flex items-center gap-3 text-white">
                <Users className="text-primary" />
                Redefining Social
              </h3>
              <ul className="space-y-6">
                {[
                  "Less alcohol consumption than prior generations",
                  "Shift toward functional lift + clean ingredients",
                  "Social experiences that enhance, not detract",
                  "Energy that flows beyond you: drinks with purpose"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-lg text-zinc-300 font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Column 2: Why Now */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
              
              <h3 className="text-3xl font-display font-bold mb-8 flex items-center gap-3 text-white">
                <TrendingUp className="text-secondary" />
                Why Now
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 bg-zinc-800 rounded-xl shrink-0 h-fit">
                    <ShieldCheck className="text-green-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Health-Consciousness</h4>
                    <p className="text-zinc-400">All-time high: younger consumers scrutinize ingredients + nutrition.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-zinc-800 rounded-xl shrink-0 h-fit">
                    <TrendingUp className="text-blue-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Market Growth</h4>
                    <p className="text-zinc-400">Functional beverage growing double-digits; non-alcoholic outpacing alcohol.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-zinc-800 rounded-xl shrink-0 h-fit">
                    <Heart className="text-red-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Values-Driven</h4>
                    <p className="text-zinc-400">Demand for mission-aligned brands: consumers prefer companies doing good.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center gap-6 text-center"
        >
          <img 
            src={logo} 
            alt="Yerdrink Logo" 
            className="w-48 md:w-64 drop-shadow-lg"
          />
          <p className="text-3xl md:text-5xl font-display font-black text-white leading-tight">
            NOT AN ALTERNATIVE — <br className="hidden md:block" />IT'S THE NEW NORM.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
