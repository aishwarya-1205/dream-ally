import { motion } from "framer-motion";
import { Code2, Gamepad2, Sparkles, Bot } from "lucide-react";
import codingImg from "@/assets/about-coding.jpg";

const features = [
  { icon: Code2, title: "Scratch & Block Coding", desc: "Drag-and-drop fun that teaches real logic." },
  { icon: Gamepad2, title: "Games & Animations", desc: "Build playable games your child will brag about." },
  { icon: Bot, title: "Robots & AI Basics", desc: "Friendly intro to how machines think." },
  { icon: Sparkles, title: "Creativity First", desc: "Learn programming through stories and play." },
];

export function CodingSection() {
  return (
    <section id="coding" className="relative py-20 md:py-28 bg-foreground text-background overflow-hidden">
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-grape/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky/40 blur-3xl" />
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--background) 1px, transparent 1px), linear-gradient(90deg, var(--background) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute -inset-3 bg-gradient-to-tr from-grape to-sky rounded-[2.5rem] blur-xl opacity-50" />
          <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-background/10 shadow-playful">
            <img src={codingImg} alt="Kids learning to code" loading="lazy" className="w-full" />
          </div>
        </motion.div>

        <div>
          <span className="inline-block rounded-full bg-sky/30 text-background px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            Kids Coding 💻
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            Where little dreamers learn to{" "}
            <span className="bg-gradient-to-r from-sunny via-bubble to-mint bg-clip-text text-transparent">
              build the future
            </span>.
          </h2>
          <p className="mt-4 text-background/80 text-lg">
            Our coding classes turn screen time into superpowers. Through Scratch,
            games, animations and friendly robots, kids learn problem-solving
            disguised as pure fun.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur">
                <div className="h-11 w-11 rounded-xl bg-sky/30 grid place-items-center">
                  <f.icon className="h-5 w-5 text-sunny" />
                </div>
                <div className="mt-3 font-extrabold">{f.title}</div>
                <div className="text-sm text-background/70">{f.desc}</div>
              </div>
            ))}
          </div>

          <a href="#enroll" className="mt-8 inline-flex items-center gap-2 rounded-full bg-sunny text-foreground px-6 py-3.5 font-extrabold shadow-playful hover:scale-105 transition-transform">
            Start coding adventures →
          </a>
        </div>
      </div>
    </section>
  );
}
