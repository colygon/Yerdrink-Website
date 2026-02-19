import { motion } from "framer-motion";
import { Zap, Droplets, Leaf, Battery } from "lucide-react";
import saltImage from "@assets/generated_images/pink_himalayan_salt_and_white_mineral_powder_artistic_composition.png";

const benefits = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Clean Energy",
    description: "90mg of natural caffeine from organic yerba maté. No jitters, no crash.",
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
            The Modern Energy Standard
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px] lg:h-[600px] group"
          >
            <img 
              src={saltImage} 
              alt="Natural Ingredients" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-3xl font-display font-bold mb-2">Nature's Electrolytes</h3>
              <p className="text-white/80 text-lg">Powered by Pink Himalayan Salt, Magnesium, and Potassium for optimal hydration.</p>
            </div>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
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
        </div>
      </div>
    </section>
  );
}
