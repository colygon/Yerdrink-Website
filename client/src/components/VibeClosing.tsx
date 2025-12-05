import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function VibeClosing() {
  return (
    <section className="py-32 bg-black relative overflow-hidden flex items-center justify-center min-h-[80vh]">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
      
      <div className="container px-4 mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-display font-black mb-8 leading-none">
            THE FUTURE ISN'T CODED.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">IT'S VIBED.</span>
          </h2>
          
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Join the movement. Learn the language of the future.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button className="h-16 px-10 rounded-full bg-white text-black hover:bg-white/90 text-xl font-bold">
              Get Tickets
            </Button>
            <Button variant="outline" className="h-16 px-10 rounded-full border-white/20 hover:bg-white/10 text-xl font-bold">
              Book Corporate Training
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
