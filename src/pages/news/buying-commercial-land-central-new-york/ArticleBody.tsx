import { Link } from "react-router-dom";

/**
 * Body for the commercial land article. Typography comes from the scoped
 * .article-prose rules so the rest of the site keeps its own styling.
 */
export default function ArticleBody() {
  return (
    <div className="article-prose">
      <p>
        Before buying commercial land in Central New York, verify these four things in this
        order: what the zoning district actually permits and whether your use needs a
        variance or a special permit; whether public water, sewer and three phase power
        reach the site with capacity to spare; how the parcel is accessed and whether a
        driveway or curb cut will be approved; and whether wetlands, floodplain or a site
        plan review will limit what you can build. Price comes after those answers, because
        a parcel that cannot be approved for the use you have in mind is not worth the same
        as one that can. Here is how each check runs in this market.
      </p>

      <h2 id="zoning-district">Start with the zoning district, not the asking price</h2>
      <p>
        Every parcel sits inside a district, and the district's written text controls what
        can happen on it. That text sets which uses are permitted outright, which need site
        plan review, which need a special permit from the zoning board, and the dimensional
        limits: setbacks, height, lot coverage, parking and landscaping. A broker can pull
        the district for you in an afternoon, and it is the first thing worth knowing.
      </p>
      <p>
        The same business is often treated differently one town over. A contractor yard,
        outdoor storage, truck parking, or anything auto related tends to be where municipal
        codes diverge the most, even when the neighboring uses look identical from the road.
        A use that "seems fine" because a similar business operates down the street may still
        need a special permit, or may not be allowed at all in that district.
      </p>

      <h3>Ask for the district and a written answer on your use</h3>
      <p>
        Call the town or village code enforcement office, give the tax map number, and ask
        two questions: which district is this parcel in, and is my specific use permitted,
        special permit, or not allowed. Then ask for the district text and the zoning map so
        the answer is in your own file.
      </p>
      <p>
        Villages run their own rules. Liverpool, Baldwinsville and North Syracuse each review
        within village boundaries, while the towns of Clay and Cicero handle their own
        unincorporated areas, and the City of Syracuse has its own review structure again.
        Brewerton sits at the edge of several of those jurisdictions, so confirming which
        office has authority over a specific parcel is worth doing before anything else.
      </p>

      <h3>Check whether the current use is legal and can expand</h3>
      <p>
        A parcel already used for storage or a shop may have been operating as a
        non-conforming use, which can continue but usually cannot be enlarged or rebuilt the
        same way after a lapse. If your plan involves adding a bay, a building or a larger
        parking area, that expansion can require compliance with today's standards rather
        than the ones in place when the use started.
      </p>

      <h2 id="municipal-review">How municipal review actually runs</h2>
      <p>
        Commercial land rarely moves from contract to construction without a review path.
        Knowing the sequence up front tells you whether your timeline is realistic and which
        professionals you need to line up.
      </p>
      <ul>
        <li>
          <strong>Pre-application meeting.</strong> Most planning departments will sit down
          before an application and tell you what they will expect to see.
        </li>
        <li>
          <strong>Sketch or concept review.</strong> A rough site layout, access plan and
          parking count, discussed with the planning board before you spend on drawings.
        </li>
        <li>
          <strong>Site plan review.</strong> The substantive step for commercial projects:
          layout, drainage, lighting, landscaping, parking and access.
        </li>
        <li>
          <strong>Zoning board of appeals or special permit.</strong> Required when your use
          or your dimensions do not fit the district as written.
        </li>
        <li>
          <strong>Building permits and inspections.</strong> After approvals, before
          construction.
        </li>
      </ul>
      <p>
        Requirements, fees and review calendars are set by each municipality, so ask the code
        officer directly rather than relying on what a neighboring town required. Get the
        important answers in writing, even if it is only a short email confirming your use is
        permitted. That note becomes part of the property file your lender will review, and
        your eventual buyer will ask for it too.
      </p>

      <h2 id="utilities">Utilities and capacity</h2>
      <p>
        A utility line at the road is not the same as capacity for your building. Ask for
        both, and get the answer from the utility or the water and sewer district rather than
        from a listing sheet.
      </p>

      <h3>Water and sewer</h3>
      <p>
        Some commercial parcels in the outlying parts of Brewerton, Central Square, Clay and
        Cicero are on private well and septic, and a commercial septic system generally needs
        soils testing and health department approval before it can be permitted. Where public
        water and sewer exist, ask about available capacity and what it costs to connect,
        including any district or connection charges. Fire flow matters for a warehouse or a
        shop with combustible storage, and that is a question for the water district and the
        fire code official.
      </p>

      <h3>Three phase power and gas</h3>
      <p>
        Industrial and flex users should confirm three phase service before anything else.
        Single phase service constrains large motors, compressors and welding equipment.
        Extending three phase to a site is a utility project with its own cost and schedule,
        so ask the utility for a written answer on availability and the work required. Gas
        availability works the same way, and any extension that crosses another owner's land
        needs an easement.
      </p>

      <h2 id="access">Access and traffic</h2>
      <p>
        Access is where a good looking parcel quietly stops working. A site that can only be
        entered one direction, or that shares a long driveway, may not support the use with
        the highest value.
      </p>
      <p>
        State routes are reviewed by the New York State Department of Transportation, not only
        by the town. Route 31 through Clay, and the other numbered routes through this region,
        carry their own driveway permit process, sight distance standards and spacing rules
        between entrances. Ask which jurisdiction controls the highway before you assume a
        curb cut.
      </p>
      <p>
        Corner parcels often allow two approaches, which helps a retail or service use, but
        corner access can conflict with turning movements and signal spacing. Mid block
        parcels may be limited to a single driveway, or be asked to share access with a
        neighbor through a cross access agreement. Any existing shared driveway or access
        easement should be read before you close, because it can govern your use of the
        frontage for as long as the property exists.
      </p>

      <h2 id="water-wetlands">Water, wetlands and floodplain</h2>
      <p>
        Sites near Oneida Lake and along the Seneca River in Baldwinsville deserve an extra
        check, and so does any parcel with a stream, ditch or wet area on it. Federal and
        state wetland review can apply to disturbance in or near regulated areas, and the
        New York State Department of Environmental Conservation issues permits for work in and
        around protected waters.
      </p>
      <p>
        Floodplain mapping matters twice. First, construction inside a mapped floodplain is
        subject to local rules about elevation and fill. Second, a lender will require flood
        insurance on a building in a special flood hazard area, which changes the cost of
        owning it. A wetlands delineation and a flood zone determination are inexpensive
        compared with discovering either one after you own the land, and a delineation often
        has a seasonal window, so start it early when the parcel is wet.
      </p>

      <h2 id="highest-best-use">Testing whether the site should be what it is listed as</h2>
      <p>
        Land is sometimes priced for a use it cannot physically support. The test is not the
        price per acre, it is the cost per usable, buildable square foot.
      </p>
      <p>
        Work the layout before you work the price. Place the building, the parking, the
        stormwater management and the access on the parcel at the setbacks the district
        requires. What is left is your real building envelope. Some commercial districts
        limit impervious coverage, and a parking heavy use like a shop or a restaurant can run
        into that limit faster than the lot size suggests. A parcel that looks generous on a
        survey can turn out to hold less building than the business needs.
      </p>
      <p>
        Then compare that envelope against what you are paying. A smaller, fully usable
        parcel with public utilities and an approved access point is frequently the better
        buy over a larger parcel that needs a variance, a septic system and a utility
        extension. Our <Link to="/development-advisory">development and advisory work</Link>{" "}
        exists for exactly this stage, and it is cheaper to run the test than to buy the
        problem.
      </p>

      <h2 id="contract">The purchase contract and the diligence that protects you</h2>
      <p>
        Commercial land is bought with contingencies, not with optimism. A feasibility or
        due diligence period gives you time to confirm zoning, access, utilities, soils and
        title before the purchase becomes unconditional.
      </p>
      <ul>
        <li>
          <strong>Zoning and permitting feasibility.</strong> Written confirmation of your
          use, or a contingency that lets you exit if the town will not allow it.
        </li>
        <li>
          <strong>Survey.</strong> Confirms boundaries, easements, rights of way and any
          encroachment.
        </li>
        <li>
          <strong>Environmental review.</strong> Typically a Phase I assessment first; a
          Phase II only if the history calls for it.
        </li>
        <li>
          <strong>Soils and site engineering.</strong> Percolation and test pits where septic
          is planned, and grading and stormwater review everywhere.
        </li>
        <li>
          <strong>Utility capacity letters.</strong> Water, sewer, electric and gas, in
          writing from the providers.
        </li>
        <li>
          <strong>Title and financing.</strong> Clear title, and a lender's approval if you
          are borrowing.
        </li>
      </ul>
      <p>
        Waiving diligence can win a competitive parcel, and it can also transfer every one of
        those risks to you. If you choose to shorten the period, do it knowing which specific
        risk you are accepting. Your attorney should draft and review the contract; an
        engineer or environmental consultant should perform the technical work. We can
        coordinate the process and keep it moving, but those opinions are not ours to give.
      </p>
      <div className="article-note">
        <p>
          Zoning, permitting, title and tax questions belong to the professionals licensed to
          answer them: your attorney, your engineer, the municipal code official and your
          accountant. We can tell you what the market does with a parcel and how the process
          runs here. The approvals and the advice are theirs.
        </p>
      </div>

      <h2 id="team">When to bring in a broker and an advisory team</h2>
      <p>
        The most useful moment is before an offer, not after a contract. A broker who knows
        the corridor can tell you which parcels have already been through review, which have
        failed a soils test, and which have access that will not support your use, before you
        spend money on any of it.
      </p>
      <p>
        The Scripa Group has worked Central New York for more than 25 years from our office
        at 5771 Miller Road in Brewerton, under principal broker Joe Scripa. Our{" "}
        <Link to="/commercial-services">commercial services</Link> cover investment sales and
        leasing, landlord and tenant representation, industrial and warehouse leasing, retail
        and office acquisition, sale leaseback and repositioning, and site selection for
        expanding businesses. Our development and advisory work adds feasibility review,
        zoning and municipal questions, highest and best use studies, portfolio growth
        planning, relocation strategy and development partnerships. Because commercial and
        residential run under one roof, the same team can handle a business site and the
        house that comes with the move.
      </p>
      <p>
        Recent closings include 8 Bridge Street in Brewerton, a 12,400 square foot mixed use
        building closed in August 2026, and 901 Route 31 in Clay, an 18,000 square foot flex
        and industrial property closed in June 2026. Both are the kind of route frontage
        parcels where access, utilities and municipal review decided the outcome long before
        the price did.
      </p>
      <p>
        If you are still choosing between towns, the{" "}
        <Link to="/neighborhoods">neighborhood notes</Link> on this site describe how
        Brewerton, Cicero, Clay and the communities around Syracuse differ in character and
        access. It is a useful starting point before a site search narrows.
      </p>

      <h2 id="next-step">The useful first conversation</h2>
      <p>
        Bring the parcel address or tax map number, the use you have in mind, roughly how much
        space, power and parking it needs, and your timeline. With those four things we can
        tell you what the district allows, what the access and utilities look like, and
        whether the price makes sense for what the site can actually hold.
      </p>
      <p>
        Call us at (315) 452-1200, or read more about{" "}
        <Link to="/development-advisory">development and advisory</Link> and how a site review
        runs from first look to approvals. If a message is easier,{" "}
        <Link to="/contact">contact the office</Link> and we will set up a time.
      </p>
    </div>
  );
}