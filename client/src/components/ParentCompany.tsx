import { motion } from "framer-motion";
import illustration from "@assets/Untitled_design_(4)_copy_3_1764837000998.png";

export default function ParentCompany() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto bg-zinc-50 dark:bg-zinc-900 rounded-[3rem] p-8 md:p-16 border border-border shadow-sm relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 tracking-tight">
                TOM ADAMS INC.
              </h2>
              <div className="w-20 h-1 bg-primary mb-8 mx-auto md:mx-0" />
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium">
                Tom Adams Inc. is a CPG (consumer packaged goods) beverage innovation and brand-building company building drinks that define new categories — functional products designed for modern culture, organic ingredients, bold flavor, and scalable innovation that performs in retail and real life.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/20 to-transparent rounded-full blur-2xl" />
                <img
                  src={illustration}
                  alt="Tom Adams Inc. Ingredients"
                  className="w-full h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
