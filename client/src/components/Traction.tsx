import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Traction() {
  const items = [
    "Prototype tastings completed",
    "Retail interest conversations",
    "Venue/beverage partnership pilots starting",
    "Community impact story resonating strongly",
    "Can Design Complete",
    "Can quote complete",
    "Copacker quotes secured"
  ];

  return (
    <section className="py-24 bg-zinc-50 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
             <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">EARLY TRACTION</h2>
             <div className="space-y-4">
               {items.map((item, i) => (
                 <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-zinc-100 shadow-sm"
                 >
                   <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                     <CheckCircle2 className="w-5 h-5 text-green-600" />
                   </div>
                   <span className="text-lg font-bold text-zinc-800">{item}</span>
                 </motion.div>
               ))}
             </div>
          </div>
          
          <div className="flex-1 relative h-full min-h-[400px] w-full bg-zinc-900 rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -mr-16 -mt-16 pointer-events-none" />
            
            <div>
              <h3 className="text-2xl font-bold mb-2 text-primary">Pilot Phase</h3>
              <p className="text-zinc-400">Current Status: Execution</p>
            </div>

            <div className="space-y-8 mt-12">
              <div>
                <div className="flex justify-between mb-2 text-sm font-bold uppercase tracking-wider">
                  <span>Product Dev</span>
                  <span>100%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-primary" />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2 text-sm font-bold uppercase tracking-wider">
                  <span>Supply Chain</span>
                  <span>90%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full w-[90%] bg-primary" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 text-sm font-bold uppercase tracking-wider">
                  <span>Go-To-Market</span>
                  <span>Ready to Launch</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
