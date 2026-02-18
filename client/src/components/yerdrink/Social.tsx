import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import social1 from "@/assets/images/social-1.png";
import social2 from "@/assets/images/social-2.png";
import social3 from "@/assets/images/social-3.png";
import social4 from "@/assets/images/social-4.png";

const socialImages = [social1, social2, social3, social4];

export default function Social() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold uppercase italic leading-none">
            Follow The <br />
            <span className="text-primary text-outline-thick">Movement</span>
          </h2>
        </div>
        <div className="flex gap-4">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:bg-primary hover:text-black hover:border-primary transition-all group"
          >
            <Instagram size={20} />
            <span className="font-bold uppercase tracking-wide">@YERDRINK</span>
            <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
          </a>
        </div>
      </div>

      {/* Marquee Effect */}
      <div className="relative w-full overflow-hidden py-10">
        <div className="flex animate-marquee gap-8 min-w-full pl-4">
          {[...socialImages, ...socialImages, ...socialImages].map((img, index) => (
            <div 
              key={index} 
              className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex-shrink-0 rounded-2xl overflow-hidden group border border-white/10"
            >
              <img 
                src={img} 
                alt={`Social post ${index}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white w-12 h-12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
