import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@assets/Untitled_(Logo)_copy_1764825943898.png";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = id === "ingredients" ? 90 : 80;
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Ingredients", id: "ingredients" },
    { name: "Giving Back", id: "mission" },
    { name: "Ambassador", id: "ambassador" },
    { name: "Wholesale", id: "wholesale" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md py-0 md:py-0 border-b border-white/10"
          : "bg-transparent py-0 md:py-1"
      }`}
    >
      <div className="container px-4 mx-auto flex justify-between items-center">
        {/* Logo */}
        <div 
          className="cursor-pointer z-50 relative" 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img 
            src={logo} 
            alt="Yerdrink Logo" 
            className={`transition-all duration-300 ${
              scrolled ? "w-24 md:w-36 lg:w-32" : "w-24 md:w-44 lg:w-40"
            } drop-shadow-[0_0_10px_rgba(132,204,22,0.3)]`}
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-white hover:text-primary transition-colors font-semibold text-xs lg:text-sm tracking-wide capitalize"
            >
              {link.name}
            </button>
          ))}
          <Button 
            className="bg-primary text-black hover:bg-primary/90 rounded-full font-bold px-4 lg:px-6 text-xs lg:text-sm"
            onClick={() => window.open('https://instagram.com/yerdrink', '_blank')}
          >
            <Instagram className="w-4 h-4 mr-1 lg:mr-2" />
            Follow Us
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 relative"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 w-full h-full bg-black z-40 flex flex-col items-center justify-center space-y-8"
              style={{ minHeight: '100vh', minHeight: '100dvh' }}
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="text-white text-2xl font-bold uppercase tracking-widest hover:text-primary transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <Button 
                className="bg-primary text-black hover:bg-primary/90 rounded-full font-bold px-8 py-6 text-lg mt-8"
                onClick={() => window.open('https://instagram.com/yerdrink', '_blank')}
              >
                <Instagram className="w-5 h-5 mr-2" />
                Follow Us
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
