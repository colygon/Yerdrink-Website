import { motion } from "framer-motion";

export default function Press() {
  return (
    <section className="py-20 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800">
      <div className="container px-4 mx-auto text-center">
        <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-8">
          Featured In
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Placeholders for Press Logos - Using text for now as no assets were found */}
          {["BevNET", "Forbes", "Hypebeast", "Business Insider"].map((name, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-2xl md:text-3xl font-display font-black text-zinc-300 hover:text-primary cursor-default"
            >
              {name}
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-sm text-muted-foreground">
          <a href="mailto:press@yerdrink.com" className="hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5">
            For press inquiries: press@yerdrink.com
          </a>
        </div>
      </div>
    </section>
  );
}
