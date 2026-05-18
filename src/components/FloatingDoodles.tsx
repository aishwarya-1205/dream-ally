import { motion } from "framer-motion";
import { Star, Music, Palette, Heart, Sparkles, Cloud } from "lucide-react";
import type { ReactNode } from "react";

type Doodle = {
  icon: ReactNode;
  className: string;
  duration: number;
  delay?: number;
};

const defaultDoodles: Doodle[] = [
  { icon: <Star className="h-8 w-8 text-sunny fill-sunny" />, className: "top-[10%] left-[6%]", duration: 6 },
  { icon: <Music className="h-7 w-7 text-grape" />, className: "top-[20%] right-[8%]", duration: 7, delay: 1 },
  { icon: <Palette className="h-9 w-9 text-coral" />, className: "bottom-[18%] left-[10%]", duration: 8, delay: 0.5 },
  { icon: <Heart className="h-6 w-6 text-bubble fill-bubble" />, className: "top-[45%] left-[3%]", duration: 5, delay: 1.5 },
  { icon: <Sparkles className="h-7 w-7 text-sky" />, className: "bottom-[30%] right-[6%]", duration: 6.5, delay: 0.8 },
  { icon: <Cloud className="h-10 w-10 text-sky/60 fill-sky/40" />, className: "top-[8%] right-[28%]", duration: 9 },
];

export function FloatingDoodles({ doodles = defaultDoodles }: { doodles?: Doodle[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {doodles.map((d, i) => (
        <motion.div
          key={i}
          className={`absolute ${d.className}`}
          animate={{ y: [0, -22, 0], rotate: [0, 8, -6, 0] }}
          transition={{ duration: d.duration, delay: d.delay ?? 0, repeat: Infinity, ease: "easeInOut" }}
        >
          {d.icon}
        </motion.div>
      ))}
    </div>
  );
}
