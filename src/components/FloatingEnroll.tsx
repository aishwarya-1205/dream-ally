import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function FloatingEnroll() {
  return (
    <motion.a
      href="#contact"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-coral text-white pl-4 pr-5 py-3 font-extrabold shadow-playful"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
        <Sparkles className="relative h-4 w-4" />
      </span>
      Free Demo
    </motion.a>
  );
}
