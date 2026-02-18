import { Zap, Activity, Heart } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Clean Energy",
    description: "Powered by organic Yerba Mate for a smooth, sustained boost without the jittery spike."
  },
  {
    icon: <Activity className="w-8 h-8 text-secondary" />,
    title: "No Crash Formula",
    description: "Natural caffeine and adaptogens keep you focused and energized, with zero crash afterwards."
  },
  {
    icon: <Heart className="w-8 h-8 text-red-500" />,
    title: "Social Impact",
    description: "Every can sold directly funds clean water projects. Drink energy, build wells."
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase italic">
            What is <span className="text-primary">YERDRINK?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The first energy drink designed for the modern creator. Clean ingredients, real purpose, and a community that gives back.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-card border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-colors group"
            >
              <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 font-display uppercase">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
