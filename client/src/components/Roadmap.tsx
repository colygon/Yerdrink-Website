import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function Roadmap() {
  return (
    <section className="py-32 bg-zinc-950 border-y border-white/5">
      <div className="container px-4 mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-display font-bold mb-16 text-center"
        >
          EXPANSION <span className="text-secondary">ROADMAP</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {[
            {
              phase: "PHASE 1",
              title: "Local + Regional",
              time: "3–6 Months",
              locs: ["San Francisco", "Bay Area Venues", "Stanford / Berkeley"],
              color: "border-primary"
            },
            {
              phase: "PHASE 2",
              title: "National Tour",
              time: "6–18 Months",
              locs: ["Los Angeles", "Austin", "NYC", "Chicago", "Seattle"],
              color: "border-secondary"
            },
            {
              phase: "PHASE 3",
              title: "Global",
              time: "18–36 Months",
              locs: ["London", "Berlin", "Tokyo", "Vibe Code Festival"],
              color: "border-purple-500"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className={`w-6 h-6 rounded-full bg-background border-4 ${item.color} mx-auto mb-8 relative z-10`} />
              
              <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-3xl text-center hover:border-white/20 transition-colors">
                <span className="text-xs font-bold tracking-widest opacity-50 mb-2 block">{item.phase}</span>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-primary mb-6">{item.time}</p>
                
                <ul className="space-y-3">
                  {item.locs.map((loc, j) => (
                    <li key={j} className="flex items-center justify-center gap-2 text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {loc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
