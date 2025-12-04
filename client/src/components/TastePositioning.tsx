import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";

export default function TastePositioning() {
  return (
    <section className="py-24 bg-lime-50 dark:bg-lime-950/20 relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-7xl font-display font-black mb-8 text-primary-dark">
            TASTE THE <span className="text-primary">SPARK</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <div className="space-y-8 text-left">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm">
                  <Sparkles className="w-6 h-6 text-lime-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Bright & Clean</h3>
                  <p className="text-muted-foreground text-lg">Citrus-forward sparkle that wakes up your palate.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm">
                  <Zap className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Light Tropical Finish</h3>
                  <p className="text-muted-foreground text-lg">Subtle coconut undertones that smooth out the edge.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl rotate-2 border-4 border-primary/20">
              <h3 className="text-xl font-bold text-center mb-6 uppercase tracking-widest text-muted-foreground">Flavor Profile</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2 font-bold">
                    <span>Refreshing</span>
                    <span>10/10</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2 font-bold">
                    <span>Sweetness</span>
                    <span>3/10</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "30%" }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="h-full bg-yellow-400"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2 font-bold">
                    <span>Kick</span>
                    <span>8/10</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "80%" }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="h-full bg-red-400"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-8 text-center font-display font-bold text-xl italic">
                "A drink that feels uplifting, not heavy."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
