import { motion } from "framer-motion";
const items = [
  { src: "/gallery/image1.png", caption: "Calm Little Yogis", color: "bg-mint" },
  { src: "/gallery/image2.png", caption: "Creative Minds in Action", color: "bg-sunny" },
  { src: "/gallery/image3.png", caption: "Little Achievers", color: "bg-coral" },
  { src: "/gallery/image4.jpg", caption: "Martial Arts Stars", color: "bg-sky" },
  { src: "/gallery/image5.jpg", caption: "Musical Maestros", color: "bg-bubble" },
  { src: "/gallery/image6.png", caption: "Colorful Expressions", color: "bg-grape" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-sky/30 text-primary px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            Gallery
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            Little artists at <span className="gradient-text">work</span>
          </h2>
        </div>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="group break-inside-avoid mb-5 relative overflow-hidden rounded-3xl border-4 border-white shadow-playful"
            >
              <img
                src={it.src}
                alt={it.caption}
                loading="lazy"
                className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
              />
              <figcaption className={`absolute inset-x-3 bottom-3 rounded-2xl ${it.color}/95 text-foreground px-4 py-2 font-extrabold opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all`}>
                {it.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
