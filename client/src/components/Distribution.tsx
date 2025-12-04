import { motion } from "framer-motion";
import { MapPin, Store, Globe, ShoppingBag } from "lucide-react";

export default function Distribution() {
  const phases = [
    {
      title: "PHASE 1: PILOT",
      icon: MapPin,
      items: [
        "Backstage at performance venues",
        "Community cultural events",
        "Local Restaurants & Bars",
        "Tech Offices",
        "Super Bowl & Large Special Events"
      ]
    },
    {
      title: "PHASE 2: REGIONAL",
      icon: Store,
      items: [
        "NorCal retail chains",
        "Bay Area wholesale routes",
        "DTC subscription + impact bundles",
        "Online Marketplace Expansion"
      ]
    },
    {
      title: "PHASE 3: SCALE",
      icon: Globe,
      items: [
        "National Retail Distribution",
        "Big venue partnerships",
        "NGO strategic alliances",
        "Global Impact Projects"
      ]
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-center">DISTRIBUTION STRATEGY</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((phase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-border bg-zinc-50 dark:bg-zinc-900 relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
              
              <phase.icon className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-display font-bold mb-6">{phase.title}</h3>
              
              <ul className="space-y-4">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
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
