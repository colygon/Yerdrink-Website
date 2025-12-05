import { motion } from "framer-motion";
import { CheckCircle, DollarSign, TrendingUp, Briefcase } from "lucide-react";

export default function BusinessModel() {
  return (
    <section className="py-32 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-8"
            >
              BUSINESS <span className="text-primary">MODEL</span>
            </motion.h2>
            <p className="text-xl text-muted-foreground mb-12">
              Multiple revenue streams bridging education, entertainment, and corporate training.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Ticketed Live Events", desc: "$5k–$20k per show revenue" },
                { title: "Corporate Trainings", desc: "$10k–$50k per session (High Margin)" },
                { title: "Sponsorships", desc: "Tech & Consumer Brands ($10k–$100k+)" },
                { title: "Online Academy", desc: "Recurring subscription income" },
                { title: "Merchandise", desc: "30–50% margins on branded gear" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div className="mt-1">
                    <CheckCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
            
            <h3 className="text-2xl font-bold mb-8 text-white relative z-10">PROJECTED ECONOMICS</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="p-6 bg-black/50 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-2">
                  <TrendingUp className="w-8 h-8 text-green-500" />
                  <span className="text-lg font-bold">Breakeven Speed</span>
                </div>
                <p className="text-3xl font-display font-bold">6–10 Shows</p>
                <p className="text-sm text-muted-foreground mt-1">Rapid ROI through low asset intensity</p>
              </div>

              <div className="p-6 bg-black/50 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-2">
                  <Briefcase className="w-8 h-8 text-blue-500" />
                  <span className="text-lg font-bold">Corporate Upsell</span>
                </div>
                <p className="text-3xl font-display font-bold">5x Multiplier</p>
                <p className="text-sm text-muted-foreground mt-1">One corporate client = 5 sold out shows</p>
              </div>

              <div className="p-6 bg-primary/20 rounded-2xl border border-primary/30">
                <p className="font-bold text-lg text-primary-foreground text-center italic">
                  "Edutainment is the massive growth sector of the AI era."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
