import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import bgImage from "@assets/generated_images/lifestyle_shot_of_friends_at_music_festival.png";

export default function Contact() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with blur */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40 blur-sm"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Left Column: Text & Info */}
              <div className="flex flex-col justify-center md:justify-start">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-display font-bold mb-6 text-white leading-tight"
                >
                  PARTNER WITH<br/><span className="text-primary">THE FUTURE OF FUNCTIONAL</span>
                </motion.h2>
                <p className="text-zinc-300 text-lg mb-8 leading-relaxed">
                  We're building something special. Whether you're an investor, distributor, or just a fan, we want to hear from you.
                </p>

                <div className="space-y-6 mt-auto">
                  <div>
                    <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Direct Lines</h3>
                    <div className="flex flex-col gap-2">
                      <a href="mailto:adam@yerdrink.com" className="text-white hover:text-primary transition-colors text-xl font-medium flex items-center gap-2">
                        <span className="text-primary">→</span> adam@yerdrink.com
                      </a>
                      <a href="mailto:thomas@yerdrink.com" className="text-white hover:text-primary transition-colors text-xl font-medium flex items-center gap-2">
                        <span className="text-primary">→</span> thomas@yerdrink.com
                      </a>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Socials</h3>
                    <a href="https://linktr.ee/yerdrink" target="_blank" className="text-white hover:text-primary transition-colors text-lg font-medium flex items-center gap-2">
                      <span className="text-primary">@</span> yerdrink
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 shadow-inner">
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">Name</Label>
                      <Input id="name" placeholder="Your name" className="bg-black/40 border-white/10 text-white placeholder:text-white/30 focus:border-primary" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" className="bg-black/40 border-white/10 text-white placeholder:text-white/30 focus:border-primary" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-white">Inquiry Type</Label>
                    <Select>
                      <SelectTrigger className="bg-black/40 border-white/10 text-white focus:ring-primary">
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="investor">Investor Opportunity</SelectItem>
                        <SelectItem value="distribution">Distribution Partner</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white">Message</Label>
                    <Textarea id="message" placeholder="Tell us more..." className="bg-black/40 border-white/10 text-white placeholder:text-white/30 min-h-[120px] focus:border-primary" />
                  </div>

                  <Button className="w-full bg-primary text-black hover:bg-primary/90 font-bold text-lg h-12 mt-2">
                    Send Message
                  </Button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
