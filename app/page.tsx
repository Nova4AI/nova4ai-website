import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import HowWeWork from "@/components/sections/HowWeWork";
import Results from "@/components/sections/Results";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <About />
        <HowWeWork />
        <Results />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
