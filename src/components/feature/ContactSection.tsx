import useScrollReveal from "@/hooks/useScrollReveal";
import ContactForm from "@/components/feature/ContactForm";
import { CONTACT } from "@/mocks/site";

interface ContactSectionProps {
  withForm?: boolean;
}

export default function ContactSection({
  withForm = true,
}: ContactSectionProps) {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="bg-background-50 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div
              data-reveal
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              Contact
            </div>
            <h2
              data-reveal
              className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1] text-foreground-950"
            >
              Let's find your
              <br />
              <span className="text-primary-500">next address.</span>
            </h2>

            <div data-reveal className="mt-9 space-y-5">
              <a
                href={CONTACT.phoneHref}
                className="flex items-start gap-4 group cursor-pointer"
              >
                <span className="w-11 h-11 flex items-center justify-center rounded-2xl bg-primary-500 text-background-50 shrink-0">
                  <i className="ri-phone-fill text-lg" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Call us
                  </span>
                  <span className="mt-1 block font-heading font-bold text-xl text-foreground-950 group-hover:text-primary-500 transition-colors">
                    {CONTACT.phoneDisplay}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 flex items-center justify-center rounded-2xl bg-foreground-950 text-background-50 shrink-0">
                  <i className="ri-map-pin-2-fill text-lg" />
                </span>
                <address className="not-italic">
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Visit us
                  </span>
                  <span className="mt-1 block text-foreground-900 leading-relaxed">
                    {CONTACT.addressLine1}
                    <br />
                    {CONTACT.addressLine2}
                  </span>
                </address>
              </div>

              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-4 group cursor-pointer"
              >
                <span className="w-11 h-11 flex items-center justify-center rounded-2xl bg-background-200 text-foreground-950 shrink-0">
                  <i className="ri-mail-fill text-lg" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground-500 font-label">
                    Email
                  </span>
                  <span className="mt-1 block text-foreground-900 group-hover:text-primary-500 transition-colors break-all">
                    {CONTACT.email}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              data-reveal
              className="rounded-[28px] overflow-hidden border border-background-200 aspect-[16/10] bg-background-200 mb-6"
            >
              <iframe
                title="The Scripa Group office location"
                src={`https://www.google.com/maps?q=${CONTACT.mapsQuery}&z=14&output=embed`}
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            {withForm && (
              <div data-reveal>
                <ContactForm />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
