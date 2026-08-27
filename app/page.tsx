import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import ReelShowcase from "@/components/ReelShowcase";
import PainSection from "@/components/PainSection";
import WhatYouGet from "@/components/WhatYouGet";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import AboutMe from "@/components/AboutMe";
import GuaranteeScarcity from "@/components/GuaranteeScarcity";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <WhoIsThisFor />
        <ReelShowcase />
        <PainSection />
        <WhatYouGet />
        <HowItWorks />
        <Reviews />
        <AboutMe />
        <GuaranteeScarcity />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
