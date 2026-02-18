import { motion } from "framer-motion";
import { ArrowRight, Instagram, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/hero_background_with_yerba_mate_splash_and_energy_elements.png";
import canImage from "@assets/Untitled_design_(4)_copy_5_1765663075368.png";

const linktreeLinks = [
  {
    label: "@yerdrink on Instagram",
    url: "https://www.instagram.com/yerdrink",
    icon: "📸",
  },
  {
    label: "Yerdrink TikTok",
    url: "https://www.tiktok.com/@yerdrink",
    icon: "🎵",
  },
  {
    label: "Add Yerdrink on Snapchat",
    url: "https://www.snapchat.com/add/yerdrink",
    icon: "👻",
  },
  {
    label: "Follow on X",
    url: "https://x.com/yerdrink",
    icon: "𝕏",
  },
  {
    label: "Invest in Yerdrink",
    url: "https://bit.ly/yerdeck",
    icon: "📊",
  },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100dvh] lg:h-[100dvh] lg:min-h-[800px] flex items-center justify-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Yerba Mate Splash" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      <div className="container relative z-10 px-4 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1 pt-0 lg:pt-32"
          >
            <h2 className="text-primary text-lg md:text-xl font-bold tracking-[0.2em] uppercase mb-4 w-full mt-4 lg:mt-0">
              <span className="hidden md:inline">Clean Energy • Electrolytes • Impact</span>
              <span className="md:hidden flex flex-col items-center gap-1">
                <span>Clean Energy</span>
                <span>Electrolytes</span>
                <span>Impact</span>
              </span>
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] text-white mb-6 drop-shadow-2xl">
              MORE THAN<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-lime-300 to-primary">A MATE</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Organic sparkling yerba mate infused with coconut water and electrolytes. Hydrate yourself while building clean water wells for others.
            </p>
            
            <div className="hidden lg:flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-lime-500 hover:from-primary/90 hover:to-lime-500/90 text-black font-black uppercase tracking-wider text-base h-14 px-8 rounded-full shadow-[0_0_20px_rgba(132,204,22,0.4)] transition-all hover:scale-105"
                onClick={() => window.open('https://instagram.com/yerdrink', '_blank')}
              >
                <Instagram className="w-5 h-5 mr-2" />
                Join the Movement
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 hover:text-white font-bold uppercase tracking-wider text-base h-14 px-8 rounded-full"
                onClick={() => scrollTo('about')}
              >
                Learn More
              </Button>
            </div>
            
            <div className="hidden lg:flex mt-6 items-center justify-center lg:justify-start gap-2 text-sm text-white/60 hover:text-primary transition-colors cursor-pointer" onClick={() => scrollTo('wholesale')}>
              <span className="border-b border-white/30 pb-0.5">Retailing or distributing? Click here</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50, rotate: 5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="relative order-1 lg:order-2 flex justify-center mt-[150px] lg:mt-0"
          >
            <div className="relative w-full max-w-[300px] md:max-w-[400px] lg:max-w-[500px] aspect-[3/4]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full" />
              <img 
                src={canImage} 
                alt="Yerdrink Can" 
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Linktree-style buttons — mobile only */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="order-3 lg:hidden flex flex-col items-center gap-3 w-full max-w-sm mx-auto pb-24 -mt-4"
          >
            {linktreeLinks.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`link-linktree-${i}`}
                className="w-full flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-4 text-white font-semibold text-sm hover:bg-primary/20 hover:border-primary/40 hover:scale-[1.02] transition-all active:scale-95"
              >
                <span className="text-lg">{link.icon}</span>
                <span className="flex-1 text-center">{link.label}</span>
              </a>
            ))}

            <button
              onClick={() => scrollTo('wholesale')}
              data-testid="link-linktree-wholesale"
              className="w-full flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-4 text-white font-semibold text-sm hover:bg-primary/20 hover:border-primary/40 hover:scale-[1.02] transition-all active:scale-95"
            >
              <span className="text-lg">🏪</span>
              <span className="flex-1 text-center">Retailing or Distributing?</span>
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer hover:text-white transition-colors z-20 hidden lg:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => scrollTo('about')}
      >
        <ChevronDown className="w-10 h-10" />
      </motion.div>
    </section>
  );
}
