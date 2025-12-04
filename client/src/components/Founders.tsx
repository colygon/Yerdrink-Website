import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function Founders() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">BUILT BY COMMUNITY</h2>
          <p className="text-xl text-muted-foreground">Experienced operators with lived values.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Adam */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background p-8 rounded-3xl border border-border shadow-sm"
          >
            <div className="w-24 h-24 bg-primary/20 rounded-full mb-6 flex items-center justify-center mx-auto md:mx-0">
              <User className="w-10 h-10 text-primary-dark" />
            </div>
            <h3 className="text-3xl font-display font-bold mb-2">Adam Swig</h3>
            <p className="text-primary font-bold mb-6">Co-Founder</p>
            <ul className="space-y-3 text-muted-foreground">
              <li>• 750+ cultural events produced since 2020</li>
              <li>• Built networks across music, nightlife & civic partners</li>
              <li>• Award Winner for philanthropy & diversity</li>
              <li>• 15,000+ person email list with high engagement</li>
            </ul>
          </motion.div>

          {/* Thomas */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background p-8 rounded-3xl border border-border shadow-sm"
          >
            <div className="w-24 h-24 bg-secondary/20 rounded-full mb-6 flex items-center justify-center mx-auto md:mx-0">
              <User className="w-10 h-10 text-secondary-dark" />
            </div>
            <h3 className="text-3xl font-display font-bold mb-2">Thomas Munn</h3>
            <p className="text-secondary font-bold mb-6">Co-Founder</p>
            <ul className="space-y-3 text-muted-foreground">
              <li>• 12+ years in the CPG business</li>
              <li>• Former Liquid Death, Firestone Walker, Long Drink</li>
              <li>• Deep experience in scaling beverage brands</li>
              <li>• Lived values: Hard work & The Golden Rule</li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
