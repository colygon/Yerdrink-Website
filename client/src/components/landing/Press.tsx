import { motion } from "framer-motion";
import canPourImage from "@assets/can_yerdrink_1771458537434.png";

export default function Press() {
  return (
    <section className="py-0 bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full"
      >
        <img
          src={canPourImage}
          alt="Yerdrink can pouring sparkling golden liquid into a glass of ice"
          className="w-full h-auto object-cover"
          data-testid="img-can-pour"
        />
      </motion.div>
    </section>
  );
}
