import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function Ambassador() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsOpen(false);
      toast({
        title: "Application Received!",
        description: "Thanks for applying to the Yerdrink Ambassador program. We'll be in touch soon.",
      });
    }, 1500);
  };

  return (
    <section id="ambassador" className="py-24 bg-primary text-black relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-display font-black mb-6">BECOME AN AMBASSADOR</h2>
          <p className="text-xl md:text-2xl font-medium mb-10 text-primary-foreground/80">
            Join the team. Spread the energy. Earn rewards and make an impact.
          </p>
          
          <Button 
            size="lg" 
            className="bg-black text-white hover:bg-zinc-800 rounded-full px-10 h-16 text-xl font-bold shadow-xl hover:scale-105 transition-all"
            onClick={() => setIsOpen(true)}
          >
            Apply Now
          </Button>
        </motion.div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-bold">Join the Team</DialogTitle>
            <DialogDescription>
              Tell us a bit about yourself and why you'd make a great Yerdrink ambassador.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" required placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City/State</Label>
                <Input id="city" required placeholder="Austin, TX" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required placeholder="jane@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram Handle</Label>
              <Input id="instagram" required placeholder="@username" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="why">Why do you want to join?</Label>
              <Textarea id="why" required placeholder="I love Yerdrink because..." className="min-h-[100px]" />
            </div>
            
            <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
