import { Zap, Droplets, Heart, Sparkles } from "lucide-react";

export default function BrandTicker() {
  const items = [
    "MORE THAN A MATE",
    "STAY CHARGED",
    "STAY YOU",
    "CLEAN WATER IMPACT",
    "HYDRATION WITH GRAVITY",
    "NO SUGAR CRASH",
    "ORGANIC ENERGY",
    "DRINK UP. WELLS UP."
  ];

  return (
    <div id="brand-ticker" className="py-6 bg-black text-primary overflow-hidden border-y border-white/10 relative z-20">
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-2xl md:text-4xl font-display font-bold uppercase tracking-wider">
                {item}
              </span>
              <Zap className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
