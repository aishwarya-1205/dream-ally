import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Calendar, IndianRupee, Sparkles, Gift, MapPin, Ticket } from "lucide-react";
import campImg from "@/assets/summer-camp.jpg";
import parkImg from "@/assets/amusement-park.jpg";

const rides = [
  "Go Kart", "Archery", "Air Gun", "Trampoline", "Rock Climbing",
  "Water Zorb", "Paintball", "Gaming Arcade", "VR", "Bouncy Castle", "Club Games",
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const mins = Math.floor((diff / 60000) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export function SummerCamp() {
  const target = new Date("2026-05-25T09:00:00");
  const t = useCountdown(target);

  return (
    <section id="camp" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-rainbow opacity-60" />
      <div className="absolute top-10 left-10 text-6xl animate-float">🎈</div>
      <div className="absolute bottom-20 right-12 text-6xl animate-float-slow">🎪</div>

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-extrabold tracking-wider uppercase text-coral shadow-playful">
            ☀️ Summer Camp 2026
          </span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-balance">
            Dream Ally{" "}
            <span className="gradient-text">Summer Camp</span>
          </h2>
          <p className="mt-4 text-foreground/70 text-lg">
            21 days of music, art, dance, karate, coding & adventure — all in one unforgettable summer.
          </p>
        </div>

        {/* Hero camp card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 rounded-[2.5rem] overflow-hidden bg-white border-4 border-white shadow-playful grid lg:grid-cols-2"
        >
          <img src={campImg} alt="Summer camp activities" loading="lazy" className="w-full h-72 lg:h-full object-cover" />
          <div className="p-7 md:p-10">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/30 text-foreground px-3 py-1.5 text-sm font-bold">
                <Calendar className="h-4 w-4" /> 25 May – 15 June
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/40 text-foreground px-3 py-1.5 text-sm font-bold">
                <IndianRupee className="h-4 w-4" /> 2,999 only
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/25 text-foreground px-3 py-1.5 text-sm font-bold">
                <Sparkles className="h-4 w-4" /> All-inclusive
              </span>
            </div>
            <h3 className="mt-4 text-2xl md:text-3xl font-extrabold">Everything your child loves, in one camp.</h3>
            <p className="mt-2 text-foreground/70">
              Keyboard, Guitar, Dance, Drawing & Sketching, Art & Craft, Yoga, Karate, Music, Tabla and Kids Coding —
              taught by our expert mentors in a safe, joyful environment.
            </p>

            {/* Countdown */}
            <div className="mt-6 grid grid-cols-4 gap-2">
              {[
                { label: "Days", v: t.days },
                { label: "Hours", v: t.hours },
                { label: "Mins", v: t.mins },
                { label: "Secs", v: t.secs },
              ].map((c) => (
                <div key={c.label} className="rounded-2xl bg-primary text-primary-foreground py-3 text-center">
                  <div className="text-2xl md:text-3xl font-extrabold tabular-nums">
                    {String(c.v).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider font-bold opacity-80">{c.label}</div>
                </div>
              ))}
            </div>

            <a
              href="#enroll"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral text-white px-6 py-3.5 font-bold shadow-playful hover:scale-105 transition-transform"
            >
              <Ticket className="h-5 w-5" /> Reserve a Spot
            </a>
          </div>
        </motion.div>

        {/* Amusement Park special card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-[2.5rem] overflow-hidden bg-foreground text-background shadow-playful grid lg:grid-cols-[1.1fr_1fr] relative"
        >
          <div className="absolute top-4 right-4 z-10 rotate-12">
            <div className="rounded-full bg-sunny text-foreground px-4 py-2 font-extrabold shadow-pop text-sm">
              🎉 Special Offer!
            </div>
          </div>
          <div className="p-7 md:p-10">
            <span className="inline-block rounded-full bg-bubble/30 text-background px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
              Special Event • 14 June
            </span>
            <h3 className="mt-3 text-3xl md:text-4xl font-extrabold">
              Ghirne Amusement Park Trip 🎢
            </h3>
            <p className="mt-2 text-background/80">
              A full day of rides, thrills and giggles — included in your Dream Ally Summer Camp.
            </p>

            <div className="mt-5 rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-sunny font-extrabold">
                <Gift className="h-5 w-5" /> Golden Pass worth ₹1,499
              </div>
              <div className="mt-1 text-2xl font-extrabold">
                Yours for just <span className="text-mint">₹999</span>
              </div>
              <div className="mt-2 text-sm text-background/75">
                Includes complimentary snacks & drinks all day long.
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {rides.map((r) => (
                <span key={r} className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold">
                  {r}
                </span>
              ))}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-background/80 text-sm">
              <MapPin className="h-4 w-4" /> Pickup & drop arranged from Dream Ally
            </div>
          </div>
          <img src={parkImg} alt="Amusement park rides and activities" loading="lazy" className="w-full h-64 lg:h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
