import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PieChart } from "lucide-react";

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
            Investment Opportunity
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
                "Co-packing + First Production Run",
                "Branding + Packaging Refinement",
                "Retail Pilots + Samplings",
                "Sales Hires + Early Scale Staff",
                "General Operating + Biz Dev"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-zinc-300">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white text-black p-8 rounded-3xl border border-white/10 flex flex-col justify-center">
            <h3 className="text-2xl font-display font-bold mb-6">Investor Tiers</h3>
            <div className="space-y-6">
              <div className="border-b border-black/10 pb-4">
                <span className="block text-sm font-bold text-zinc-500 uppercase tracking-wider mb-1">Friends & Impact Angels</span>
                <span className="text-3xl font-black">$5K - $10K</span>
              </div>
              <div className="border-b border-black/10 pb-4">
                <span className="block text-sm font-bold text-zinc-500 uppercase tracking-wider mb-1">Early Believers</span>
                <span className="text-3xl font-black">$25K - $100K</span>
              </div>
              <div>
                <span className="block text-sm font-bold text-zinc-500 uppercase tracking-wider mb-1">Strategic Angels</span>
                <span className="text-3xl font-black">$250K+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
