import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "What ages do you teach?", a: "Dream Ally welcomes children aged 3 to 14. We group classes by age so every child learns at the right pace." },
  { q: "Can I book a free demo class?", a: "Absolutely! Tap 'Book Free Demo' and our team will set up a trial class within 48 hours." },
  { q: "Are the teachers trained?", a: "Yes — all our mentors are experienced, background-verified, and trained in child-friendly teaching methods." },
  { q: "What's included in the Summer Camp fee?", a: "All 10 activities, materials, snacks during the day, and the Ghirne Amusement Park trip with discounted Golden Pass." },
  { q: "Is the academy safe for young kids?", a: "Our space is fully child-safe with CCTV, soft flooring, sanitised equipment and trained staff at all times." },
  { q: "Do you offer batch flexibility?", a: "Yes — weekday and weekend batches available. We'll help you pick a schedule that works for your family." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-sunny/40 text-foreground px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
            FAQs
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-balance">
            Parent <span className="gradient-text">questions</span>, answered.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-3xl border-2 transition-all ${
                  isOpen ? "bg-secondary/40 border-primary/30" : "bg-background border-border"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left p-5 font-extrabold"
                >
                  <span>{f.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-foreground/75">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
