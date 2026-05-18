import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Activities } from "@/components/Activities";
import { SummerCamp } from "@/components/SummerCamp";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { WhyParents } from "@/components/WhyParents";
import { CodingSection } from "@/components/CodingSection";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { ContactFooter } from "@/components/ContactFooter";
import { FloatingEnroll } from "@/components/FloatingEnroll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Ally — Kids Art, Music, Dance & Coding Academy in Patna" },
      {
        name: "description",
        content:
          "Dream Ally is Patna's most loved creative kids academy — music, dance, art, karate, coding & a magical Summer Camp 2026. Book a free demo today!",
      },
      { property: "og:title", content: "Dream Ally — Where Every Child is an Artist" },
      { property: "og:description", content: "Fun, creativity & confidence for kids 3–14 in Patna." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Activities />
        <SummerCamp />
        <Gallery />
        <Testimonials />
        <WhyParents />
        <CodingSection />
        <FAQ />
        <CTA />
        <ContactFooter />
      </main>
      <FloatingEnroll />
      <Toaster position="top-center" richColors />
    </div>
  );
}
