import { motion } from "framer-motion";
import { Sparkles, MapPin, Phone } from "lucide-react";

export function CTA() {
  return (
    <section id="enroll" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 md:p-16 text-center bg-gradient-to-br from-primary via-grape to-coral text-primary-foreground shadow-playful"
        >
          {/* doodles */}
          <div className="absolute top-6 left-6 text-4xl animate-float">⭐</div>
          <div className="absolute top-10 right-10 text-4xl animate-float-slow">🎨</div>
          <div className="absolute bottom-6 left-12 text-4xl animate-bob">🎸</div>
          <div className="absolute bottom-10 right-16 text-4xl animate-float">🎈</div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-balance">
            Give your child a <em className="not-italic text-sunny">creative</em> childhood.
          </h2>
          <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Join 500+ families who chose Dream Ally as the place where their
            children laugh, learn and bloom.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-sunny text-foreground px-6 py-3.5 font-extrabold shadow-playful hover:scale-105 transition-transform">
              <Sparkles className="h-5 w-5" /> Enroll Today
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 backdrop-blur text-primary-foreground px-6 py-3.5 font-bold hover:bg-white/25 transition-colors">
              <MapPin className="h-5 w-5" /> Visit Our School
            </a>
            <a href="tel:7543028846" className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-6 py-3.5 font-bold hover:bg-secondary transition-colors">
              <Phone className="h-5 w-5" /> Call Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
