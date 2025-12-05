import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function BusinessModel() {
  return (
    <section className="py-24 bg-zinc-900 text-white">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-8"
            >
              BUSINESS<br /><span className="text-primary">MODEL</span>
            </motion.h2>
            
            <div className="space-y-6">
              {[
                "Capital-efficient co-packing",
                "Asset-light brand + route scale",
                "Focus on margin + mission ROI",
                "DTC recurring revenue with social proof"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                  <span className="text-xl font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-800 p-10 rounded-3xl border border-zinc-700">
            <h3 className="text-2xl font-bold mb-8 text-zinc-300">TARGET UNIT ECONOMICS</h3>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold">COGS Target</span>
                  <span className="text-primary font-mono">$2.00 - $2.99</span>
                </div>
                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "30%" }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold">Wholesale (12-pack)</span>
                  <span className="text-primary font-mono">~$15 - $18</span>
                </div>
                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "60%" }}
                    className="h-full bg-secondary"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold">Retail MSRP (12-pack)</span>
                  <span className="text-primary font-mono">$24.99 - $29.99</span>
                </div>
                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    className="h-full bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
