import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import logo from "@assets/Untitled_(Logo)_copy_1764827133123.png";
import closingVideo from "@assets/generated_videos/cream_yerdrink_can_pouring_yellow_liquid.mp4";
import posterImage from "@assets/generated_images/hero_background_with_yerba_mate_splash_and_energy_elements.png";

export default function Closing() {
  return (
    <section className="py-32 bg-black text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          src={closingVideo} 
          autoPlay 
          loop 
          muted 
          playsInline
          poster={posterImage}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="container px-4 mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-display font-black mb-8 leading-tight"
        >
          STAY CHARGED FOR<br />WHATEVER'S NEXT.
        </motion.h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12 mb-16">
          <Button 
            size="lg" 
            className="bg-primary text-black hover:bg-primary/90 text-xl px-10 py-8 rounded-full font-bold"
            onClick={() => window.location.href = 'mailto:adam@yerdrink.com,thomas@yerdrink.com'}
          >
            Contact Us
          </Button>
          <Button 
            size="lg" 
            className="bg-white text-black hover:bg-white/90 text-xl px-10 py-8 rounded-full font-bold"
            onClick={() => window.open('https://linktr.ee/yerdrink', '_blank')}
          >
            Join Our Socials
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <img 
            src={logo} 
            alt="Yerdrink Logo" 
            className="w-64 md:w-80 mx-auto drop-shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
