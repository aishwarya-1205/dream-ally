import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const activities = [
  { emoji: "🎹", name: "Keyboard", desc: "Tickle the ivories with playful melodies.", color: "bg-sky/30", ring: "ring-sky" },
  { emoji: "🎸", name: "Guitar", desc: "Strum your first songs from day one.", color: "bg-coral/25", ring: "ring-coral" },
  { emoji: "💃", name: "Dance", desc: "Move, groove and shine on stage.", color: "bg-bubble/40", ring: "ring-bubble" },
  { emoji: "✏️", name: "Drawing & Sketching", desc: "Lines, shades and big imaginations.", color: "bg-mint/40", ring: "ring-mint" },
  { emoji: "🎨", name: "Art & Craft", desc: "Glue, glitter and gorgeous creations.", color: "bg-sunny/40", ring: "ring-sunny" },
  { emoji: "🧘", name: "Yoga", desc: "Calm minds and strong little bodies.", color: "bg-mint/30", ring: "ring-mint" },
  { emoji: "🥋", name: "Karate", desc: "Focus, discipline and confidence.", color: "bg-coral/30", ring: "ring-coral" },
  { emoji: "🎵", name: "Music", desc: "Singing, rhythm and joyful sounds.", color: "bg-grape/25", ring: "ring-grape" },
  { emoji: "🥁", name: "Tabla", desc: "The heartbeat of Indian classical.", color: "bg-tangerine/30", ring: "ring-tangerine" },
  { emoji: "💻", name: "Kids Coding", desc: "Build games & animations with Scratch.", color: "bg-sky/40", ring: "ring-sky" },
];

export function Activities() {
  return (
    <section id="activities" className="relative py-20 md:py-28 bg-white">
      <div className="absolute inset-0 bg-rainbow opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-grape/20 text-grape px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            Skills & Activities
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            10 magical ways to <span className="gradient-text">spark joy</span>
          </h2>
          <p className="mt-4 text-foreground/70 text-lg">
            Pick one. Pick all. Every class is designed for curious little hands and big imaginations.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {activities.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 5) * 0.06 }}
              whileHover={{ y: -8, rotate: -1 }}
              className="group relative rounded-3xl bg-white border-2 border-border p-5 shadow-sm hover:shadow-playful transition-all"
            >
              <div className={`h-16 w-16 rounded-2xl grid place-items-center text-3xl ${a.color} group-hover:animate-wiggle`}>
                {a.emoji}
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{a.name}</h3>
              <p className="mt-1 text-sm text-foreground/70">{a.desc}</p>
              <a href="#enroll" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
