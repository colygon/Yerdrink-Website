import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* The Problem */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-zinc-400">THE PROBLEM</h2>
            <div className="space-y-6">
              {[
                "Energy drinks dehydrate and cause sugar crashes",
                "Hydration drinks lack the functional lift needed",
                "Electrolyte drinks are full of artificial chemicals",
                "Legacy brands feel corporate and clinical"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-red-50 dark:bg-red-950/10 rounded-2xl border border-red-100 dark:border-red-900/30">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center shrink-0">
                    <X className="w-5 h-5 text-red-500" />
                  </div>
                  <p className="text-lg font-medium opacity-80">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* The Solution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
             <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] blur-2xl -z-10" />
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary">OUR SOLUTION</h2>
            <div className="space-y-6">
              {[
                "Organic sparkling hydration + clean yerba mate energy",
                "Plant-based electrolytes without the crash",
                "Bold flavor that signals lifestyle, not medicine",
                "Proceeds support global clean water projects"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-primary/20 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-primary-dark" />
                  </div>
                  <p className="text-xl font-bold">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
