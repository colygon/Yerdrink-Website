import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Store } from "lucide-react";

export default function Wholesale() {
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
        title: "Inquiry Sent!",
        description: "Thanks for your interest in stocking Yerdrink. Our sales team will reach out shortly.",
      });
    }, 1500);
  };

  return (
    <section id="wholesale" className="py-24 bg-zinc-900 text-white border-t border-zinc-800">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-zinc-950 p-8 md:p-12 rounded-3xl border border-zinc-800">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <Store className="w-8 h-8" />
              <span className="font-bold tracking-widest uppercase">Wholesale & Distribution</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">STOCK YERDRINK</h2>
            <p className="text-zinc-400 text-lg max-w-xl">
              Partner with us to bring clean energy to your customers. Perfect for gyms, cafes, wellness studios, and independent grocers.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-zinc-200 rounded-full px-8 h-14 text-lg font-bold"
              onClick={() => setIsOpen(true)}
            >
              Partner Inquiry
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-bold">Wholesale Inquiry</DialogTitle>
            <DialogDescription>
              Tell us about your business and we'll get back to you with pricing and distribution details.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="business">Business Name</Label>
              <Input id="business" required placeholder="FitLife Gym" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Name</Label>
                <Input id="contact" required placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Business Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gym">Gym / Fitness Center</SelectItem>
                    <SelectItem value="cafe">Cafe / Coffee Shop</SelectItem>
                    <SelectItem value="grocery">Grocery / Retail</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="(555) 123-4567" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Tell us about your potential volume..." />
            </div>
            
            <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Submit Inquiry"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
