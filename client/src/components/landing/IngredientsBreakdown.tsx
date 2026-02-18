import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ingredients = [
  {
    name: "Organic Yerba Mate",
    description: "South American super-leaf providing balanced energy and antioxidants.",
    icon: "🍃"
  },
  {
    name: "Coconut Water",
    description: "Nature's sports drink, packed with potassium for hydration.",
    icon: "🥥"
  },
  {
    name: "Pink Himalayan Salt",
    description: "Essential trace minerals to replenish what you sweat out.",
    icon: "🧂"
  },
  {
    name: "Real Lime Juice",
    description: "Fresh, zesty flavor without artificial additives.",
    icon: "🍋"
  }
];

const badges = [
  "Gluten Free",
  "Vegan",
  "Non-GMO",
  "Kosher",
  "Soy Free",
  "No Artificial Colors",
  "No Preservatives"
];

export default function IngredientsBreakdown() {
  return (
    <section id="ingredients" className="py-20 bg-white dark:bg-zinc-900">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-display font-black mb-6 uppercase">
              What's Inside<br />
              <span className="text-primary">Matters</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg">
              We believe in transparency. No hidden blends, no chemical names you can't read. Just real, organic ingredients that work with your body.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {badges.map((badge, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                >
                  <Check className="w-3 h-3 mr-1.5 text-green-500" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ingredients.map((ing, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 hover:border-primary/50 transition-colors"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{ing.icon}</div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg">{ing.name}</h3>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="w-48 text-xs">{ing.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-sm text-muted-foreground">{ing.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
