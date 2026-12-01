import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Scripa Group — Brewerton NY Commercial & Residential Brokerage" },
      {
        name: "description",
        content:
          "25+ years of commercial and residential real estate brokerage in Brewerton and Central New York. Investment sales, leasing, property management, development advisory.",
      },
      { property: "og:title", content: "The Scripa Group — Central New York Brokerage" },
      {
        property: "og:description",
        content:
          "Commercial + residential real estate brokerage serving Brewerton and Central New York.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES_IMG = {
  commercial:
    "https://vibe.filesafe.space/1796099721975765423/assets/f62f7460-7117-4cd7-ab41-ed6d2df14c24.webp",
  residential:
    "https://vibe.filesafe.space/1796099721975765423/assets/55a14f06-e4c4-4fad-9fc9-f0ff6980ca2b.webp",
  property:
    "https://vibe.filesafe.space/1796099721975765423/assets/834c3624-369d-493e-9720-417d9231ef76.webp",
  advisory:
    "https://vibe.filesafe.space/1796099721975765423/assets/9f6750b9-fa18-4b6d-aa65-dd4d96290013.webp",
};

const SERVICES = [
  {
    title: "Commercial Services",
    sub: "Investment Sales & Leasing",
    desc: "Industrial, retail, and office deals handled end to end across Central New York.",
    href: "/commercial-services",
    img: SERVICES_IMG.commercial,
  },
  {
    title: "Residential Services",
    sub: "Sales & Leasing",
    desc: "Buying or selling a home with a broker who knows every street.",
    href: "/residential-services",
    img: SERVICES_IMG.residential,
  },
  {
    title: "Property Management",
    sub: "Simple & Straightforward",
    desc: "Tenants, maintenance, and paperwork looked after so you can step back.",
    href: "/property-management",
    img: SERVICES_IMG.property,
  },
  {
    title: "Development & Advisory",
    sub: "Strategy and site sense",
    desc: "Site selection, zoning questions, and plans for growing portfolios.",
    href: "/development-advisory",
    img: SERVICES_IMG.advisory,
  },
];

const SOLD = [
  {
    title: "8 Bridge Street",
    city: "Brewerton, NY",
    price: "$1,250,000",
    closed: "Closed Aug 2026",
    meta: "Mixed-use · 12,400 SF",
    tag: "Commercial",
    img: SERVICES_IMG.commercial,
  },
  {
    title: "142 Lakeshore Road",
    city: "Cicero, NY",
    price: "$585,000",
    closed: "Closed Jul 2026",
    meta: "4 bed · 3 bath · 2,900 SF",
    tag: "Residential",
    img: SERVICES_IMG.residential,
  },
  {
    title: "901 Route 31",
    city: "Clay, NY",
    price: "$740,000",
    closed: "Closed Jun 2026",
    meta: "Flex / industrial · 18,000 SF",
    tag: "Commercial",
    img: SERVICES_IMG.advisory,
  },
];

const CITIES = [
  "Brewerton",
  "Cicero",
  "Clay",
  "Syracuse",
  "Baldwinsville",
  "Liverpool",
  "Central Square",
  "Hastings",
  "Constantia",
  "Oswego",
  "Fulton",
  "Camden",
  "North Syracuse",
  "Phoenix",
  "DeWitt",
  "Manlius",
  "Skaneateles",
  "Marcellus",
  "Other",
];

function MlsSearchCard({ placeholder }: { placeholder?: string }) {
  return (
    <div className="rounded-[26px] md:rounded-[40px] bg-white/95 backdrop-blur border border-black/5 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.55)] p-2.5 md:p-3">
      <div className="flex items-center justify-between gap-3 px-3 md:px-4 pt-1.5 pb-2">
        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" /> MLS property search
        </span>
        <a
          href="https://scripagroup.idxbroker.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-semibold text-foreground/70 hover:text-primary transition-colors"
        >
          Full search ↗
        </a>
      </div>
      <form
        action="https://scripagroup.idxbroker.com/idx/results/listings"
        method="get"
        className="rounded-[18px] md:rounded-[30px] bg-background p-4 md:p-6 grid grid-cols-2 md:grid-cols-3 gap-3"
      >
        {placeholder && (
          <p className="col-span-2 md:col-span-3 text-xs text-muted-foreground">{placeholder}</p>
        )}
        <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground col-span-2 md:col-span-1">
          Property Type
          <select
            name="pt"
            className="rounded-lg border border-input bg-white px-3 py-2.5 text-sm font-body normal-case tracking-normal text-foreground"
          >
            <option value="all">All</option>
            <option value="1">Residential</option>
            <option value="3">Commercial Lease</option>
            <option value="4">Commercial Sale</option>
            <option value="7">Land</option>
            <option value="9">Multi Family</option>
            <option value="11">Residential Lease</option>
          </select>
        </label>
        {[
          { name: "lp", label: "Min Price", ph: "100000" },
          { name: "hp", label: "Max Price", ph: "500000" },
          { name: "bd", label: "Min Bedrooms", ph: "1" },
          { name: "tb", label: "Min Baths", ph: "1" },
        ].map((f) => (
          <label
            key={f.name}
            className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            {f.label}
            <input
              name={f.name}
              type="text"
              placeholder={f.ph}
              className="rounded-lg border border-input bg-white px-3 py-2.5 text-sm tracking-normal text-foreground"
            />
          </label>
        ))}
        <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          City
          <select
            name="city[]"
            className="rounded-lg border border-input bg-white px-3 py-2.5 text-sm tracking-normal text-foreground"
          >
            <option value="">Choose a City</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="col-span-2 md:col-span-1 self-end justify-self-start rounded-full bg-primary text-primary-foreground font-semibold text-sm px-8 py-2.5 hover:opacity-90"
        >
          Search
        </button>
      </form>
    </div>
  );
}

function LiveInventory({ dark }: { dark?: boolean }) {
  return (
    <div
      className={`rounded-3xl border p-10 md:p-14 text-center ${dark ? "bg-white/[0.03] border-white/10" : "bg-white border-border"}`}
    >
      <div
        className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center ${dark ? "bg-primary" : "bg-primary"}`}
      >
        <span aria-hidden className="text-primary-foreground">
          ⌕
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl md:text-3xl font-bold">
        Live inventory is loading in
      </h3>
      <p
        className={`mt-3 text-sm max-w-xl mx-auto ${dark ? "text-background/70" : "text-muted-foreground"}`}
      >
        Our MLS feed is between updates right now. Search the full Central New York MLS, or call the
        office and we will tell you what is {dark ? "moving" : "available"} today.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://scripagroup.idxbroker.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-6 py-3 hover:opacity-90"
        >
          Search the full MLS ↗
        </a>
        <a
          href="tel:+13154521200"
          className={`rounded-full text-sm font-semibold px-6 py-3 border ${dark ? "border-white/20 text-background" : "border-border text-foreground bg-foreground text-background border-0"}`}
        >
          Call (315) 452-1200
        </a>
        <button
          className={`rounded-full text-sm font-semibold px-6 py-3 border ${dark ? "border-white/20 text-background" : "border-border text-foreground"}`}
        >
          ⟳ Refresh
        </button>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <SiteHeader />

      {/* Hero */}
      <section className="relative min-h-screen w-full overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0">
          <img
            src="https://vibe.filesafe.space/1796099721975765423/assets/cf49ea06-7a74-44c7-8bcf-f68fa35d158c.webp"
            alt="Central New York property featured by The Scripa Group"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black" />
        </div>
        <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 md:px-14 pt-32 pb-20">
          <p className="flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-background/80 mb-7 text-center">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
            Brewerton NY - Commercial + Residential Brokerage
          </p>
          <div className="w-full max-w-5xl">
            <MlsSearchCard />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+13154521200"
              className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-6 py-3 hover:opacity-90"
            >
              ✆ Call (315) 452-1200
            </a>
            <a
              href="/listings"
              className="rounded-full bg-white text-foreground text-sm font-semibold px-6 py-3 hover:opacity-90"
            >
              View Properties ↗
            </a>
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
            {["25+ YEARS EXPERIENCE", "SALES + LEASING", "PROPERTY MANAGEMENT", "BREWERTON NY"].map(
              (t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-background/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {t}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" /> What we do
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            What we do.
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <a
                key={s.title}
                href={s.href}
                className="group relative overflow-hidden rounded-2xl min-h-[420px] flex items-end"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] text-white/70">
                  0{i + 1}
                </span>
                <div className="relative p-5 text-white">
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/80">
                    {s.sub}
                  </p>
                  <p className="mt-3 text-xs text-white/70">{s.desc}</p>
                  <span className="mt-4 inline-block text-xs font-semibold">Learn more →</span>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-muted px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">Not sure where you fit? A quick call usually sorts it out.</p>
            <a
              href="tel:+13154521200"
              className="rounded-full bg-foreground text-background text-sm font-semibold px-5 py-2.5"
            >
              (315) 452-1200 →
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio / showroom */}
      <section className="bg-foreground text-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-background/60 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" /> The showroom
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Scroll the <span className="text-primary">portfolio.</span>
          </h2>
          <div className="mt-10">
            <LiveInventory dark />
          </div>
        </div>
      </section>

      {/* Featured listings / live inventory light */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                <span className="w-2 h-2 rounded-full bg-primary" /> Featured listings
              </p>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
                Property worth <span className="text-primary">looking at.</span>
              </h2>
            </div>
            <a
              href="/listings"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-foreground"
            >
              Browse all listings →
            </a>
          </div>
          <div className="mt-10">
            <LiveInventory />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            ["25+", "Years in Central New York"],
            ["4", "Core Service Lines"],
            ["19", "Neighborhoods Covered"],
            ["2", "Sectors: Commercial & Residential"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="font-display text-6xl md:text-7xl font-bold">
                {num}
                {label?.startsWith("Years") && <span className="text-primary">+</span>}
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-background/60">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recently sold */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" /> Recently closed
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Sold and <span className="text-primary">settled.</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-xl">
            A sample of properties we recently moved for owners across Central New York.
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {SOLD.map((p) => (
              <div
                key={p.title}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={`${p.tag} property sold in ${p.city}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.15em] px-3 py-1">
                      Sold
                    </span>
                    <span className="rounded-full bg-black/60 text-white text-[10px] uppercase tracking-[0.15em] px-3 py-1">
                      {p.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.city}</p>
                  <p className="mt-2 font-display text-2xl font-bold">{p.price}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.closed} · {p.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-muted px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">Thinking about selling? Find out what your property is worth.</p>
            <a
              href="/seller-guide"
              className="rounded-full bg-foreground text-background text-sm font-semibold px-5 py-2.5"
            >
              Request a valuation →
            </a>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-muted py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" /> The founder
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
              Joe Scripa
            </h2>
            <p className="mt-4 text-base text-muted-foreground max-w-md">
              A real estate expert and strategic advisor with over 25 years of industry experience.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold">The One Team mindset</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Together, Everyone Achieves More.
              </p>
              <a
                href="/about"
                className="mt-4 inline-block rounded-full bg-foreground text-background text-sm font-semibold px-5 py-2.5"
              >
                Meet the team →
              </a>
            </div>
          </div>
          <img
            src="https://vibe.filesafe.space/1796099721975765423/assets/0511fe23-065a-4d2f-8196-6e43f706bb1f.webp"
            alt="The Scripa Group reviewing a commercial site"
            className="rounded-3xl w-full aspect-[4/3] object-cover"
          />
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-foreground text-background py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5 md:px-10 text-center">
          <p className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.3em] text-background/60 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" /> Client reviews
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            In their <span className="text-primary">own words.</span>
          </h2>
          <div className="mt-10 rounded-3xl bg-white/[0.04] border border-white/10 p-8 md:p-12 text-left">
            <span aria-hidden className="text-primary font-display text-5xl leading-none">
              “
            </span>
            <blockquote className="mt-4 font-display text-xl md:text-2xl leading-snug">
              I'd like to thank Joe and his team at The Scripa Group for all of their help and hard
              work at making a dream of mine become a reality. I had a vision but needed direction.
              When we found the space located in downtown Armory Square, I knew it was the perfect
              spot for Jessica Elizabeth Skincare.
            </blockquote>
            <div className="mt-8 flex items-end justify-between flex-wrap gap-4">
              <div>
                <p className="font-semibold">Jessica Falcone</p>
                <p className="text-sm text-background/60">Owner, Jessica Elizabeth Skin Care</p>
              </div>
              <p className="text-primary tracking-widest">★★★★★</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Let's find your <span className="text-primary">next address.</span>
          </h2>
          <div className="mt-10 grid lg:grid-cols-[1fr_1.2fr] gap-10">
            <div className="space-y-6">
              {[
                ["Call us", "(315) 452-1200", "tel:+13154521200"],
                ["Visit us", "5771 Miller Road\nBrewerton, NY 13029", null],
                ["Email", "info@scripagroup.com", "mailto:info@scripagroup.com"],
              ].map(([label, value, href]) => (
                <div key={label as string} className="rounded-2xl border border-border p-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a href={href as string} className="mt-1 block font-display text-xl font-bold">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-xl font-bold whitespace-pre-line">
                      {value}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <form
              className="rounded-3xl border border-border p-6 md:p-8 grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                (e.target as HTMLFormElement).reset();
              }}
            >
              <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Website
                <input
                  name="website"
                  type="text"
                  className="rounded-lg border border-input bg-white px-4 py-3 text-sm tracking-normal text-foreground"
                />
              </label>
              <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Name
                <input
                  name="name"
                  required
                  type="text"
                  className="rounded-lg border border-input bg-white px-4 py-3 text-sm tracking-normal text-foreground"
                />
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Email
                  <input
                    name="email"
                    required
                    type="email"
                    className="rounded-lg border border-input bg-white px-4 py-3 text-sm tracking-normal text-foreground"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    className="rounded-lg border border-input bg-white px-4 py-3 text-sm tracking-normal text-foreground"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Preferred agent
                <select
                  name="agent"
                  className="rounded-lg border border-input bg-white px-3 py-2.5 text-sm tracking-normal text-foreground"
                >
                  {[
                    "No preference (first available)",
                    "Joe Scripa",
                    "Alec Scripa",
                    "Amber Perkins",
                    "Amanda Rollins",
                    "Lorraine Kearney",
                    "Jordan Girardi",
                    "Diangelo Andrello",
                    "Angela Martinez",
                    "Tayari Salaam",
                    "Daniel Piciucco",
                    "Michael Paduano",
                  ].map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                How can we help
                <textarea
                  name="message"
                  rows={4}
                  className="rounded-lg border border-input bg-white px-4 py-3 text-sm tracking-normal text-foreground"
                />
              </label>
              <button
                type="submit"
                className="justify-self-start rounded-full bg-primary text-primary-foreground font-semibold text-sm px-8 py-3 hover:opacity-90"
              >
                Send message →
              </button>
            </form>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
