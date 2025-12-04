import { motion } from "framer-motion";
import canImage from "@assets/YerDrink_CANWORKS_Template2024_12ozSTD_1_1764825908731.jpg";
import nutritionLabel from "@assets/Screenshot_2025-12-03_at_7.22.22_PM_1764827567350.png";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

export default function Product() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full transform scale-75" />
            <img 
              src={canImage} 
              alt="Yerdrink Lime Can" 
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-10"
          >
            <div>
              <div className="inline-block px-4 py-1 bg-primary/10 text-primary-dark font-bold rounded-full text-sm mb-4 tracking-wider border border-primary/20">
                PREMIUM DESIGN
              </div>
              <h2 className="text-5xl font-display font-bold mb-4">THE CAN</h2>
              <p className="text-2xl text-muted-foreground">Bold, vintage-inspired design with modern energy. Unmistakable brand presence on a premium cream-colored aluminum canvas.</p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-border">
                  <h3 className="text-primary font-bold text-lg mb-1">BASE</h3>
                  <p>Coconut Water + Lime + Yerba Mate</p>
                </div>
                <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-border">
                  <h3 className="text-secondary font-bold text-lg mb-1">FUNCTION</h3>
                  <p>Hydration + Energy + Electrolytes</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="h-auto py-4 px-6 text-lg rounded-xl border-2 hover:bg-zinc-50 gap-3">
                      <Eye className="w-5 h-5" />
                      View Nutrition Facts
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md p-0 overflow-hidden bg-transparent border-none shadow-none">
                     <img 
                      src={nutritionLabel} 
                      alt="Nutrition Facts" 
                      className="w-full rounded-2xl shadow-2xl border-4 border-white"
                    />
                  </DialogContent>
                </Dialog>
                
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-primary">30</span>
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Calories</span>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-secondary">5g</span>
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Sugar</span>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl mb-4">Use Cases</h3>
                <div className="flex flex-wrap gap-3">
                  {["Pre-Workout", "Mid-day Reset", "Nightlife", "Study Session", "The Morning After"].map((tag, i) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-medium text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-primary/10 border border-primary/30 rounded-2xl">
                <p className="font-bold text-lg italic">
                  "Organic energy that hits clean. Hydration that hits back. Electrolytes for the moment."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
