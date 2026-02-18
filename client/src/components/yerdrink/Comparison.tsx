import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  {
    brand: "YERDRINK",
    isPrimary: true,
    features: [
      "Natural Caffeine (Yerba Mate)",
      "0g Sugar",
      "Funds Clean Water",
      "No Artificial Flavors",
      "Community Driven"
    ]
  },
  {
    brand: "Others",
    isPrimary: false,
    features: [
      "Synthetic Caffeine",
      "25g+ Sugar / Artificial Sweeteners",
      "Marketing Spend Only",
      "Chemical Aftertaste",
      "Corporate Profits"
    ]
  }
];

export default function Comparison() {
  return (
    <section className="py-20 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase italic">
            Why It's <span className="text-secondary">Different</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Don't settle for synthetic sludge. Upgrade your fuel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`rounded-3xl p-8 border ${
                item.isPrimary 
                  ? "bg-white/5 border-primary/50 shadow-[0_0_30px_rgba(204,255,41,0.1)] relative overflow-hidden" 
                  : "bg-transparent border-white/10 opacity-70"
              }`}
            >
              {item.isPrimary && (
                <div className="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Better Choice
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-8 uppercase font-display ${item.isPrimary ? "text-primary" : "text-muted-foreground"}`}>
                {item.brand}
              </h3>
              
              <ul className="space-y-4">
                {item.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    {item.isPrimary ? (
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                        <X className="w-4 h-4 text-red-500" />
                      </div>
                    )}
                    <span className={item.isPrimary ? "text-white font-medium" : "text-muted-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
