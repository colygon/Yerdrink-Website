import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md py-3 border-b border-white/10"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container px-4 mx-auto flex justify-between items-center">
        <div 
          className="cursor-pointer text-2xl font-display font-black tracking-tighter italic" 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="text-white">VIBE</span>
          <span className="text-primary">CODE</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["About", "Tour", "Training", "Contact"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <Button 
          className="bg-primary text-white hover:bg-primary/90 rounded-full font-bold px-6"
        >
          GET TICKETS
        </Button>
      </div>
    </nav>
  );
}
