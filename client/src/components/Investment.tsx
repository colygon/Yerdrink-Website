import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PieChart, Rocket } from "lucide-react";

export default function Investment() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-40" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 rounded-full border border-primary/50 bg-primary/10 text-primary font-bold tracking-widest uppercase mb-8"
          >
            The Raise
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-display font-black mb-6">
            $500K - $2M
          </h2>
          <p className="text-2xl text-zinc-400 font-light">Seed / Bridge Round</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
            <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
              <PieChart className="text-primary" />
              Use of Funds
            </h3>
            <ul className="space-y-4">
              {[
                "Co-packing + first production run",
                "Branding, packaging, creative",
                "Retail pilots + experiential sampling",
                "Sales hires + early-stage team"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-zinc-300">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white text-black p-8 rounded-3xl border border-white/10 flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                <Rocket className="text-black" />
                Vision: 3-Year Roadmap
              </h3>
              <ul className="space-y-4">
                {[
                  "National retail presence + category leadership",
                  "10–100M cans annually, measurable impact",
                  "Recognized as the beverage that proves energy can hydrate",
                  "Successful exit or sustainable scale"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-lg font-medium">
                    <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-xs shrink-0 mt-1">{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
