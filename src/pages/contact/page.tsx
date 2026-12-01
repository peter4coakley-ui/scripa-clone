import { useEffect } from "react";
import PageHero from "@/components/feature/PageHero";
import ContactSection from "@/components/feature/ContactSection";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | The Scripa Group, Brewerton NY";
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let's start
            <br />
            <span className="text-primary-500">the conversation.</span>
          </>
        }
        subtitle="Call, email, or stop by the office on Miller Road. We answer the phone."
      />
      <ContactSection withForm />
    </>
  );
}
