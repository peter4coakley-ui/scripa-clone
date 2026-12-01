import { Link } from "@tanstack/react-router";

const LOGO =
  "https://vibe.filesafe.space/1796099721975765423/assets/475843ed-b811-4df0-89f5-84c7e72a1f20.webp";
const FAIR_HOUSING =
  "https://vibe.filesafe.space/1796099721975765423/assets/91dec93c-934f-46b5-85ed-a4c9397b8982.webp";

function Newsletter() {
  return (
    <section className="bg-muted">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" /> Newsletter
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Market insights, straight to your inbox.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-md">
            Occasional updates on new listings, local market moves and Central New York real estate.
            No spam, unsubscribe anytime.
          </p>
        </div>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            (e.target as HTMLFormElement).reset();
          }}
        >
          <div className="flex gap-2">
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="flex-1 rounded-full border border-input bg-background px-5 py-3 text-sm outline-hidden focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary text-primary-foreground font-semibold text-sm px-6 py-3 hover:opacity-90"
            >
              Subscribe →
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground">
            I agree to receive marketing emails, market updates and listing alerts from The Scripa
            Group. I understand I can unsubscribe at any time.
          </p>
        </form>
      </div>
    </section>
  );
}

const COLS = [
  {
    title: "Services",
    links: [
      ["Commercial Services", "/commercial-services"],
      ["Residential Services", "/residential-services"],
      ["Property Management", "/property-management"],
      ["Development & Advisory", "/development-advisory"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Team", "/team"],
      ["Careers", "/careers"],
      ["Reviews", "/reviews"],
      ["Scripa News", "/news"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Listings", "/listings"],
      ["Buyer Guide", "/buyer-guide"],
      ["Seller Guide", "/seller-guide"],
      ["Neighborhoods", "/neighborhoods"],
      ["Relocation to Syracuse", "/relocation"],
      ["Films", "/videos"],
      ["Contact Us", "/contact"],
    ],
  },
];

export function SiteFooter() {
  return (
    <>
      <Newsletter />
      <footer className="bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 grid md:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] gap-10">
          <div>
            <img src={LOGO} alt="The Scripa Group" className="h-8 w-auto" />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Commercial and residential real estate brokerage serving Brewerton and Central New
              York.
            </p>
            <div className="mt-5 flex gap-2">
              {["f", "◎", "in", "▶", "G"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-xs text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="mt-5 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Follow along
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-foreground/80 hover:text-primary">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              Visit us
            </h4>
            <p className="text-sm text-foreground/80">
              5771 Miller Road
              <br />
              Brewerton, NY 13029
            </p>
            <a href="tel:+13154521200" className="block mt-3 text-sm font-semibold">
              (315) 452-1200
            </a>
            <a
              href="mailto:info@scripagroup.com"
              className="block mt-1 text-sm text-muted-foreground"
            >
              info@scripagroup.com
            </a>
            <img src={FAIR_HOUSING} alt="Equal Housing Opportunity" className="mt-5 h-10 w-auto" />
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>© 2026 The Scripa Group. All rights reserved.</p>
            <div className="flex gap-5">
              <Link to="/">Home</Link>
              <a href="/standardized-operating-procedure">Standardized Operating Procedure</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
