import { motion } from "framer-motion";
import { TrendingUp, Activity, Globe, Zap } from "lucide-react";

export default function Opportunity() {
  const stats = [
    {
      icon: TrendingUp,
      value: "$300B+",
      label: "Global Functional Beverage Market",
      color: "text-primary"
    },
    {
      icon: Zap,
      value: "Growth",
      label: "Fastest converging subcategory: Hydration + Energy",
      color: "text-secondary"
    },
    {
      icon: Activity,
      value: "Consumer Shift",
      label: "Moving to Clean, Organic & Low Sugar",
      color: "text-accent"
    },
    {
      icon: Globe,
      value: "Mission",
      label: "Demand for purpose-driven brands",
      color: "text-blue-400"
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">THE OPPORTUNITY</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The intersection of energy, hydration, and social impact is where the next billion-dollar brand will be built.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-border shadow-lg hover:shadow-xl transition-shadow"
            >
              <stat.icon className={`w-12 h-12 ${stat.color} mb-6`} />
              <h3 className="text-4xl font-display font-bold mb-2">{stat.value}</h3>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
