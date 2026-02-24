import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@assets/Untitled_(Logo)_copy_1764825943898.png";
import { Instagram, Twitter, Linkedin, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      const res = await apiRequest("POST", "/api/newsletter", data);
      return res.json();
    },
    onSuccess: () => {
      setEmail("");
      toast({
        title: "You're in!",
        description: "Thanks for subscribing. Stay tuned for updates.",
      });
    },
    onError: (err: Error) => {
      toast({
        title: "Oops",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutation.mutate({ email });
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-zinc-900">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <img 
              src={logo} 
              alt="Yerdrink" 
              className="w-32 mb-6 grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100"
            />
            <p className="text-zinc-500 text-sm mb-6">
              Organic sparkling yerba mate and coconut water with electrolytes and purpose.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/yerdrink" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#ingredients" className="hover:text-primary transition-colors">Ingredients</a></li>
              <li><a href="#mission" className="hover:text-primary transition-colors">Giving Back</a></li>
              <li><a href="#ambassador" className="hover:text-primary transition-colors">Ambassadors</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Partner</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#wholesale" className="hover:text-primary transition-colors">Wholesale</a></li>
              <li><a href="#wholesale" className="hover:text-primary transition-colors">Distribution</a></li>
              <li><a href="mailto:press@yerdrink.com" className="hover:text-primary transition-colors">Press Inquiries</a></li>
              <li><a href="mailto:adam@yerdrink.com" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Stay Hydrated</h4>
            <p className="text-zinc-500 text-sm mb-4">
              Join our newsletter for updates, drops, and impact reports.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input 
                data-testid="input-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email" 
                className="bg-zinc-900 border-zinc-800 text-white focus:ring-primary focus:border-primary" 
              />
              <Button data-testid="button-newsletter-submit" type="submit" className="bg-primary text-black hover:bg-primary/90 font-bold" disabled={mutation.isPending}>
                {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Join"}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
          <p>© 2026 Yerdrink Inc. All rights reserved. Born in San Francisco, California, USA.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
