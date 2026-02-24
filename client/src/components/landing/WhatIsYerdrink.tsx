import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Droplets, Check, Heart } from "lucide-react";

const ingredients = [
  { name: "Organic Green Yerba Mate Extract", description: "Plant-powered caffeine with naturally occurring antioxidants for smooth, sustained energy — no synthetic stimulants.", icon: "🌱" },
  { name: "Organic Performance Coconut Water", description: "Naturally rich in electrolytes like potassium to support hydration, muscle function, and recovery.", icon: "🥥" },
  { name: "Organic Lemon Juice Concentrate", description: "A natural source of vitamin C that adds bright flavor and antioxidant support.", icon: "🍋" },
  { name: "Organic Lime Juice Concentrate", description: "Packed with refreshing citrus oils and phytonutrients to support digestion and immune health.", icon: "🍈" },
  { name: "Magnesium Citrate from Seawater", description: "Highly bioavailable magnesium to support muscle performance, hydration balance, and nervous system health.", icon: "💧" },
  { name: "Organic Natural Damiana Extract", description: "A botanical traditionally used to support mood, focus, and overall vitality.", icon: "🌸" },
  { name: "Organic Erythritol", description: "A plant-based sweetener that delivers clean sweetness without added sugar or blood sugar spikes.", icon: "🍃" },
  { name: "Organic Turbinado Sugar", description: "Minimally processed raw cane sugar that retains natural molasses notes for a more balanced, less refined sweetness.", icon: "🍬" },
  { name: "Organic Molasses", description: "Contains trace minerals like iron and potassium while adding natural depth and richness.", icon: "🍯" },
  { name: "Organic Bourbon Vanilla Extract", description: "Real vanilla packed with antioxidant compounds that enhance flavor naturally.", icon: "🌼" },
  { name: "Ancient Ocean Himalayan Pink Salt", description: "Unrefined mineral salt that helps support electrolyte balance and proper hydration.", icon: "🧂" },
];

const deepSeaElectrolytes = [
  { name: "Deep Ocean Sourced", description: "Minerals harvested from pristine deep sea water, untouched by surface pollutants.", icon: Droplets },
  { name: "Superior Hydration", description: "Electrolytes that absorb faster and replenish deeper than synthetic alternatives.", icon: Zap },
  { name: "Natural Balance", description: "The perfect ratio of magnesium, potassium, and sodium — as nature intended.", icon: Heart },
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

type Tab = "ingredients" | "electrolytes";

export default function WhatIsYerdrink() {
  const [activeTab, setActiveTab] = useState<Tab>("ingredients");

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

            <div className="inline-flex bg-zinc-200 dark:bg-zinc-800 rounded-full p-1">
              <button
                data-testid="tab-ingredients"
                onClick={() => setActiveTab("ingredients")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeTab === "ingredients"
                    ? "bg-white dark:bg-zinc-900 text-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Ingredients
              </button>
              <button
                data-testid="tab-electrolytes"
                onClick={() => setActiveTab("electrolytes")}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeTab === "electrolytes"
                    ? "bg-white dark:bg-zinc-900 text-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Deep Sea Electrolytes
              </button>
            </div>
          </motion.div>

          {activeTab === "ingredients" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                {ingredients.map((ing, index) => (
                  <div
                    key={index}
                    className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-primary/50 transition-colors"
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{ing.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{ing.name}</h4>
                    <p className="text-sm text-muted-foreground">{ing.description}</p>
                  </div>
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
            </motion.div>
          )}

          {activeTab === "electrolytes" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-center text-sm font-bold tracking-widest uppercase mb-6" style={{ color: '#d4a017' }}>
                Sourced from the Deep
              </p>
              <p className="text-center text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-10">
                Naturally occurring minerals drawn from deep ocean water — rich in magnesium, potassium, and trace elements your body craves. No synthetic additives. Just what the sea provides.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {deepSeaElectrolytes.map((item, i) => (
                  <div
                    key={i}
                    className="text-center p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
                  >
                    <item.icon className="w-10 h-10 mx-auto mb-4" style={{ color: '#d4a017' }} />
                    <h4 className="text-xl font-bold mb-2">{item.name}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}
