import { motion } from "framer-motion";
import { Mic, MonitorPlay, Swords, Users, Zap } from "lucide-react";

export default function TourFormat() {
  const segments = [
    {
      icon: Zap,
      title: "Welcome to the Vibe",
      desc: "What vibe coding is, how it works, why it’s the future.",
      color: "bg-yellow-500"
    },
    {
      icon: MonitorPlay,
      title: "Live AI Demos",
      desc: "Watch prompts transform in real-time: 'Make this email feel like a 90’s basketball commercial'.",
      color: "bg-blue-500"
    },
    {
      icon: Swords,
      title: "Audience Battles",
      desc: "Crowd members compete to see who can get the wildest output from the AI.",
      color: "bg-red-500"
    },
    {
      icon: Users,
      title: "Workshops",
      desc: "Small groups learn prompting fundamentals and creative workflows.",
      color: "bg-green-500"
    },
    {
      icon: Mic,
      title: "The Vibe Manifesto",
      desc: "Closing keynote: The future belongs to creative communicators.",
      color: "bg-purple-500"
    }
  ];

  return (
    <section id="tour" className="py-32 bg-black text-white">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">THE EXPERIENCE</h2>
          <p className="text-xl text-muted-foreground">
            Part workshop, part live show, part cultural movement. Think TED Talk meets masterclass meets late-night show.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-3xl border border-white/10 bg-zinc-900/50 hover:bg-zinc-900 transition-colors group relative overflow-hidden ${i === 3 || i === 4 ? 'md:col-span-1 lg:col-span-1.5' : ''}`}
            >
              <div className={`absolute top-0 right-0 w-24 h-24 ${item.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />
              
              <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-6 text-white shadow-lg`}>
                <item.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
