import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Instagram, MapPin, Mail, Send } from "lucide-react";
import { toast } from "sonner";

export function ContactFooter() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const age = formData.get('age');
    const activity = formData.get('activity');
    const message = formData.get('message') || 'None';

    const text = `Hi, I want to book a free demo class!%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Child's Age:* ${age}%0A*Activity:* ${activity}%0A*Message:* ${message}`;

    setTimeout(() => {
      window.open(`https://wa.me/917543028846?text=${text}`, '_blank');
      setSubmitting(false);
      toast.success("🎉 Redirecting to WhatsApp...");
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <footer id="contact" className="relative">
      {/* contact section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block rounded-full bg-mint/40 text-foreground px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
              Get in touch
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
              Let's start your child's <span className="gradient-text">creative journey</span>.
            </h2>
            <p className="mt-4 text-foreground/70 text-lg">
              Drop us a message or visit our school. We'd love to give you a tour!
            </p>

            <div className="mt-8 space-y-4">
              <a href="tel:7543028846" className="flex items-center gap-4 rounded-2xl bg-white border-2 border-border p-4 hover:shadow-playful transition-all group">
                <div className="h-12 w-12 rounded-xl bg-coral/25 grid place-items-center text-coral group-hover:animate-wiggle">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Call us</div>
                  <div className="font-extrabold text-lg">7543028846</div>
                </div>
              </a>

              <a href="https://instagram.com/dreamally_academy" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-white border-2 border-border p-4 hover:shadow-playful transition-all group">
                <div className="h-12 w-12 rounded-xl bg-bubble/40 grid place-items-center text-bubble group-hover:animate-wiggle">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Instagram</div>
                  <div className="font-extrabold text-lg">@dreamally_academy</div>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-white border-2 border-border p-4">
                <div className="h-12 w-12 rounded-xl bg-mint/40 grid place-items-center text-mint">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Visit us</div>
                  <div className="font-extrabold">Dream Ally, Ashiana Digha Road, Patna</div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl overflow-hidden border-4 border-white shadow-playful">
              <iframe
                title="Dream Ally location"
                src="https://www.google.com/maps?q=Dream+Ally+Academy,+Ashiana+Digha+Road,+Patna&output=embed"
                className="w-full h-64"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="relative rounded-[2.5rem] bg-white border-2 border-border p-7 md:p-10 shadow-playful"
          >
            <div className="absolute -top-5 -right-5 bg-sunny rounded-2xl px-4 py-2 font-extrabold rotate-6 shadow-pop">
              ✨ Free Demo!
            </div>
            <h3 className="text-2xl font-extrabold">Book a free demo class</h3>
            <p className="text-foreground/70 text-sm mt-1">Fill in your details — we'll call within 24 hours.</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Parent's Name</span>
                <input required type="text" name="name" className="mt-1 w-full rounded-2xl border-2 border-border bg-background px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary" />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone</span>
                <input required type="tel" name="phone" className="mt-1 w-full rounded-2xl border-2 border-border bg-background px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary" />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Child's Age</span>
                <input type="number" name="age" className="mt-1 w-full rounded-2xl border-2 border-border bg-background px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary" />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Activity</span>
                <select name="activity" className="mt-1 w-full rounded-2xl border-2 border-border bg-background px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Summer Camp</option>
                  <option>Kids Coding</option>
                  <option>Music / Keyboard</option>
                  <option>Dance</option>
                  <option>Art & Craft</option>
                  <option>Karate</option>
                  <option>Yoga</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</span>
                <textarea name="message" rows={3} className="mt-1 w-full rounded-2xl border-2 border-border bg-background px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your little one..." />
              </label>
            </div>

            <button
              disabled={submitting}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 font-extrabold shadow-playful hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              <Send className="h-5 w-5" /> {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <div className="relative bg-foreground text-background pt-20 pb-10">
        <svg className="absolute -top-1 left-0 w-full h-[80px] rotate-180" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,64 C240,128 480,0 720,48 C960,96 1200,16 1440,64 L1440,120 L0,120 Z" fill="var(--color-foreground)" />
        </svg>

        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-3 gap-10">
          <div>
            <img src="/logo.svg" alt="Dream Ally" className="h-14 bg-white rounded-2xl p-1.5" />
            <p className="mt-4 text-background/70 max-w-xs">
              A magical creative learning space in Patna — where every child is an artist.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://instagram.com/dreamally_academy" target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center rounded-xl bg-white/10 hover:bg-bubble hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="tel:7543028846" className="h-10 w-10 grid place-items-center rounded-xl bg-white/10 hover:bg-mint hover:text-foreground transition-colors">
                <Phone className="h-5 w-5" />
              </a>
              <a href="mailto:hello@dreamally.in" className="h-10 w-10 grid place-items-center rounded-xl bg-white/10 hover:bg-sunny hover:text-foreground transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-extrabold text-lg">Explore</h4>
            <ul className="mt-4 space-y-2 text-background/70">
              <li><a href="#about" className="hover:text-sunny">About</a></li>
              <li><a href="#activities" className="hover:text-sunny">Activities</a></li>
              <li><a href="#camp" className="hover:text-sunny">Summer Camp 2026</a></li>
              <li><a href="#gallery" className="hover:text-sunny">Gallery</a></li>
              <li><a href="#coding" className="hover:text-sunny">Kids Coding</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-lg">Visit</h4>
            <p className="mt-4 text-background/70">
              Dream Ally Academy
              <br />
              Ashiana Digha Road
              <br />
              Patna, Bihar
            </p>
            <p className="mt-3 text-background/70">📞 7543028846</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-background/60 text-sm">
          © {new Date().getFullYear()} Dream Ally Academy. Made with ❤️ for little dreamers.
        </div>
      </div>
    </footer>
  );
}
