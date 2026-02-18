import { motion } from "framer-motion";

const linktreeLinks = [
  {
    label: "@yerdrink on Instagram",
    url: "https://www.instagram.com/yerdrink",
    icon: "📸",
  },
  {
    label: "Yerdrink TikTok",
    url: "https://www.tiktok.com/@yerdrink",
    icon: "🎵",
  },
  {
    label: "Add Yerdrink on Snapchat",
    url: "https://www.snapchat.com/add/yerdrink",
    icon: "👻",
  },
  {
    label: "Follow on X",
    url: "https://x.com/yerdrink",
    icon: "𝕏",
  },
  {
    label: "Invest in Yerdrink",
    url: "https://bit.ly/yerdeck",
    icon: "📊",
  },
  {
    label: "Retailing or Distributing?",
    url: "#wholesale",
    icon: "🏪",
    isInternal: true,
  },
];

export default function FollowUs() {
  const handleClick = (link: typeof linktreeLinks[0], e: React.MouseEvent) => {
    if (link.isInternal) {
      e.preventDefault();
      document.getElementById("wholesale")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 bg-black text-white">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-display font-black">FOLLOW US</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:flex-wrap items-center justify-center gap-3 w-full max-w-sm lg:max-w-4xl mx-auto"
        >
          {linktreeLinks.map((link, i) => (
            <a
              key={i}
              href={link.isInternal ? "#wholesale" : link.url}
              target={link.isInternal ? undefined : "_blank"}
              rel={link.isInternal ? undefined : "noopener noreferrer"}
              onClick={(e) => handleClick(link, e)}
              data-testid={`link-followus-${i}`}
              className="w-full lg:w-auto flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-4 text-white font-semibold text-sm hover:bg-primary/20 hover:border-primary/40 hover:scale-[1.02] transition-all active:scale-95"
            >
              <span className="text-lg">{link.icon}</span>
              <span className="flex-1 lg:flex-none text-center">{link.label}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
