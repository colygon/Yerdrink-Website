import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ingredients = [
  { name: "Organic Green Yerba Mate Extract", description: "Plant-powered caffeine with naturally occurring antioxidants for smooth, sustained energy — no synthetic stimulants.", icon: "🌱" },
  { name: "Organic Performance Coconut Water", description: "Naturally rich in electrolytes like potassium to support hydration, muscle function, and recovery.", icon: "🥥" },
  { name: "Organic Lemon Juice Concentrate", description: "A natural source of vitamin C that adds bright flavor and antioxidant support.", icon: "🍋" },
  { name: "Organic Lime Juice Concentrate", description: "Packed with refreshing citrus oils and phytonutrients to support digestion and immune health.", icon: "🍈" },
  { name: "Magnesium Citrate from Deep Sea Electrolytes", description: "Highly bioavailable magnesium to support muscle performance, hydration balance, and nervous system health.", icon: "💧" },
  { name: "Organic Natural Damiana Extract", description: "A botanical traditionally used to support mood, focus, and overall vitality.", icon: "🌸" },
  { name: "Organic Erythritol", description: "A plant-based sweetener that delivers clean sweetness without added sugar or blood sugar spikes.", icon: "🍃" },
  { name: "Organic Turbinado Sugar", description: "Minimally processed raw cane sugar that retains natural molasses notes for a more balanced, less refined sweetness.", icon: "🍬" },
  { name: "Organic Molasses", description: "Contains trace minerals like iron and potassium while adding natural depth and richness.", icon: "🍯" },
  { name: "Organic Vanilla Extract", description: "Real vanilla packed with antioxidant compounds that enhance flavor naturally.", icon: "🌼" },
  { name: "Ancient Ocean Himalayan Pink Salt", description: "Unrefined mineral salt that helps support electrolyte balance and proper hydration.", icon: "🧂" },
];

const badges = [
  "Gluten Free",
  "Vegan",
  "Non-GMO",
  "Kosher",
  "Soy Free",
  "No Artificial Colors",
  "No Preservatives"
];

export default function WhatIsYerdrink() {

  return (
    <section id="about" className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-950">
      <div className="container px-4 mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 bg-primary/10 text-primary-dark font-bold rounded-full text-sm mb-4 tracking-wider border border-primary/20"
          >
            WHAT IS YERDRINK?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Energy Drinks are Dead.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground"
          >
            We redesigned energy from the ground up. No synthetic caffeine, no crash, no questionable ingredients. Just pure plant-powered performance.
          </motion.p>
        </div>

        <div id="ingredients">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h3 className="text-3xl md:text-4xl font-display font-black mb-4 uppercase">
              What's Inside <span className="text-primary">Matters</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              We believe in transparency. No hidden blends, no chemical names you can't read. Just real, organic ingredients that work with your body.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {ingredients.map((ing, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-primary/50 transition-colors"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{ing.icon}</div>
                <h4 className="font-bold text-lg mb-2">{ing.name}</h4>
                <p className="text-sm text-muted-foreground">{ing.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {badges.map((badge, i) => (
              <span 
                key={i} 
                className="inline-flex items-center px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
              >
                <Check className="w-3 h-3 mr-1.5 text-primary" />
                {badge}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
