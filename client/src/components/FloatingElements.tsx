import { motion } from "framer-motion";
import { Zap, Leaf } from "lucide-react";

export default function FloatingElements() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Leaves */}
      <motion.div 
        className="absolute top-[15%] right-[10%] text-primary/20"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Leaf className="w-24 h-24" />
      </motion.div>
      
      <motion.div 
        className="absolute top-[45%] left-[5%] text-secondary/20"
        animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Leaf className="w-32 h-32" />
      </motion.div>

      {/* Floating Bolts */}
      <motion.div 
        className="absolute top-[25%] left-[20%] text-primary/10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Zap className="w-16 h-16" />
      </motion.div>

      <motion.div 
        className="absolute bottom-[20%] right-[15%] text-secondary/10"
        animate={{ scale: [1, 1.3, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Zap className="w-20 h-20" />
      </motion.div>
    </div>
  );
}
