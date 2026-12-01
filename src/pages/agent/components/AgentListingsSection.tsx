import { Link } from "react-router-dom";
import ListingGrid from "@/components/feature/ListingGrid";
import { LISTINGS } from "@/mocks/listings";
import type { TeamMember } from "@/mocks/team";
import { CONTACT } from "@/mocks/site";

interface AgentListingsSectionProps {
  member: TeamMember;
  items: typeof LISTINGS;
}

export default function AgentListingsSection({
  member,
  items,
}: AgentListingsSectionProps) {
  const first = member.name.split(" ")[0];
  const mine =
    member.listingIds.length > 0
      ? items.filter((l) => member.listingIds.includes(l.id))
      : [];

  return (
    <section className="bg-background-100 py-20 md:py-28">
      <div className="px-6 md:px-10 lg:px-14">
        <div
          data-reveal
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-foreground-500 font-label mb-4">
              <span className="w-2 h-2 rounded-full bg-accent-500" />
              Listings
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-[-0.035em] text-foreground-950">
              {first}&apos;s current listings
            </h2>
          </div>
          <Link
            to="/listings"
            className="group inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all self-start sm:self-auto"
          >
            Browse all listings
            <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {mine.length > 0 ? (
          <ListingGrid items={mine} />
        ) : (
          <div
            data-reveal
            className="rounded-[32px] border border-dashed border-background-300 bg-background-50 p-10 md:p-16 text-center"
          >
            <span className="mx-auto w-14 h-14 rounded-2xl bg-accent-100 text-accent-900 flex items-center justify-center">
              <i className="ri-home-4-line text-2xl" />
            </span>
            <h3 className="mt-6 font-heading font-bold text-2xl md:text-3xl tracking-[-0.02em] text-foreground-950">
              No active listings right now
            </h3>
            <p className="mt-4 max-w-xl mx-auto text-foreground-700 leading-relaxed">
              {first} does not have any active listings at the moment. New
              inventory comes on regularly, so check back soon or reach out and
              we will walk you through what is heading to market next.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/listings"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground-950 hover:bg-foreground-800 text-background-50 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
              >
                Browse all listings
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-3 rounded-full border border-foreground-950 hover:bg-foreground-950 hover:text-background-50 text-foreground-950 font-semibold text-sm px-6 py-3.5 whitespace-nowrap cursor-pointer transition-all"
              >
                <i className="ri-phone-fill" />
                Call the office
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
