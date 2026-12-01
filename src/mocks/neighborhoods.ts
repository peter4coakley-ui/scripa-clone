export const NEIGHBORHOODS = [
  {
    name: "Brewerton",
    note: "Home base. Where the office sits on Miller Road.",
    mapQuery: "Brewerton, NY",
  },
  {
    name: "Central Square",
    note: "Village living with an easy run to the lake.",
    mapQuery: "Central Square, NY",
  },
  {
    name: "Cicero",
    note: "Growing residential pockets and commercial frontage.",
    mapQuery: "Cicero, NY",
  },
  {
    name: "Clay",
    note: "Space, schools, and quick access to Route 31.",
    mapQuery: "Clay, NY",
  },
  {
    name: "Liverpool",
    note: "Village shops and waterfront nearby.",
    mapQuery: "Liverpool, NY",
  },
  {
    name: "Baldwinsville",
    note: "Seneca River charm and steady demand.",
    mapQuery: "Baldwinsville, NY",
  },
  {
    name: "North Syracuse",
    note: "Convenient to the airport and the interstate.",
    mapQuery: "North Syracuse, NY",
  },
  {
    name: "Syracuse",
    note: "Downtown, Armory Square, and the commercial core.",
    mapQuery: "Syracuse, NY",
  },
];

export type Neighborhood = (typeof NEIGHBORHOODS)[number];
