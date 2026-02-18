import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import heroBg from "@assets/IMG_0598_1771455147389.jpeg";
import canImage from "@assets/Untitled_design_(2)_1771455156832.png";


export default function Hero() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        toast({ title: "You're in!", description: "We'll keep you posted on exclusive launch events." });
        setEmail("");
      } else {
        const data = await res.json();
        toast({ title: "Oops", description: data.message || "Something went wrong.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Please try again later.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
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
            <h2 className="text-lg md:text-xl font-bold tracking-[0.2em] uppercase mb-4 w-full mt-4 lg:mt-0" style={{ color: '#d4a017', textShadow: '0 0 10px rgba(212, 160, 23, 0.6), 0 0 20px rgba(212, 160, 23, 0.3), 0 0 40px rgba(212, 160, 23, 0.15)' }}>
              <span className="hidden md:inline bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg" style={{ filter: 'drop-shadow(0 0 8px rgba(255, 200, 50, 0.5))' }}>Clean Energy • Electrolytes • Impact</span>
              <span className="md:hidden flex flex-col items-center gap-1 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent" style={{ filter: 'drop-shadow(0 0 8px rgba(255, 200, 50, 0.5))' }}>
                <span>Clean Energy</span>
                <span>Electrolytes</span>
                <span>Impact</span>
              </span>
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] text-white mb-6 drop-shadow-2xl">
              MORE THAN<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-400 to-primary">A MATE</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              ORGANIC SPARKLING YERBA MATE INFUSED WITH COCONUT WATER AND ELECTROLYTES. THE OFFICIAL DRINK OF EVERYTHING. BUILT FOR WHATEVER'S NEXT.
            </p>
            
            <div className="hidden lg:block">
              <p className="text-sm text-white/70 uppercase tracking-widest font-bold mb-3">Be First to Know About Exclusive Launch Events</p>
              <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-testid="input-hero-email"
                    className="w-full h-14 pl-12 pr-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  data-testid="button-hero-signup"
                  className="bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-white font-black uppercase tracking-wider text-base h-14 px-8 rounded-full shadow-[0_0_20px_rgba(180,130,30,0.4)] transition-all hover:scale-105"
                >
                  {submitting ? "Signing Up..." : "Sign Up"}
                </Button>
              </form>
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
            className="relative order-1 lg:order-2 flex justify-center mt-[100px] lg:mt-0"
          >
            <div className="relative w-full max-w-[220px] md:max-w-[255px] lg:max-w-[315px]">
              <img 
                src={canImage} 
                alt="Yerdrink Can" 
                className="relative z-10 w-full h-auto object-contain"
              />
            </div>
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
