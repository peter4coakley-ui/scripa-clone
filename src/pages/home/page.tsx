import { useEffect } from "react";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import HorizontalListings from "./components/HorizontalListings";
import ListingsSection from "./components/ListingsSection";
import AboutTeaser from "./components/AboutTeaser";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "@/components/feature/ContactSection";
import StatsBand from "@/components/feature/StatsBand";
import SoldStrip from "./components/SoldStrip";

export default function Home() {
  useEffect(() => {
    document.title =
      "The Scripa Group | Commercial & Residential Real Estate, Brewerton NY";
  }, []);

  return (
    <>
      <Hero />
      <ServicesSection />
      <HorizontalListings />
      <ListingsSection />
      <StatsBand />
      <SoldStrip />
      <AboutTeaser />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
