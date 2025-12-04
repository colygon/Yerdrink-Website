import { motion } from "framer-motion";
import { Megaphone, Shirt, Truck, Ticket } from "lucide-react";

export default function MarketingStrategy() {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">GTM STRATEGY</h2>
          <p className="text-xl text-muted-foreground">Lifestyle-led sampling. Missions that convert into moments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Truck,
              title: "Street Presence",
              desc: "Painted delivery trucks & branded window takeovers",
              color: "bg-orange-100 text-orange-600"
            },
            {
              icon: Shirt,
              title: "Merch Culture",
              desc: "High-quality gear people actually want to wear",
              color: "bg-purple-100 text-purple-600"
            },
            {
              icon: Ticket,
              title: "Venue Integration",
              desc: "Menus featuring the drink & backstage access",
              color: "bg-blue-100 text-blue-600"
            },
            {
              icon: Megaphone,
              title: "Community Events",
              desc: "Uplifting local businesses & cultural moments",
              color: "bg-lime-100 text-lime-600"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-3xl bg-white border border-border hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
