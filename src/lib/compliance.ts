/**
 * Shared compliance facts and official reference links.
 *
 * ONLY verified values belong in this file. Anything not confirmed by the
 * brokerage or by an official source is marked UNVERIFIED in a comment and kept
 * out of the rendered shell. Do not add invented license numbers, license types,
 * affiliations, or trade-group memberships here.
 */

export const BROKERAGE = {
  /**
   * Verified against the signed and notarized Standardized Operating Procedure
   * dated January 9, 2025, which names the broker as "SCRIPA GROUP LLC".
   */
  legalName: "Scripa Group LLC",
  displayName: "Scripa Group",
  /** Verified office of record used across the existing site. */
  officePhoneDisplay: "(315) 452-1200",
  officePhoneHref: "tel:+13154521200",
  addressLine1: "5771 Miller Road",
  addressLine2: "Brewerton, NY 13029",
  addressFull: "5771 Miller Road, Brewerton, NY 13029",
  /** UNVERIFIED: public email address has not been confirmed by the client. */
  email: "info@scripagroup.com",
  /** Verified from the signature block of the signed SOP. */
  principalBroker: "Joseph Scripa",
  principalBrokerDisplay: "Joe Scripa",
  jurisdiction: "New York State",
  regulator: "New York State Department of State, Division of Licensing Services",
  regulatorPhone: "(518) 474-4429",
  regulatorPhoneHref: "tel:+15184744429",
  fairHousingHotline: "(844) 862-8703",
  fairHousingHotlineHref: "tel:+18448628703",
} as const;

/**
 * OFFICIAL LINKS
 * Every external URL below was resolved against an official or primary source
 * at the time of this change. Re-verify before launch; government URLs move.
 */
export const OFFICIAL_LINKS = {
  /** NYS DOS Fair Housing hub (verify this stays live). */
  dosFairHousing: "https://dos.ny.gov/fair-housing",
  /** Current official NYS Housing and Anti-Discrimination Notice (posted notice). */
  dosHousingNoticePdf:
    "https://dos.ny.gov/system/files/documents/2025/03/nys-housing-and-anti-discrimination-notice_02.2025.pdf",
  /** NYS DOS Standardized Operating Procedures guidance. */
  dosSop: "https://dos.ny.gov/standardized-operating-procedures",
  /** Real Property Law 442-h, the SOP statute. */
  rpl442h: "https://www.nysenate.gov/legislation/laws/RPP/442-H",
  /** Real Property Law 443, agency disclosure. */
  rpl443: "https://www.nysenate.gov/legislation/laws/RPP/443",
  /** 19 NYCRR 175.25 advertising rules. */
  regAdvertising: "https://www.law.cornell.edu/regulations/new-york/19-NYCRR-175.25",
  /** 19 NYCRR 175.28 fair housing notification at first substantive contact. */
  regFairHousingNotification:
    "https://www.law.cornell.edu/regulations/new-york/19-NYCRR-175.28",
  /** 19 NYCRR 175.29 office and homepage fair housing notice display. */
  regFairHousingDisplay: "https://www.law.cornell.edu/regulations/new-york/19-NYCRR-175.29",
  /** HUD Fair Housing and Equal Opportunity. */
  hud: "https://www.hud.gov/program_offices/fair_housing_equal_opp",
  /** NYS Division of Human Rights fair housing complaints. */
  dhr: "https://dhr.ny.gov/fairhousing",
  /** Federal ADA information. */
  ada: "https://www.ada.gov/",
} as const;

export interface LegalLink {
  label: string;
  to: string;
  shortLabel: string;
}

/** Shared legal navigation. Rendered in the footer and the compliance bar. */
export const LEGAL_LINKS: LegalLink[] = [
  {
    label: "Fair Housing and Equal Housing Opportunity",
    shortLabel: "Fair Housing",
    to: "/fair-housing",
  },
  {
    label: "Standardized Operating Procedure",
    shortLabel: "Standardized Operating Procedure",
    to: "/standardized-operating-procedure",
  },
  {
    label: "Privacy Policy",
    shortLabel: "Privacy",
    to: "/privacy",
  },
  {
    label: "Accessibility Statement",
    shortLabel: "Accessibility",
    to: "/accessibility",
  },
];

export const EQUAL_HOUSING_LOGO =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/81e0f8c5-9690-4193-a32d-b8ded0e25bac_compressed_fair-housing-icon.webp";

/** Standard one-line equal housing statement reused in the shell. */
export const EQUAL_HOUSING_STATEMENT =
  "Equal Housing Opportunity. We do business in accordance with the Federal Fair Housing Act and New York State Human Rights Law.";

/** Publication status flags surfaced in the UI so the shell never overstates. */
export const PUBLICATION_STATUS = {
  sopApprovedOnFile: true,
  sopNote:
    "The signed and notarized procedure, acknowledged by the principal broker on January 9, 2025, is published on this page.",
} as const;

/**
 * SIGNED STANDARDIZED OPERATING PROCEDURE
 * Transcribed only from the signed and notarized document supplied by the
 * brokerage. The three answers below follow the broker's own confirmation that
 * none of the three items is required.
 */
export const SOP = {
  statute: "Real Property Law 442-h",
  acknowledgedDate: "January 9, 2025",
  acknowledgedDateIso: "2025-01-09",
  county: "Onondaga County, New York",
  brokerSigner: "Joseph Scripa",
  notaryName: "Kaitlyn E. Wise",
  notaryRegistration: "01W6465390",
  notaryCommissionExpires: "March 15, 2025",
  /** The signed page itself, served from project storage. */
  documentSrc:
    "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/090f0a00-33cf-4e58-b19d-5c2755bfbe20_compressed_Screenshot-2026-12-04-at-5.06.58PM.webp",
  documentAlt:
    "Signed and notarized Standardized Operating Procedure for Scripa Group LLC under Real Property Law 442-h, acknowledged by broker Joseph Scripa on January 9, 2025 before notary Kaitlyn E. Wise in Onondaga County, New York.",
  /** The seller caveat printed on the signed page. */
  sellerCaveat:
    "Although the Broker may not require such information, a seller of real estate may require this information prior to showing the property and/or as a part of any purchase offer.",
  answers: [
    {
      id: "identification",
      label: "Photo identification from a prospective buyer",
      answer: "Does not require",
    },
    {
      id: "buyer-agreement",
      label: "Exclusive buyer broker agreement",
      answer: "Does not require",
    },
    {
      id: "proof-of-funds",
      label: "Pre-approval for a mortgage loan or proof of funds",
      answer: "Does not require",
    },
  ],
} as const;

/** The official NYS notice displayed in the office and on this website. */
export const FAIR_HOUSING_NOTICE = {
  version: "Rev. 02/25",
  title: "NYS Housing and Anti-Discrimination Notice",
  pdf: "https://dos.ny.gov/system/files/documents/2025/03/nys-housing-and-anti-discrimination-notice_02.2025.pdf",
  imageSrc:
    "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/c3bf0f56-52cf-42a0-8065-b5a04e8c7779_compressed_Screenshot-2026-12-04-at-5.07.19PM.webp",
  imageAlt:
    "New York State Department of State Licensing Services NYS Housing and Anti-Discrimination Notice, revision 02/25, listing protected characteristics, examples of potential violations, and complaint telephone numbers.",
} as const;