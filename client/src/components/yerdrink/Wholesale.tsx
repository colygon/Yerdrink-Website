import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Wholesale() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="wholesale" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold uppercase italic mb-4">
            Stock <span className="text-primary">YERDRINK</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Bring clean energy to your customers. High margins, strong brand, real impact.
          </p>
        </div>

        <div className="bg-card border border-white/10 p-8 rounded-3xl shadow-xl">
          {isSubmitted ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold mb-4">Inquiry Received</h3>
              <p className="text-muted-foreground">Our sales team will be in touch within 24 hours.</p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-8">
                Submit another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="business-name">Business Name</Label>
                <Input id="business-name" required placeholder="Cafe Cool" className="bg-background/50 border-white/10" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contact-name">Contact Name</Label>
                <Input id="contact-name" required placeholder="John Smith" className="bg-background/50 border-white/10" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="john@example.com" className="bg-background/50 border-white/10" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Business Type</Label>
                <Select>
                  <SelectTrigger className="bg-background/50 border-white/10">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cafe">Cafe / Coffee Shop</SelectItem>
                    <SelectItem value="gym">Gym / Fitness Center</SelectItem>
                    <SelectItem value="retail">Retail Store</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="office">Office / Corporate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell us about your needs..." className="bg-background/50 border-white/10 min-h-[100px]" />
              </div>

              <div className="md:col-span-2">
                <Button type="submit" className="w-full bg-primary text-black hover:bg-primary/90 font-bold text-lg h-12">
                  Send Inquiry
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
