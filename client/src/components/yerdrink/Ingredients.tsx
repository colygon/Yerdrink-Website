import { Leaf, Droplets, Zap, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import yerbaMateLeaves from "@/assets/images/yerba-mate-leaves.png";

const ingredients = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Yerba Mate",
    description: "Sustainably sourced from South America. Rich in antioxidants and natural caffeine."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Natural Caffeine",
    description: "160mg of clean caffeine. Comparable to a premium coffee, but smoother."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Zero Junk",
    description: "No artificial flavors, colors, or preservatives. Just pure, clean energy."
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Electrolytes",
    description: "Hydration support for active lifestyles and peak performance."
  }
];

const badges = ["No Sugar", "Vegan", "Gluten Free", "Non-GMO", "Keto Friendly"];

export default function Ingredients() {
  return (
    <section id="ingredients" className="py-20 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase italic">
              Clean Fuel. <br />
              <span className="text-primary text-outline-thick">No Compromise.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We stripped away the synthetic chemicals and loaded up on nature's most potent energy source.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {ingredients.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold font-display uppercase text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              {badges.map((badge, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-white hover:border-primary/50 transition-colors cursor-default"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-full min-h-[400px] flex items-center justify-center bg-black/20 rounded-3xl overflow-hidden border border-white/5"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
             <img 
               src={yerbaMateLeaves} 
               alt="Yerba Mate Leaves" 
               className="relative z-10 w-3/4 max-w-md drop-shadow-2xl hover:scale-105 transition-transform duration-700"
             />
             
             {/* Floating Badge */}
             <div className="absolute top-10 right-10 bg-black/80 backdrop-blur-md border border-primary/30 p-4 rounded-xl z-20">
               <p className="text-primary font-bold text-2xl">100%</p>
               <p className="text-xs text-white uppercase tracking-widest">Natural</p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
