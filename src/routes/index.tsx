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

export default function Index() {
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
