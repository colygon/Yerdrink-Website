import { motion } from "framer-motion";
import { Sparkles, Brain, Mic2, Palette } from "lucide-react";

export default function VibeDefinition() {
  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
              WHAT IS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">VIBE CODING?</span>
            </h2>
            <p className="text-2xl text-white/90 font-light leading-relaxed mb-8">
              Vibe Coding is the practice of guiding AI to create based on <span className="text-primary font-bold">feel, aesthetic, intention, and cultural resonance</span>, rather than rigid instruction or traditional programming.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              This isn’t about syntax or algorithms. It's about how to communicate with AI the way artists talk to muses. It's the new universal skill of the modern era.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Mic2, text: "Speak AI's 'creative language'" },
                { icon: Palette, text: "Match tone, energy, & style" },
                { icon: Brain, text: "Intuition over instruction" },
                { icon: Sparkles, text: "Turn personality into programming" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative bg-black/50 backdrop-blur-sm flex items-center justify-center p-8">
               <div className="text-center space-y-8">
                 <div className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 max-w-md mx-auto rotate-[-2deg]">
                   <p className="text-sm text-zinc-400 mb-2 font-mono text-left">$ prompt: code a website header</p>
                   <div className="h-2 bg-zinc-800 rounded w-3/4 mb-2" />
                   <div className="h-2 bg-zinc-800 rounded w-1/2" />
                 </div>
                 
                 <div className="text-4xl font-bold text-white">VS</div>

                 <div className="p-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-white/20 max-w-md mx-auto rotate-[2deg] shadow-[0_0_50px_rgba(139,92,246,0.3)]">
                   <p className="text-lg text-white mb-2 font-display italic text-left">"Give me a website header that feels like a 90s Tokyo arcade mixed with a Blade Runner dream..."</p>
                   <div className="mt-4 p-4 bg-black/40 rounded-xl border border-white/10">
                     <Sparkles className="w-8 h-8 text-secondary mx-auto animate-pulse" />
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
