import { motion } from "framer-motion";
import { ShieldCheck, Award, Smile, Brain, Palette, Heart, Hand, Users } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Safe Environment", color: "bg-mint/40 text-mint" },
  { icon: Award, title: "Expert Trainers", color: "bg-sunny/40 text-tangerine" },
  { icon: Smile, title: "Fun Learning", color: "bg-bubble/40 text-bubble" },
  { icon: Brain, title: "Personality Development", color: "bg-grape/25 text-grape" },
  { icon: Palette, title: "Creative Growth", color: "bg-coral/25 text-coral" },
  { icon: Heart, title: "Confidence Building", color: "bg-bubble/40 text-bubble" },
  { icon: Hand, title: "Interactive Activities", color: "bg-sky/40 text-sky" },
  { icon: Users, title: "Friendly Teachers", color: "bg-mint/40 text-mint" },
];

export function WhyParents() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-mint/40 text-foreground px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            Why Parents ❤️ Dream Ally
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            Built for kids. Trusted by <span className="gradient-text">parents</span>.
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white border-2 border-border p-6 hover:shadow-playful transition-all"
            >
              <div className={`h-14 w-14 rounded-2xl grid place-items-center ${it.color}`}>
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-extrabold text-lg">{it.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
