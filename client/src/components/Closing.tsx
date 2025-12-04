import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Closing() {
  return (
    <section className="py-32 bg-primary text-black text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-display font-black mb-8 leading-tight"
        >
          STAY CHARGED FOR<br />WHATEVER'S NEXT.
        </motion.h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Button size="lg" className="bg-black text-white hover:bg-black/80 text-xl px-10 py-8 rounded-full font-bold">
            Invest Now
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent border-4 border-black text-black hover:bg-black/10 text-xl px-10 py-8 rounded-full font-bold">
            Contact Founders
          </Button>
        </div>
      </div>
    </section>
  );
}
