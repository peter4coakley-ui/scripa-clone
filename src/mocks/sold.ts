export interface SoldProperty {
  id: string;
  address: string;
  area: string;
  category: "Commercial" | "Residential";
  price: string;
  closed: string;
  specs: string[];
  img: string;
}

export const SOLD: SoldProperty[] = [
  {
    id: "sold-1",
    address: "8 Bridge Street",
    area: "Brewerton, NY",
    category: "Commercial",
    price: "$1,250,000",
    closed: "Aug 2026",
    specs: ["Mixed-use", "12,400 SF"],
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp",
  },
  {
    id: "sold-2",
    address: "142 Lakeshore Road",
    area: "Cicero, NY",
    category: "Residential",
    price: "$585,000",
    closed: "Jul 2026",
    specs: ["4 bed", "3 bath", "2,900 SF"],
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp",
  },
  {
    id: "sold-3",
    address: "901 Route 31",
    area: "Clay, NY",
    category: "Commercial",
    price: "$740,000",
    closed: "Jun 2026",
    specs: ["Flex / industrial", "18,000 SF"],
    img: "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/a5eb8dcf-7f49-4ea0-bc09-ced1e0d78363_compressed_fixed-1-2048x1152-1-480x276-1.webp",
  },
];
