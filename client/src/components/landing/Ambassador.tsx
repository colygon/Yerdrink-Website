import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import ambassadorImg from "@assets/B560D45E-2CEC-4E10-8B0A-0CE2D95CEA43_2_1771581943287.PNG";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Ambassador() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: Record<string, string>) => {
      const res = await apiRequest("POST", "/api/ambassador", data);
      return res.json();
    },
    onSuccess: () => {
      setIsOpen(false);
      toast({
        title: "Application Received!",
        description: "Thanks for applying to the Yerdrink Ambassador program. We'll be in touch soon.",
      });
    },
    onError: (err: Error) => {
      toast({
        title: "Something went wrong",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    mutation.mutate({
      fullName: formData.get("name") as string,
      email: formData.get("email") as string,
      instagram: formData.get("instagram") as string,
      tiktok: (formData.get("tiktok") as string) || "",
      city: formData.get("city") as string,
      reason: formData.get("why") as string,
    });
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
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-black mb-6">BECOME AN<br className="sm:hidden" /> AMBASSADOR</h2>
          <p className="text-xl md:text-2xl font-medium mb-8 text-primary-foreground/80">
            Join the team. Spread the energy. Earn rewards and make an impact.
          </p>

          <img 
            src={ambassadorImg} 
            alt="I Love Yerba Mate and Coconut Water - Yerdrink" 
            className="mx-auto rounded-2xl shadow-2xl mb-10 max-w-full md:max-w-2xl"
          />
          
          <Button 
            data-testid="button-ambassador-apply"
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
                <Input data-testid="input-ambassador-name" id="name" name="name" required placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City/State</Label>
                <Input data-testid="input-ambassador-city" id="city" name="city" required placeholder="Austin, TX" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input data-testid="input-ambassador-email" id="email" name="email" type="email" required placeholder="jane@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram Handle</Label>
              <Input data-testid="input-ambassador-instagram" id="instagram" name="instagram" required placeholder="@username" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tiktok">TikTok Handle (optional)</Label>
              <Input data-testid="input-ambassador-tiktok" id="tiktok" name="tiktok" placeholder="@username" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="why">Why do you want to join?</Label>
              <Textarea data-testid="input-ambassador-reason" id="why" name="why" required placeholder="I love Yerdrink because..." className="min-h-[100px]" />
            </div>
            
            <Button data-testid="button-ambassador-submit" type="submit" className="w-full font-bold" disabled={mutation.isPending}>
              {mutation.isPending ? (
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
