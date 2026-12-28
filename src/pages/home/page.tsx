import { useEffect } from "react";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import IdxListingsCarousel from "./components/IdxListingsCarousel";
import ListingsSection from "./components/ListingsSection";
import AboutTeaser from "./components/AboutTeaser";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "@/components/feature/ContactSection";
import StatsBand from "@/components/feature/StatsBand";
import SoldStrip from "./components/SoldStrip";
import FairHousingBand from "./components/FairHousingBand";

export default function Home() {
  useEffect(() => {
    document.title = "The Scripa Group | Commercial & Residential Real Estate, Brewerton NY";
  }, []);

  return (
    <>
      <Hero />
      <ServicesSection />
      <IdxListingsCarousel />
      <ListingsSection />
      <StatsBand />
      <SoldStrip />
      <AboutTeaser />
      <TestimonialsSection />
      <FairHousingBand />
      <ContactSection />
    </>
  );
}