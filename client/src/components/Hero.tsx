import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@assets/Untitled_(Logo)_1764825134418.png";
import canImage from "@assets/YerDrink_CANWORKS_Template2024_12ozSTD_1_1764825134419.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F3F0E6] text-[#1A3C28]">
      
      {/* Background Texture/Pattern could go here */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/paper.png')]"></div>

      <div className="container relative z-10 px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Logo - Main Feature */}
          <motion.div 
            className="mb-8 md:mb-12 relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src={logo} 
              alt="Yerdrink Logo" 
              className="w-full max-w-[500px] md:max-w-[700px] mx-auto drop-shadow-sm"
            />
          </motion.div>

          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-[#1A3C28] mb-6 tracking-wide">
            More Than A Mate
          </h2>
          
          <p className="text-lg md:text-xl text-[#1A3C28]/80 max-w-2xl mx-auto mb-10 font-sans font-medium tracking-wide">
            ORGANIC SPARKLING YERBA MATE • COCONUT WATER • LIME • ELECTROLYTES
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button size="lg" className="bg-[#1A3C28] text-[#F3F0E6] hover:bg-[#1A3C28]/90 text-lg px-10 py-6 rounded-full font-bold shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
              Request Deck
            </Button>
            <Button size="lg" variant="outline" className="border-[#1A3C28] text-[#1A3C28] hover:bg-[#1A3C28]/10 text-lg px-10 py-6 rounded-full font-bold">
              Taste the Future
            </Button>
          </div>
          
          {/* Hero Can Image - Floating */}
          <motion.div 
             initial={{ opacity: 0, y: 100 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5, duration: 1 }}
             className="relative z-10 w-full max-w-[280px] md:max-w-[320px] mx-auto -mb-32 md:-mb-48 pointer-events-none"
          >
             <img 
              src={canImage} 
              alt="Yerdrink Can" 
              className="w-full drop-shadow-2xl rotate-3"
             />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
