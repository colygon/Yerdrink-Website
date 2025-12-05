import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Globe, Trophy } from "lucide-react";

export default function MarketBreakouts() {
  const breakouts = [
    {
      name: "Celsius",
      desc: "Fitness energy drink",
      val: "$10B Valuation",
      year: "2025",
      color: "bg-zinc-900 text-white border-zinc-700"
    },
    {
      name: "Poppi",
      desc: "Prebiotic soda",
      val: "$1.95B Acquisition",
      sub: "Sold to Pepsi (2025)",
      color: "bg-pink-500 text-white border-pink-400"
    },
    {
      name: "Liquid Death",
      desc: "Canned water",
      val: "$1B+ Valuation",
      year: "Est.",
      color: "bg-black text-white border-white/20"
    }
  ];

  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800">
      <div className="container px-4 mx-auto">
        
        {/* Breakouts Row */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-12 text-center"
          >
            NON-ALCOHOLIC <span className="text-primary">BREAKOUTS</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {breakouts.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`p-8 rounded-3xl border shadow-xl ${item.color} relative overflow-hidden group`}
              >
                <div className="relative z-10">
                  <h3 className="text-3xl font-display font-black mb-2">{item.name}</h3>
                  <p className="opacity-80 mb-6 font-medium text-lg">{item.desc}</p>
                  <div className="inline-block px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <p className="text-2xl font-bold">{item.val}</p>
                    {item.sub && <p className="text-xs opacity-70 mt-1">{item.sub}</p>}
                  </div>
                </div>
                <TrendingUp className="absolute top-4 right-4 w-8 h-8 opacity-20" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Yerba Mate Market Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              YERBA MATE<br />MARKET LEADERSHIP
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <Globe className="w-6 h-6 text-primary-dark" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Global Market Size</h4>
                  <p className="text-2xl font-display font-bold text-primary">$2.17 Billion</p>
                  <p className="text-muted-foreground">Projected 2025 (5-7% CAGR)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <Trophy className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">The Giant to Beat</h4>
                  <p className="text-lg">Guayakí dominates <span className="font-bold text-red-600">86%</span> of retail market share.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-border shadow-lg relative"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full" />
            <h3 className="text-2xl font-bold mb-6">The Opportunity Gap</h3>
            
            <div className="space-y-4 mb-8">
              <p className="text-lg font-medium text-muted-foreground">
                While brands like <span className="text-foreground font-bold">Clean Cause, Yachak, and Mateína</span> are scaling, the category lacks a true lifestyle contender.
              </p>
              <div className="p-6 bg-secondary/10 rounded-xl border border-secondary/20">
                <p className="font-bold text-secondary-dark text-lg">
                  "Functional benefits + Mission-driven positioning is still massively underserved."
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div className="h-2 flex-1 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full w-[14%] bg-primary" />
              </div>
              <span className="text-sm font-bold text-muted-foreground">14% Market Open</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
