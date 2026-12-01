export const TEAM_BIO_PLACEHOLDER = "Bio coming soon.";

/** Licensed agents offered as a contact-form choice. Office administrators are excluded. */
export const CONTACT_AGENT_OPTIONS = [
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
];

export interface SocialProfile {
  icon: string;
  label: string;
  href: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  initials: string;
  /** Optional real headshot. When empty the UI falls back to the initials tile. */
  photo?: string;
  /** Optional per-agent hero tagline. Falls back to the shared default. */
  tagline?: string;
  /** When true the hero hides the "Direct line coming soon" placeholder pill. */
  hidePhonePlaceholder?: boolean;
  /** When true the profile contact card omits the "Direct line" row entirely. */
  hideDirectLineRow?: boolean;
  /** When true the profile contact card omits the "Service areas" row entirely. */
  hideServiceAreasRow?: boolean;
  /** When true the profile contact card omits the "License #" row entirely. */
  hideLicenseRow?: boolean;
  /** When true the profile page omits the "Focus areas" box entirely. */
  hideFocusAreas?: boolean;
  /** When true the profile page omits the "Current listings" section entirely. */
  hideListings?: boolean;
  /** Optional custom subtitle for the closing contact band on the profile page. */
  ctaSubtitle?: string;
  /** When true the profile page omits the closing contact band entirely. */
  hideCtaBand?: boolean;
  /** PLACEHOLDER: client to supply a headshot, biography, direct line, email, license number, specialties, service areas, and social profile links. */
  bio: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  license: string;
  serviceAreas: string[];
  focus: string[];
  listingIds: string[];
  socials: SocialProfile[];
}

// PLACEHOLDER: profile links are intentionally empty until the client supplies them.
export const PLACEHOLDER_SOCIALS: SocialProfile[] = [
  { icon: "ri-facebook-fill", label: "Facebook", href: "" },
  { icon: "ri-instagram-line", label: "Instagram", href: "" },
  { icon: "ri-linkedin-fill", label: "LinkedIn", href: "" },
  { icon: "ri-google-fill", label: "Google Business Profile", href: "" },
];

export const TEAM: TeamMember[] = [
  {
    slug: "joe-scripa",
    name: "Joe Scripa",
    role: "Founder & Principal Broker",
    initials: "JS",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3929a33f-9e05-4537-8dca-e6873c6dca27_compressed_Joe-Headshot-office.webp",
    tagline: "Commercial and Residential Real Estate Across Central New York",
    bio: "Joe brings more than 40 years of combined business and real estate experience to The Scripa Group. Before entering the real estate industry, he spent 15 years running a multi-million-dollar wholesale company, where he developed a deep understanding of business management, client relations, and operational efficiency. Lessons and successes laid the foundation for his next chapter: real estate. With a lifelong passion for property and investments, Joe approached the real estate industry with the same entrepreneurial mindset and dedication that had driven his earlier business ventures. He went on to build a thriving brokerage and property management company, earning a reputation for integrity, professionalism, and a hands-on approach to client service. His expertise spans all aspects of real estate from property acquisitions to development, management, and investment strategy. Joe takes great pride in cultivating long-term relationships, mentoring his team, and creating a company culture centered on excellence, collaboration, and delivering tangible results for clients. Joe believes that real estate is more than transactions; it is about understanding people’s goals, anticipating challenges, and helping clients make informed decisions that create lasting value. Over the years, he has guided countless clients through complex investments and property management decisions, always with a focus on maximizing results while maintaining transparency and trust. Outside of his professional life, Joe is committed to continuous learning and giving back to the community. Family and friends play a central role in his life, and he treasures the time spent sharing experiences, creating memories, and supporting those closest to him. Joe also cherishes time at the family camp in the Adirondacks, where he enjoys fishing, hiking, and connecting with nature. These moments allow him to recharge, reflect, and appreciate the simple joys of life. Whether leading his team, advising clients, or enjoying time with loved ones, Joe’s approach is guided by a passion for people, property, and community. His vision continues to drive The Scripa Group’s mission to deliver exceptional service.",
    phoneDisplay: "(315)-575-4845",
    phoneHref: "tel:+13155754845",
    email: "joe@scripagroup.com",
    license: "1049120445 10491212916",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "alec-scripa",
    name: "Alec Scripa",
    role: "Team Member",
    initials: "AS",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/22b35585-59ca-4a70-81f4-80bb97c85a7c_compressed_Alec-cropped.webp",
    tagline: "Commercial and Residential Real Estate Across Central New York",
    bio: "Growing up around the real estate business, Alec has gained firsthand experience in property management, investment, and transactions. He brings a strong foundation in property analytics and communication, which has allowed him to complete a substantial number of deals, particularly in commercial real estate. Alec studied Creative Writing at St. Lawrence University, where he honed his skills in clear, strategic communication. This background gives him a unique edge in crafting compelling listing descriptions, client communications, and marketing materials that resonate with target audiences. Passionate about delivering value through clarity and strategy, Alec is committed to helping clients navigate complex transactions with confidence. Whether it’s guiding lease negotiations or identifying investment opportunities, his goal is to ensure every deal is handled with professionalism, attention to detail, and a focus on achieving results.",
    phoneDisplay: "(315)-565-8205",
    phoneHref: "tel:+13155658205",
    email: "alec@scripagroup.com",
    license: "10401375343",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "amber-perkins",
    name: "Amber Perkins",
    role: "Team Member",
    initials: "AP",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/95b7369c-889c-4b47-91d7-4345613ef973_compressed_Amber-Headshot.webp",
    bio: "",
    phoneDisplay: "(315)-391-3683",
    phoneHref: "tel:+13153913683",
    email: "amber@scripagroup.com",
    license: "10401303751",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "amanda-rollins",
    name: "Amanda Rollins",
    role: "Team Member",
    initials: "AR",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/331a2601-d629-4875-b21e-6380d100d5f9_compressed_Amanda-Headshot.webp",
    tagline: "Commercial and Residential Real Estate Across Central New York",
    bio: "After proudly serving 24 years in the United States Army, Amanda has transitioned her commitment to service, integrity, and leadership into a real estate career. With The Scripa Group she brings the same drive and focus that defined her military career to help clients achieve their real estate goals. For the past four years, she has immersed herself in the real estate industry—learning the market, building strong relationships, and refining skills to offer the highest level of service. Whether you’re buying your first home, selling a property, leasing a space, or making an investment, she approaches each opportunity with care, professionalism, and a mission-first mindset. Real estate is more than a transaction—it’s a life decision. Amanda is here to ensure clients feel informed, confident, and supported throughout the entire process. She specializes in both residential and commercial real estate and takes pride in tailoring every experience to fit each client’s unique needs and goals. Now settled in Central New York with her family, she is passionate about giving back to the community and helping others find their place here too. “I’m grateful to continue serving in this new chapter of my life and excited for the opportunity to guide you through your next move. Let’s work together to make it a successful one.”",
    phoneDisplay: "(315)-813-0553",
    phoneHref: "tel:+13158130553",
    email: "amanda@scripagroup.com",
    license: "10401366233",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "lorraine-kearney",
    name: "Lorraine Kearney",
    role: "Team Member",
    initials: "LK",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/1bc52b93-cbbf-46c9-9bc2-b01c65121778_compressed_Lorraine-Pic-1-2.webp",
    bio: "",
    phoneDisplay: "(315)-415-6961",
    phoneHref: "tel:+13154156961",
    email: "lorraine@scripagroup.com",
    license: "40KE0965681",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "jordan-girardi",
    name: "Jordan Girardi",
    role: "Team Member",
    initials: "JG",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/195d215c-715e-4102-b54a-4fefe70d00fc_compressed_Jordan-Headshot--1.webp",
    tagline:
      "Commercial and Residential Real Estate Across Central New York, Financial Analyst",
    bio: "As a Financial Analyst at The Scripa Group, Jordan specializes in commercial investment property acquisitions. With a strong foundation in financial analysis, credit risk management, and loan management, he leverages his experience credentials as a New York State Licensed Real Estate Salesperson to contribute to the team’s success. With a background in both investment management and credit analysis, Jordan has developed a strong ability to work with complex financial data in fast-paced, high-stakes environments. Over the years, he has evaluated business performance, assessed risk exposure, and identified opportunities that support long-term value creation. His experience includes conducting in-depth financial statement reviews, building financial models, analyzing market trends, and presenting actionable recommendations to stakeholders. He takes pride in translating detailed analytics into clear, strategic insights that support informed decision-making and align with broader investment goals. He is deeply dedicated to ensuring the financial integrity of every transaction that passes through our brokerage or investment pipeline. From due diligence to final execution, Jordan reviews all financials with a fine-tooth comb—making sure every number makes sense, every deal is sound, and every investment is aligned with clients’ best interests.",
    phoneDisplay: "(315)-396-8565",
    phoneHref: "tel:+13153968565",
    email: "jordan@scripagroup.com",
    license: "10401394456",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "diangelo-andrello",
    name: "Diangelo Andrello",
    role: "Team Member",
    initials: "DA",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/2c733669-eeb4-4c48-9689-44f2bcddec82_compressed_Diangelo-3.webp",
    tagline: "Commercial and Residential Real Estate Across Central New York",
    bio: "Diangelo brings uncommon drive, discipline, and heart to The Scripa Group. A lifelong kickboxer and USA Team medalist, he’s built by years of training, coaching, and competing internationally – experience that now fuels his resilience and focus in real estate. Diangelo is quickly establishing himself in the industry, pairing his competitive athletic background with a genuine passion for helping clients reach their goals. Known for his integrity, work ethic, and willingness to go the extra mile, he approaches every transaction with the same determination that defined his athletic career. When you want someone who will persist, advocate, and fight for your best interests, Diangelo is already in your corner.",
    phoneDisplay: "(315)-930-5465",
    phoneHref: "tel:+13159305465",
    email: "diangelo@scripagroup.com",
    license: "10401399919",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "angela-martinez",
    name: "Angela Martinez",
    role: "Team Member",
    initials: "AM",
    tagline: "Commercial Real Estate Across Central New York",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/2fac4108-9ace-4608-a216-15e606333a86_compressed_Angela-Headshot-2026.webp",
    bio: "",
    phoneDisplay: "(680)-316-8597",
    phoneHref: "tel:+16803168597",
    email: "angela@scripagroup.com",
    license: "10301223899",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "tayari-salaam",
    name: "Tayari Salaam",
    role: "Team Member",
    initials: "TS",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/3c9ff699-f21e-49bd-86b9-0d814d724395_compressed_Tayari-no-background.webp",
    bio: "Don’t let the fact that Tayari is newer to real estate deter you, he is backed by a team of experienced professionals and no stranger to providing exceptional customer service. As a dedicated Syracuse native, he is able to accomplish everything he sets out to achieve. Contact Tayari to further discuss how he can help you accomplish your real estate goals.",
    phoneDisplay: "(315)-412-5225",
    phoneHref: "tel:+13154125225",
    email: "tayari@scripagroup.com",
    license: "10401404187",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "daniel-piciucco",
    name: "Daniel Piciucco",
    role: "Team Member",
    initials: "DP",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/1b619c36-b125-43ff-89b8-ce3b691e197b_compressed_Daniel-Headshot.webp",
    tagline: "Commercial and Residential Real Estate Across Central New York",
    bio: "As the VP of Unique Development Companies, Inc., Daniel is no stranger to real estate and development. His experience and perspectives as a developer allow for him to understand the fundamentals of what goes into each property. He can be meticulous in each transaction to ensure his clients properties and deals are structurally sound.",
    phoneDisplay: "(315)-569-8143",
    phoneHref: "tel:+13155698143",
    email: "daniel@scripagroup.com",
    license: "10401357048",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "michael-paduano",
    name: "Michael Paduano",
    role: "Team Member",
    initials: "MP",
    photo:
      "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/44f44058-e38b-4628-9ee0-194485d34c0e_compressed_Michael-Paduano-Headshot-2.webp",
    bio: "Michael, a proud native of Syracuse, brings a wealth of experience in construction and design, coupled with a genuine passion for delivering tailored service. His expertise makes him exceptionally well-equipped to cater to the diverse needs of homebuyers, sellers, and developers across Central New York. With an unwavering commitment to excellence and deep-rooted connections to the local community, Michael is a trusted guide for anyone navigating the region’s real estate landscape.",
    phoneDisplay: "(315)-540-0141",
    phoneHref: "tel:+13155400141",
    email: "mp.cnyrealestate@gmail.com",
    license: "10301221928",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "olivia-jordan",
    name: "Olivia Jordan",
    role: "Team Member",
    initials: "OJ",
    tagline: "Office Administrator",
    bio: "Olivia has experience in several industries, which allows her to bring well rounded perspectives to The Scripa Group and our daily operations. Her energy, intelligence, and creativity play a major part in her ability to uplift agents and be a catalyst for the business’s growth in all areas.",
    hidePhonePlaceholder: true,
    hideDirectLineRow: true,
    hideServiceAreasRow: true,
    hideFocusAreas: true,
    hideListings: true,
    ctaSubtitle:
      "Reach out and Olivia will help you with general business inquiries or getting connected to the right agent for you.",
    phoneDisplay: "",
    phoneHref: "",
    email: "olivia@scripagroup.com",
    license: "",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    slug: "katie-ware",
    name: "Katie Ware",
    role: "Team Member",
    initials: "KW",
    tagline: "Chief Operating Officer",
    bio: "Katie has been a fractional member of The Scripa Group for over ten years. Her vast industry knowledge and impact on the team has allowed it to flourish and navigate through all seasons. Katie’s dedication and meticulous attention to detail is deeply cherished and appreciated, as she helps stay on top of property management and close transactions.",
    hidePhonePlaceholder: true,
    hideDirectLineRow: true,
    hideServiceAreasRow: true,
    hideLicenseRow: true,
    hideFocusAreas: true,
    hideListings: true,
    hideCtaBand: true,
    phoneDisplay: "",
    phoneHref: "",
    email: "katie@scripagroup.com",
    license: "",
    serviceAreas: [],
    focus: [],
    listingIds: [],
    socials: PLACEHOLDER_SOCIALS,
  },
];
