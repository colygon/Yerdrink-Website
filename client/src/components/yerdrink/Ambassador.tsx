import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";

export default function Ambassador() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="ambassadors" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold uppercase italic mb-6">
              Join The <br />
              <span className="text-primary">Squad</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Become a YERDRINK ambassador. Get free product, earn commissions, and help us build clean water wells around the world.
            </p>
            
            <ul className="space-y-6 mb-10">
              {[
                "Monthly free product drops",
                "20% commission on referrals",
                "Exclusive merch & event access",
                "Direct impact on clean water projects"
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-medium">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            {/* Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
            
            {isSubmitted ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-bold uppercase italic mb-2">You're In!</h3>
                <p className="text-muted-foreground">Thanks for applying. We'll be in touch shortly.</p>
                <Button 
                  variant="outline" 
                  className="mt-8"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another application
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" required placeholder="Jane Doe" className="bg-background/50 border-white/10 focus:border-primary" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="jane@example.com" className="bg-background/50 border-white/10 focus:border-primary" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input id="instagram" placeholder="@username" className="bg-background/50 border-white/10 focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tiktok">TikTok</Label>
                    <Input id="tiktok" placeholder="@username" className="bg-background/50 border-white/10 focus:border-primary" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="why">Why You?</Label>
                  <Textarea id="why" required placeholder="Tell us why you'd be a great fit..." className="bg-background/50 border-white/10 focus:border-primary min-h-[100px]" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary text-black hover:bg-primary/90 font-bold text-lg h-12">
                  Apply Now
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
