import { motion } from "framer-motion";
import { Sparkles, Calendar } from "lucide-react";
import heroImg from "@/assets/hero-kids.jpg";
import { FloatingDoodles } from "./FloatingDoodles";

export function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-16 md:pb-28 overflow-hidden">
      <FloatingDoodles />
      {/* Blobs */}
      <div className="absolute -top-20 -left-24 h-80 w-80 rounded-full bg-bubble/40 blur-3xl" />
      <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-sky/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur px-4 py-1.5 text-sm font-bold text-primary shadow-playful"
          >
            <Sparkles className="h-4 w-4 text-coral" />
            Patna's most magical kids academy
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-balance"
          >
            A World of{" "}
            <span className="gradient-text">Creativity</span>,
            <br className="hidden sm:block" /> Fun &{" "}
            <span className="relative inline-block">
              Learning
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 9 Q 50 0, 100 7 T 198 5" stroke="var(--coral)" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            for Kids!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-lg text-foreground/70 max-w-xl"
          >
            Music, dance, art, coding, karate & more — Dream Ally is where little
            dreamers grow into confident, curious creators. ✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#enroll"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 font-bold shadow-playful hover:scale-105 transition-transform"
            >
              <Sparkles className="h-5 w-5" /> Enroll Now
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-primary border-2 border-primary px-6 py-3.5 font-bold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Calendar className="h-5 w-5" /> Book Free Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex items-center gap-6 text-sm text-foreground/70"
          >
            <div className="flex -space-x-2">
              {["bg-coral", "bg-mint", "bg-sunny", "bg-grape", "bg-bubble"].map((c, i) => (
                <div key={i} className={`h-9 w-9 rounded-full ${c} border-2 border-white`} />
              ))}
            </div>
            <span>
              <strong className="text-foreground">500+</strong> happy little dreamers
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-rainbow rounded-[2.5rem] blur-2xl opacity-60" />
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-playful bg-white p-3">
            <img
              src={heroImg}
              alt="Happy kids creating art, dancing and learning at Dream Ally"
              className="w-full h-auto rounded-[2rem]"
              width={1536}
              height={1152}
            />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-playful px-4 py-3 flex items-center gap-3"
          >
            <div className="h-10 w-10 rounded-xl bg-mint grid place-items-center text-xl">🎨</div>
            <div>
              <div className="text-xs text-muted-foreground">Today's class</div>
              <div className="font-bold text-sm">Art & Craft Magic</div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -top-4 -right-4 bg-sunny text-foreground rounded-2xl shadow-playful px-4 py-3 font-bold rotate-6"
          >
            🌟 4.9 / 5
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
