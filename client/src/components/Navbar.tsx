import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import logo from "@assets/Untitled_(Logo)_copy_1764825943898.png";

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
          className="cursor-pointer" 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img 
            src={logo} 
            alt="Yerdrink Logo" 
            className={`transition-all duration-300 ${
              scrolled ? "w-32" : "w-40"
            } drop-shadow-[0_0_10px_rgba(132,204,22,0.3)]`}
          />
        </div>

        <Button 
          variant={scrolled ? "default" : "outline"}
          className={`${
            scrolled 
              ? "bg-primary text-black hover:bg-primary/90" 
              : "bg-transparent border-2 border-white text-white hover:bg-white/10"
          } rounded-full font-bold px-6 transition-all duration-300`}
          onClick={() => window.location.href = 'mailto:adam@yerdrink.com,thomas@yerdrink.com'}
        >
          Contact Us
        </Button>
      </div>
    </nav>
  );
}
