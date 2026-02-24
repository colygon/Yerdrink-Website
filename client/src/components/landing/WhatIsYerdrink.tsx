import { motion } from "framer-motion";
import { Zap, Droplets, Leaf, Battery, Check, Heart } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Clean Energy",
    description: "90mg of natural caffeine from organic yerba mate. No jitters, no crash.",
    color: "bg-yellow-400/10 text-yellow-400"
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Superior Hydration",
    description: "Packed with electrolytes from coconut water and pink Himalayan salt.",
    color: "bg-blue-400/10 text-blue-400"
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Organic Ingredients",
    description: "USDA Organic certified ingredients you can actually pronounce.",
    color: "bg-amber-600/10 text-amber-600"
  },
  {
    icon: <Battery className="w-6 h-6" />,
    title: "Functional Focus",
    description: "Enhances mental clarity and physical performance naturally.",
    color: "bg-primary/10 text-primary"
  }
];

const ingredients = [
  { name: "Organic Yerba Mate", description: "South American super-leaf providing balanced energy and antioxidants.", icon: "🍃" },
  { name: "Coconut Water", description: "Nature's sports drink, packed with potassium for hydration.", icon: "🥥" },
  { name: "Pink Himalayan Salt", description: "Essential trace minerals to replenish what you sweat out.", icon: "🧂" },
  { name: "Real Lime Juice", description: "Fresh, zesty flavor without artificial additives.", icon: "🍋" }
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

const electrolytes = [
  {
    icon: Droplets,
    title: "Deep Ocean Sourced",
    desc: "Minerals harvested from pristine deep sea water, untouched by surface pollutants.",
  },
  {
    icon: Zap,
    title: "Superior Hydration",
    desc: "Electrolytes that absorb faster and replenish deeper than synthetic alternatives.",
  },
  {
    icon: Heart,
    title: "Natural Balance",
    desc: "The perfect ratio of magnesium, potassium, and sodium — as nature intended.",
  },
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-zinc-100 dark:border-zinc-800"
            >
              <div className={`w-14 h-14 rounded-2xl ${benefit.color} flex items-center justify-center mb-6`}>
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <div id="ingredients" className="mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h3 className="text-3xl md:text-4xl font-display font-black mb-4 uppercase">
              What's Inside <span className="text-primary">Matters</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              We believe in transparency. No hidden blends, no chemical names you can't read. Just real, organic ingredients that work with your body.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {ingredients.map((ing, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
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

        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#d4a017' }}>
              Sourced from the Deep
            </p>
            <h3 className="text-3xl md:text-4xl font-display font-black mb-4">
              DEEP SEA ELECTROLYTES
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Naturally occurring minerals drawn from deep ocean water — rich in magnesium, potassium, and trace elements your body craves. No synthetic additives. Just what the sea provides.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {electrolytes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
              >
                <item.icon className="w-10 h-10 mx-auto mb-4" style={{ color: '#d4a017' }} />
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
