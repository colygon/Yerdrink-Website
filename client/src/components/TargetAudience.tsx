import { motion } from "framer-motion";

export default function TargetAudience() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">WHO IS THIS FOR?</h2>
          <p className="text-xl text-muted-foreground">Everyone who wants AI skills but hates boring tech education.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Creatives & Artists",
            "Entrepreneurs",
            "Gen Z & Millennials",
            "Marketing Teams",
            "Non-profit Leaders",
            "Tech Professionals",
            "Students"
          ].map((item, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-lg font-medium hover:bg-white/10 hover:border-primary/50 transition-all cursor-default"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
