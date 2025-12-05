import { motion } from "framer-motion";
import { User } from "lucide-react";
import foundersImage from "@assets/IMG_7089_1764833854156.jpg";
import lunaImage from "@assets/Untitled_design_(4)_copy_2_1764834721337.png";
import willieImage from "@assets/IMG_6418_1764835739435.jpg";

export default function Founders() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
      <div className="container px-4 mx-auto relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">BUILT BY COMMUNITY</h2>
          <p className="text-xl text-muted-foreground">Experienced operators with lived values.</p>
        </motion.div>

        {/* Group Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto mb-16"
        >
          <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-zinc-800 rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src={foundersImage} 
              alt="Adam and Thomas" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 relative z-10">
          
          {/* Adam Column */}
          <div className="flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-background p-8 rounded-3xl border border-border shadow-sm flex flex-col items-center md:items-start text-center md:text-left h-full"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-full mb-6 flex items-center justify-center mx-auto md:mx-0">
                <User className="w-8 h-8 text-primary-dark" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-2">Adam Swig</h3>
              <p className="text-primary font-bold mb-6">Co-Founder</p>
              <ul className="space-y-3 text-muted-foreground text-left w-full">
                <li>• 750+ cultural events produced since 2020</li>
                <li>• Super Connector: Built networks across music, nightlife & civic partners</li>
                <li>• Award Winner for philanthropy & diversity through his non profit Value Culture <a href="https://www.valueculture.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.valueculture.org</a></li>
                <li>• 25,000+ subscriber network with top-tier engagement and audience trust</li>
                <li>• Fun fact: Willie Mays was one of Adam’s closest friends (and greatest mentors)</li>
              </ul>
            </motion.div>

            {/* Willie Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center"
            >
              <div className="w-48 md:w-64 relative">
                <img 
                  src={willieImage} 
                  alt="Willie Mays" 
                  className="w-full h-auto object-contain drop-shadow-xl rounded-2xl -rotate-2 hover:rotate-0 transition-transform duration-300"
                />
                <div className="absolute -left-4 -bottom-4 bg-white dark:bg-zinc-800 px-4 py-2 rounded-full shadow-lg border border-border rotate-6">
                  <p className="font-display font-bold text-primary text-sm">The Legend ⚾️</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Thomas Column */}
          <div className="flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-background p-8 rounded-3xl border border-border shadow-sm flex flex-col items-center md:items-start text-center md:text-left h-full"
            >
              <div className="w-16 h-16 bg-secondary/20 rounded-full mb-6 flex items-center justify-center mx-auto md:mx-0">
                <User className="w-8 h-8 text-secondary-dark" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-2">Thomas Munn</h3>
              <p className="text-secondary font-bold mb-6">Co-Founder</p>
              <ul className="space-y-3 text-muted-foreground text-left w-full">
                <li>• 12+ years in the CPG business</li>
                <li>• Former Liquid Death, Firestone Walker, Long Drink</li>
                <li>• Deep experience in scaling beverage brands</li>
                <li>• Lived values: Hard work & The Golden Rule</li>
                <li>• Doggy Daddy to Luna the Marina's favorite bull dog</li>
              </ul>
            </motion.div>

            {/* Luna Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center"
            >
              <div className="w-48 md:w-64 relative">
                <img 
                  src={lunaImage} 
                  alt="Luna the Bulldog" 
                  className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute -right-4 -top-4 bg-white dark:bg-zinc-800 px-4 py-2 rounded-full shadow-lg border border-border -rotate-12">
                  <p className="font-display font-bold text-primary text-sm">The Luna 🐾</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
