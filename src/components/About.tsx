import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Users, BookOpen, ShieldCheck, GraduationCap } from "lucide-react";
import painting from "@/assets/about-painting.jpg";
import dance from "@/assets/about-dance.jpg";
import music from "@/assets/about-music.jpg";
import coding from "@/assets/about-coding.jpg";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Happy Students", color: "bg-coral/20 text-coral" },
  { icon: BookOpen, value: 10, suffix: "+", label: "Creative Courses", color: "bg-mint/30 text-mint" },
  { icon: ShieldCheck, value: 100, suffix: "%", label: "Safe Environment", color: "bg-sky/30 text-sky" },
  { icon: GraduationCap, value: 15, suffix: "+", label: "Expert Mentors", color: "bg-grape/20 text-grape" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.round(to * (0.5 - Math.cos(Math.PI * p) / 2)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function About() {
  const images = [
    { src: painting, alt: "Kid painting", rotate: "-rotate-3", color: "bg-bubble" },
    { src: dance, alt: "Kids dancing", rotate: "rotate-2", color: "bg-sunny" },
    { src: music, alt: "Kid playing keyboard", rotate: "rotate-3", color: "bg-mint" },
    { src: coding, alt: "Kids coding", rotate: "-rotate-2", color: "bg-sky" },
  ];

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative ${img.rotate} ${i % 2 === 0 ? "mt-8" : ""}`}
              >
                <div className={`absolute inset-0 ${img.color} rounded-3xl translate-x-2 translate-y-2`} />
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="relative w-full h-44 md:h-56 object-cover rounded-3xl border-4 border-white shadow-playful"
                />
              </motion.div>
            ))}
          </div>

          <div>
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block rounded-full bg-coral/20 text-coral px-3 py-1 text-xs font-extrabold tracking-wider uppercase"
            >
              About Dream Ally
            </motion.span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
              Where every child becomes an <span className="gradient-text">artist, athlete & innovator</span>.
            </h2>
            <p className="mt-4 text-foreground/70 text-lg">
              Dream Ally is a creative learning school in Patna where kids
              discover their spark through music, dance, art, coding, karate
              and more. We grow confidence, expression and discipline — all
              wrapped in fun, friendly classrooms.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-3xl bg-white border-2 border-border p-5 hover:-translate-y-1 hover:shadow-playful transition-all"
                >
                  <div className={`h-11 w-11 rounded-2xl grid place-items-center ${s.color}`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 text-3xl font-extrabold">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground font-semibold">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
