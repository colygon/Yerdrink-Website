import { motion } from "framer-motion";
import canPourImage from "@/assets/images/can-pour-gold.png";
import yerdrinkLogo from "@assets/IMG_9422_1771458832082.JPG";
import ingredientArt from "@assets/Untitled_design_(4)_copy_3_1764837000998-CZs28KUO_1771459152602.png";

export default function Press() {
  return (
    <section className="py-0 bg-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full relative"
      >
        <img
          src={canPourImage}
          alt="Yerdrink can pouring sparkling golden liquid into a glass of ice"
          className="w-full h-auto object-cover"
          data-testid="img-can-pour"
        />
        <div className="absolute inset-0 flex items-center justify-start pointer-events-none">
          <div className="relative ml-[15%] md:ml-[20%] -mt-[5%]">
            <img
              src={yerdrinkLogo}
              alt="Yerdrink Logo"
              className="w-24 md:w-40 lg:w-52 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            />
            <img
              src={ingredientArt}
              alt="Coconut, lime and yerba mate leaf"
              className="w-16 md:w-28 lg:w-36 mx-auto mt-1 md:mt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
