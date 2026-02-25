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
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Wholesale() {
  const [isOpen, setIsOpen] = useState(false);
  const [businessType, setBusinessType] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: Record<string, string>) => {
      const res = await apiRequest("POST", "/api/wholesale", data);
      return res.json();
    },
    onSuccess: () => {
      setIsOpen(false);
      setBusinessType("");
      toast({
        title: "Inquiry Sent!",
        description: "Thanks for your interest in stocking Yerdrink. Our sales team will reach out shortly.",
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
      businessName: formData.get("business") as string,
      contactName: formData.get("contact") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || "",
      businessType: businessType || "",
      location: (formData.get("location") as string) || "",
      message: (formData.get("message") as string) || "",
    });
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
              Lead the shift beyond outdated drinks.<br /><br />
              Offer your customers the functional beverage that will bring them back for more.<br /><br />
              Perfect for gyms, bars, clubs, restaurants, cafes, wellness studios, and independent grocers.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <Button 
              data-testid="button-wholesale-inquiry"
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
              <Input data-testid="input-wholesale-business" id="business" name="business" required placeholder="FitLife Gym" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Name</Label>
                <Input data-testid="input-wholesale-contact" id="contact" name="contact" required placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Business Type</Label>
                <Select value={businessType} onValueChange={setBusinessType}>
                  <SelectTrigger data-testid="select-wholesale-type">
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
                <Input data-testid="input-wholesale-email" id="email" name="email" type="email" required placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input data-testid="input-wholesale-phone" id="phone" name="phone" type="tel" placeholder="(555) 123-4567" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location / City</Label>
              <Input data-testid="input-wholesale-location" id="location" name="location" placeholder="Los Angeles, CA" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea data-testid="input-wholesale-message" id="message" name="message" placeholder="Tell us about your potential volume..." />
            </div>
            
            <Button data-testid="button-wholesale-submit" type="submit" className="w-full font-bold" disabled={mutation.isPending}>
              {mutation.isPending ? (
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
