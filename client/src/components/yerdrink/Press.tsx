import { motion } from "framer-motion";

const pressLogos = [
  "TechCrunch", "Hypebeast", "Forbes", "Complex", "Vogue"
];

export default function Press() {
  return (
    <section className="py-20 border-t border-white/10 bg-black">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-foreground mb-10">
          As Seen In
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {pressLogos.map((logo, index) => (
            <span key={index} className="text-2xl md:text-3xl font-display font-bold text-white hover:text-primary cursor-default">
              {logo}
            </span>
          ))}
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 w-fit mx-auto">
          <a href="mailto:press@yerdrink.com" className="text-sm text-muted-foreground hover:text-white transition-colors">
            Press Inquiries: <span className="underline">press@yerdrink.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
