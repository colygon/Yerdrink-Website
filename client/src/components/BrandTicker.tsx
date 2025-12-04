import { Zap, Droplets, Heart, Globe } from "lucide-react";

export default function BrandTicker() {
  const items = [
    "MORE THAN A MATE",
    "STAY CHARGED",
    "CLEAN WATER IMPACT",
    "HYDRATION WITH GRAVITY",
    "NO SUGAR CRASH",
    "ORGANIC ENERGY",
    "DRINK UP. WELLS UP."
  ];

  return (
    <div className="py-6 bg-[#D4AF37] text-[#1A3C28] overflow-hidden border-y border-[#1A3C28]/10 relative z-20">
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-2xl md:text-3xl font-display font-bold uppercase tracking-wider">
                {item}
              </span>
              <Globe className="w-6 h-6 md:w-8 md:h-8 opacity-50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
