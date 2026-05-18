import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Mom of Aanya, 7",
    quote: "My child waits eagerly for every class! The teachers make learning feel like play.",
    avatar: "👩🏽",
    color: "bg-bubble/40",
  },
  {
    name: "Rohit Kumar",
    role: "Dad of Vivaan, 9",
    quote: "Dream Ally helped my son become more confident, expressive and disciplined.",
    avatar: "👨🏻",
    color: "bg-mint/40",
  },
  {
    name: "Anjali Singh",
    role: "Mom of Myra, 6",
    quote: "The environment is safe, fun and inspiring. My daughter has discovered her love for art here.",
    avatar: "👩🏻",
    color: "bg-sunny/40",
  },
  {
    name: "Aman Verma",
    role: "Dad of Reyansh, 8",
    quote: "Worth every rupee. The summer camp was the highlight of my kid's year!",
    avatar: "👨🏽",
    color: "bg-coral/30",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-coral/20 text-coral px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            Parent Love
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            Hugs & happy <span className="gradient-text">reviews</span>
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-3xl border-2 border-border bg-background p-6 md:p-8 hover:-translate-y-1 hover:shadow-playful transition-all"
            >
              <Quote className="absolute top-4 right-4 h-10 w-10 text-primary/15" />
              <div className="flex items-center gap-4">
                <div className={`h-14 w-14 rounded-2xl grid place-items-center text-3xl ${t.color}`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-extrabold">{t.name}</div>
                  <div className="text-xs text-muted-foreground font-semibold">{t.role}</div>
                </div>
              </div>
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-sunny text-sunny" />
                ))}
              </div>
              <p className="mt-3 text-foreground/80 text-lg leading-relaxed">"{t.quote}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
