import { motion } from "framer-motion";
import canImage from "@assets/Untitled_design_(4)_copy_5_1765663075368.png";
import nutritionLabel from "@assets/Screenshot_2025-12-03_at_7.22.22_PM_1764827567350.png";
import saltImage from "@assets/generated_images/pink_himalayan_salt_and_white_mineral_powder_artistic_composition.png";
import sugarImage from "@assets/generated_images/fine_grain_demerara_sugar_and_erythritol_comparison.png";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

export default function Product() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="flex-1 flex flex-col gap-12 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full transform scale-75" />
              <img 
                src={canImage} 
                alt="Yerdrink Lime Can" 
                className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative z-10 w-full max-w-sm mx-auto"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-zinc-800 rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={saltImage} 
                  alt="Pink Himalayan Salt & Minerals" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 text-center">
                  <p className="text-white font-bold text-sm tracking-wider">NATURE'S ELECTROLYTES</p>
                  <p className="text-white/80 text-xs">Pink Himalayan Salt • Magnesium • Potassium</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="relative z-10 w-full max-w-sm mx-auto"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-zinc-800 -rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={sugarImage} 
                  alt="Organic Demerara Sugar & Erythritol" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 text-center">
                  <p className="text-white font-bold text-sm tracking-wider">SWEETENERS FOR ALL LIFESTYLES & DIABETIC-FRIENDLY</p>
                  <p className="text-white/80 text-xs">Organic Demerara • Organic Erythritol • No Refined Sugar</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-10 w-full"
          >
            <div>
              <div className="inline-block px-4 py-1 bg-primary/10 text-primary-dark font-bold rounded-full text-sm mb-4 tracking-wider border border-primary/20">
                PREMIUM DESIGN
              </div>
              <h2 className="text-5xl font-display font-bold mb-4">THE CAN</h2>
              <p className="text-xl md:text-2xl text-muted-foreground">Bold, vintage-inspired design with modern energy. Unmistakable brand presence on a premium cream-colored aluminum canvas.</p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

              {/* Caffeine Comparison Table */}
              <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-border overflow-hidden">
                <div className="p-4 bg-zinc-100 dark:bg-zinc-800/50 border-b border-border">
                  <h3 className="font-display font-bold text-lg flex items-center gap-2">
                    <span className="text-primary">⚡</span> CAFFEINE COMPARISON
                  </h3>
                </div>
                <div className="p-4">
                  <div className="space-y-3">
                    {[
                      { name: "Celsius (12 oz)", amount: "~200mg", width: "100%" },
                      { name: "Guayakí / Yerba Madre (15.5 oz)", amount: "~150mg", width: "75%" },
                      { name: "Red Bull (12 oz)", amount: "~114mg", width: "57%" },
                      { name: "Yerdrink (12 oz)", amount: "90mg", width: "45%", highlight: true },
                      { name: "Coffee (1 cup/8oz)", amount: "~80mg", width: "40%" },
                      { name: "Green Tea (1 cup/8oz)", amount: "~35mg", width: "18%" },
                      { name: "Hojicha Tea (1 cup/8oz)", amount: "~8mg", width: "4%" },
                    ].map((item, i) => (
                      <div key={i} className={`flex items-center gap-4 text-sm ${item.highlight ? "font-bold" : "text-muted-foreground"}`}>
                        <div className="w-[35%] md:w-64 shrink-0 truncate" title={item.name}>{item.name}</div>
                        <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: item.width }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 * i }}
                            className={`h-full ${item.highlight ? "bg-primary" : "bg-zinc-400"}`}
                          />
                        </div>
                        <div className="w-16 text-right shrink-0">{item.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Electrolyte Comparison Table */}
              <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-border overflow-hidden">
                <div className="p-4 bg-zinc-100 dark:bg-zinc-800/50 border-b border-border">
                  <h3 className="font-display font-bold text-lg flex items-center gap-2">
                    <span className="text-secondary">💧</span> ELECTROLYTE LANDSCAPE
                  </h3>
                </div>
                <div className="p-0">
                  <div className="overflow-x-auto w-full pb-2">
                    <Table className="min-w-[600px]">
                      <TableHeader>
                      <TableRow className="hover:bg-transparent border-zinc-200 dark:border-zinc-800">
                        <TableHead className="w-[30%] pl-4 text-muted-foreground">Drink</TableHead>
                        <TableHead className="text-muted-foreground">Organic</TableHead>
                        <TableHead className="text-muted-foreground">Sodium</TableHead>
                        <TableHead className="text-muted-foreground">Potassium</TableHead>
                        <TableHead className="text-muted-foreground">Magnesium</TableHead>
                        <TableHead className="text-muted-foreground">Sugar</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: "Yerdrink (12oz)", na: "10mg", k: "100mg", mg: "98mg", sugar: "5g", organic: "Yes", highlight: true },
                        { name: "BodyArmor Strawberry Banana (16oz)", na: "30mg", k: "680mg", mg: "75mg", sugar: "25g", organic: "No" },
                        { name: "LMNT Packet", na: "1000mg", k: "200mg", mg: "60mg", sugar: "0g", organic: "No" },
                        { name: "Powerade Mountain Berry Blast (12oz)", na: "240mg", k: "80mg", mg: "†", sugar: "21g", organic: "No" },
                        { name: "Gatorade Lemon-Lime (12oz)", na: "160mg", k: "50mg", mg: "0mg", sugar: "21g", organic: "No" },
                        { name: "Liquid I.V. (16oz)", na: "500mg", k: "370mg", mg: "0mg", sugar: "11g", organic: "No" },
                      ].map((item, i) => (
                        <TableRow key={i} className={`border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 ${item.highlight ? "bg-primary/10 hover:bg-primary/20" : ""}`}>
                          <TableCell className={`font-medium pl-4 ${item.highlight ? "text-primary-dark font-bold" : ""}`}>{item.name}</TableCell>
                          <TableCell className={item.organic === "Yes" ? "text-green-600 font-bold" : "text-muted-foreground"}>{item.organic}</TableCell>
                          <TableCell>{item.na}</TableCell>
                          <TableCell>{item.k}</TableCell>
                          <TableCell>{item.mg}</TableCell>
                          <TableCell>{item.sugar}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-primary/10 border border-primary/30 rounded-2xl">
                <p className="font-bold text-lg italic">
                  "Organic energy that hits clean. Hydration that hits back. Electrolytes for the moment. No jitters, just function."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
