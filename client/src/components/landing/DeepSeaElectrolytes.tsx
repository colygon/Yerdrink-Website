import { motion } from "framer-motion";
import deepSeaImage from "@/assets/images/deep-sea-electrolytes.png";
import { Droplets, Zap, Heart } from "lucide-react";

export default function DeepSeaElectrolytes() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={deepSeaImage}
          alt="Deep sea electrolytes"
          className="w-full h-full object-cover opacity-40"
          data-testid="img-deep-sea"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      </div>

      <div className="relative z-10 container px-4 mx-auto py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#d4a017' }}>
            Sourced from the Deep
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-black mb-6">
            DEEP SEA<br className="sm:hidden" /> ELECTROLYTES
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            Naturally occurring minerals drawn from deep ocean water — rich in magnesium, potassium, and trace elements your body craves. No synthetic additives. Just what the sea provides.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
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
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <item.icon className="w-10 h-10 mx-auto mb-4" style={{ color: '#d4a017' }} />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
