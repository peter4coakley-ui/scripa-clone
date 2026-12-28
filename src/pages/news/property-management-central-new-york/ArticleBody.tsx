import { Link } from "react-router-dom";

/**
 * Long-form body for the property management article. Typography comes from the
 * scoped .article-prose rules so the rest of the site keeps its own styling.
 */
export default function ArticleBody() {
  return (
    <div className="article-prose">
      <p>
        For most owners in Central New York, hiring a property manager means handing over
        tenant screening, lease administration, maintenance coordination, rent collection and
        owner reporting. The decision should turn on how those specific duties are handled,
        not on a headline management fee. The Scripa Group manages buildings from its office
        at 5771 Miller Road in Brewerton, with commercial sales and leasing, residential work
        and development advisory under the same roof. What follows is what an owner should
        know before the first conversation: what the work actually is, what to have ready,
        what to ask, and where the local questions come up.
      </p>

      <h2 id="what-management-covers">What property management actually covers</h2>
      <p>
        &ldquo;Property management&rdquo; is a short phrase for six separate jobs. Owners who
        ask about them individually get a much clearer picture of who they are hiring than
        owners who ask what the percentage is.
      </p>

      <h3>Tenant screening and placement</h3>
      <p>
        Finding a tenant is half the job. Deciding which applicant to place is the half that
        decides what the next twelve months look like. That means a written screening process
        applied the same way to every applicant, income and reference checks, and an
        understanding of which questions a landlord may ask in New York and which are off
        limits.
      </p>

      <h3>Lease administration</h3>
      <p>
        Someone has to know which lease runs out when, which tenant has a renewal option and
        what notice the lease requires. On a single unit it is a folder. Across several
        buildings it is a calendar that has to be worked in advance, not discovered in the
        month a lease expires.
      </p>

      <h3>Maintenance coordination</h3>
      <p>
        Routine repair is one thing; a burst pipe in January is another. The useful question
        is not whether a manager has a plumber, but who takes the call, how the owner is told
        about it, and what a tenant is authorized to schedule without approval.
      </p>

      <h3>Rent collection</h3>
      <p>
        Collecting rent on time is the plain part. The harder part is what happens on day
        five of a missed payment: who contacts the tenant, in writing or by phone, at what
        point a formal notice is served, and who the owner hears from and when.
      </p>

      <h3>Vendor management</h3>
      <p>
        A manager carries a bench of trades and decides who gets a job. That includes
        getting quotes where the work warrants it, confirming insurance and licenses,
        scheduling access with tenants, and keeping records of what was done so the same
        repair is not paid for twice.
      </p>

      <h3>Owner reporting</h3>
      <p>
        Reporting is what makes the rest of it manageable from a distance. Income and
        expenses, what was spent on repairs and why, and the reserve position should arrive
        on a predictable schedule rather than only when something has gone wrong.
      </p>
      <p>
        The <Link to="/property-management">property management service page</Link> lists the
        same six duties, which is deliberate: what an owner is handed at the start should be
        what the monthly reporting reflects later.
      </p>

      <h2 id="self-manage-or-hire">Self-managing or hiring a manager</h2>
      <p>
        Plenty of owners in this region manage their own buildings well. The question is not
        whether self-managing is respectable. It is whether the time it takes is time the
        owner actually has.
      </p>

      <h3>What self-managing really asks of you</h3>
      <ul>
        <li>Answering tenant calls, including the ones that arrive at inconvenient hours.</li>
        <li>Screening applicants and knowing what may and may not be asked.</li>
        <li>Holding a bench of trades and chasing them when a job slips.</li>
        <li>Keeping leases, renewal dates, deposits and repair records current.</li>
        <li>Applying fair housing rules consistently rather than by instinct.</li>
      </ul>
      <p>
        The last item is the one owners most often underestimate. The federal Fair Housing Act
        and the New York State Human Rights Law apply to a one-unit landlord exactly as they
        apply to a managed building, and an inconsistent screening conversation is where
        problems usually start.
      </p>

      <h3>What a manager costs, and how to compare it</h3>
      <p>
        Management fees vary by property type, building size, unit count and the scope of work
        included, so no single figure is meaningful without the agreement behind it. Compare
        proposals in writing on what the fee covers and what sits outside it, whether vendor
        work is marked up, what is charged to lease a vacancy, and what happens to the fee
        while a unit is empty.
      </p>
      <p>
        A lower fee with thin reporting and unmanaged repair spend is rarely the cheaper
        arrangement. The honest comparison is total cost over a year, not the percentage on
        the first page.
      </p>

      <h2 id="before-first-call">What to have ready before the first conversation</h2>
      <p>
        A manager can start without a perfect file. They cannot give a straight answer without
        knowing what the building earns and what condition it is in. These are the records
        that turn a general conversation into a specific one.
      </p>
      <ul>
        <li>A current rent roll: unit, tenant, rent, start date, lease end date, deposit.</li>
        <li>The leases themselves, including any amendments or side letters.</li>
        <li>Two to three years of operating statements and the tax bills behind them.</li>
        <li>Maintenance history: what was repaired, when, and by whom.</li>
        <li>Service contracts already in place, such as plowing, landscaping or HVAC.</li>
        <li>Any open code, permit or inspection items, and where they stand.</li>
      </ul>
      <p>
        Missing pieces are normal. Say which ones are missing up front rather than letting them
        surface later, because the same gaps that slow a management handover also slow a sale.
      </p>

      <h2 id="questions-to-ask">Questions worth asking before you sign</h2>
      <p>
        These are the questions that separate two proposals with similar fees. Ask them in the
        meeting and ask for the answers that matter in the agreement.
      </p>

      <h3>Who screens and places tenants, and how?</h3>
      <p>
        Ask who runs the screening, what criteria are applied, and how the criteria are
        documented so they are applied the same way to every applicant.
      </p>

      <h3>How is maintenance handled, including after hours?</h3>
      <p>
        Ask for the routine process and the emergency process separately, and ask what an owner
        is told, and when, after a repair is completed.
      </p>

      <h3>How are rent collection and arrears handled?</h3>
      <p>
        Ask when a tenant is contacted after a missed payment, what written notices are used,
        and at what point the owner is brought into the decision.
      </p>

      <h3>Who administers the leases and renewals?</h3>
      <p>
        Ask who tracks renewal dates, who drafts the renewal, and how far ahead of the expiry
        the owner hears about it.
      </p>

      <h3>What does owner reporting look like, and how often?</h3>
      <p>
        Ask to see a sample statement before you sign, not after the first month. A sample shows
        more about the operation than any description of it.
      </p>

      <h3>How is vendor work documented?</h3>
      <p>
        Ask who authorizes work, at what dollar amount an owner approval is required, and where
        the invoices and scope of work are kept.
      </p>

      <h3>How are fair housing obligations handled?</h3>
      <p>
        Ask how the federal Fair Housing Act and the New York State Human Rights Law shape
        advertising, screening and tenant communication. A manager should be able to explain
        the process, not only agree with the principle.
      </p>

      <h2 id="local-considerations">Local considerations around Brewerton, Cicero, Clay and Syracuse</h2>
      <p>
        A Central New York building asks for things a national checklist tends to skip. The
        manager who already works here answers them without being told twice.
      </p>

      <h3>Seasonal work is not incidental</h3>
      <p>
        Snow removal and heating system upkeep are the two items that generate the most tenant
        calls in this climate, and both arrive on a schedule rather than as a surprise. A
        manager with plowing and HVAC relationships already in place starts the winter with a
        plan instead of a scramble.
      </p>

      <h3>Local vendors and local municipalities</h3>
      <p>
        Brewerton, Cicero, Clay and the towns around Syracuse each run their own permitting,
        inspection and code processes. Knowing which office to call, and having called it
        before, shortens everything from a repair permit to a certificate question.
      </p>

      <h3>Tenant communication</h3>
      <p>
        Tenants judge a building by how quickly someone answers. A local manager can put a
        person on site rather than route a call to a queue, which matters most in the weeks
        after a new tenant moves in.
      </p>

      <h2 id="handover">What the handover looks like</h2>
      <p>
        A management change is not only an owner decision. Tenants need to be told who to call,
        and told in writing, with the new contact details and the date the change takes effect.
        Deposits, leases, keys, vendor contracts and the maintenance record all transfer at the
        same time.
      </p>
      <p>
        This is where current records pay for themselves twice. A building with an organized
        rent roll, leases on file and a repair history can be handed to a manager in days. The
        same records are what a buyer's diligence asks for later, which is why owners who keep
        them current rarely have to reconstruct anything when they decide to sell. The{" "}
        <Link to="/news/selling-commercial-property-central-new-york">
          commercial sale article
        </Link>{" "}
        walks through what that diligence looks like.
      </p>
      <p>
        The same records carry into the other side of the business. A managed building reaches
        a leasing conversation with its terms in order, and a{" "}
        <Link to="/commercial-services">commercial sale or lease</Link> runs on the same
        documents a manager already keeps.
      </p>

      <h2 id="next-step">The useful first conversation</h2>
      <p>
        If you are weighing a manager, bring the rent roll and whatever operating statements you
        have, even if the set is incomplete. That is enough to talk about the building rather
        than about management in general.
      </p>
      <p>
        Call <a href="tel:+13154521200">(315) 452-1200</a> or{" "}
        <Link to="/contact">contact the office</Link>. The Scripa Group is at 5771 Miller Road,
        Brewerton, NY 13029, and works with owners across Brewerton, Cicero, Clay and the
        Syracuse area.
      </p>
    </div>
  );
}