import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Placeholder images for social feed - using colored blocks if actual images aren't available, or reuse some assets
import img1 from "@assets/generated_images/hero_background_with_yerba_mate_splash_and_energy_elements.png";
import img2 from "@assets/Untitled_design_(4)_copy_5_1765663075368.png";
import img3 from "@assets/Untitled+design+(3)_1764826738982.webp";
import img4 from "@assets/stock_images/professional_beverag_a932cd54.jpg";

const socialPosts = [
  { img: img1, caption: "Start your morning right. ⚡️" },
  { img: img2, caption: "Hydration that hits back." },
  { img: img3, caption: "Building wells, one can at a time." },
  { img: img4, caption: "Fresh from the source." },
];

export default function SocialFeed() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-black mb-4">JOIN THE MOVEMENT</h2>
            <p className="text-xl text-muted-foreground">Follow along @yerdrink</p>
          </div>
          <div className="flex gap-4">
            <Button 
              size="lg" 
              className="bg-black text-white hover:bg-zinc-800 rounded-full px-8 h-14 text-lg font-bold"
              onClick={() => window.open('https://instagram.com/yerdrink', '_blank')}
            >
              <Instagram className="w-5 h-5 mr-2" />
              Instagram
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="rounded-full px-8 h-14 text-lg font-bold"
              onClick={() => window.open('https://tiktok.com/@yerdrink', '_blank')}
            >
              TikTok
              <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socialPosts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img 
                src={post.img} 
                alt={post.caption} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
