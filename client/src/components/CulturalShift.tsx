import { motion } from "framer-motion";
import { Moon, Sun, Music, Users } from "lucide-react";

export default function CulturalShift() {
  return (
    <section className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">THE CULTURAL SHIFT</h2>
          <p className="text-2xl text-primary font-medium">
            Gen Z & Millennials Are Redefining "Going Out"
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                <Moon className="text-purple-400" />
                The Old Way
              </h3>
              <p className="text-zinc-400 text-lg line-through decoration-red-500/50">
                Alcohol + Recovery. Feeling worse tomorrow.
              </p>
            </div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 backdrop-blur-md"
            >
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 text-primary">
                <Sun className="text-yellow-400" />
                The New Way
              </h3>
              <p className="text-white text-xl font-bold">
                Energy + Experience. Feeling better tomorrow.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, text: "Social Connection", sub: "Without the hangover" },
              { icon: Music, text: "Nightlife Ready", sub: "Stay charged all night" },
              { icon: Sun, text: "Functional Lift", sub: "Clean ingredients" },
              { icon: Moon, text: "Sparkling Alternative", sub: "Social signaling" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="aspect-square rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center p-4 hover:bg-white/10 transition-colors"
              >
                <item.icon className="w-8 h-8 mb-4 text-primary" />
                <h4 className="font-bold text-lg mb-2">{item.text}</h4>
                <p className="text-sm text-zinc-400">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
