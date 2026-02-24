import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

export default function WhyItsDifferent() {
  const differentiators = [
    {
      title: "Caffeine",
      yerdrink: "90mg Natural (Mate)",
      others: "200mg+ Synthetic",
      description: "Balanced energy without the jitters or crash."
    },
    {
      title: "Sugar",
      yerdrink: "5g Real Organic Cane",
      others: "20g+ or Artificial",
      description: "Just enough sweetness, no chemical aftertaste."
    },
    {
      title: "Ingredients",
      yerdrink: "Simple & Pronounceable",
      others: "Lab-Made Chemicals",
      description: "Fuel your body with food, not formulas."
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px]" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-6">Energy Drinks are Dead.</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Energy Drinks are Dead. We redesigned energy from the ground up. No synthetic caffeine, no crash, no questionable ingredients. Just pure plant-powered performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-3xl p-8 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-6 text-zinc-300 border-b border-zinc-800 pb-4">{item.title}</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-1 text-primary">
                    <Check className="w-5 h-5" />
                    <span className="font-bold text-lg">Yerdrink</span>
                  </div>
                  <p className="text-xl font-display font-bold text-white pl-7">{item.yerdrink}</p>
                </div>
                
                <div className="opacity-50">
                  <div className="flex items-center gap-2 mb-1 text-zinc-500">
                    <X className="w-5 h-5" />
                    <span className="font-bold text-lg">The Others</span>
                  </div>
                  <p className="text-lg pl-7">{item.others}</p>
                </div>

                <p className="text-sm text-zinc-400 pt-4 border-t border-zinc-800 mt-4">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
