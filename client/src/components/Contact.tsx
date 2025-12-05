import { motion } from "framer-motion";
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
        <div className="max-w-3xl mx-auto">
          <div className="bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-16 shadow-2xl text-center">
            
            <div className="flex flex-col items-center">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-display font-bold mb-8 text-white leading-tight"
              >
                PARTNER WITH<br/><span className="text-primary">THE FUTURE OF FUNCTIONAL</span>
              </motion.h2>
              <p className="text-zinc-300 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
                We're building something special. Whether you're an investor, distributor, or just a fan, we want to hear from you.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-2xl">
                <div className="text-center md:text-right">
                  <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-4">Direct Lines</h3>
                  <div className="flex flex-col gap-3 items-center md:items-end">
                    <a href="mailto:adam@yerdrink.com" className="text-white hover:text-primary transition-colors text-xl font-medium flex items-center gap-2 group">
                      <span className="text-primary opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">→</span> adam@yerdrink.com
                    </a>
                    <a href="mailto:thomas@yerdrink.com" className="text-white hover:text-primary transition-colors text-xl font-medium flex items-center gap-2 group">
                      <span className="text-primary opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">→</span> thomas@yerdrink.com
                    </a>
                  </div>
                </div>
                
                <div className="text-center md:text-left border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
                  <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-4">Socials</h3>
                  <a href="https://linktr.ee/yerdrink" target="_blank" className="text-white hover:text-primary transition-colors text-2xl font-medium flex items-center justify-center md:justify-start gap-2 group">
                    <span className="text-primary group-hover:scale-110 transition-transform">@</span> yerdrink
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
