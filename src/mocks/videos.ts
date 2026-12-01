// Placeholder playback source: every card currently points at the brand film.
// Swap each `video` value with the real file URL when the footage is ready.
const FILM_SRC =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/ec7cb682-f2e7-4274-bc33-c6213db73328_try-again.mp4";

const POSTER_COMMERCIAL =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp";

const POSTER_RESIDENTIAL =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp";

const POSTER_FLEX =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/a5eb8dcf-7f49-4ea0-bc09-ced1e0d78363_compressed_fixed-1-2048x1152-1-480x276-1.webp";

const POSTER_ADVISORY =
  "https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/aa0bbf3d-88b7-455f-a054-29f3609d0126_compressed_advisory-1-scaled.webp";

export const FEATURED_FILM = {
  id: "showreel",
  title: "The Scripa Group Showreel",
  category: "Brand Film",
  duration: "1:48",
  location: "Brewerton, New York",
  poster: POSTER_RESIDENTIAL,
  video: FILM_SRC,
};

export const VIDEO_CATEGORIES = [
  "All films",
  "Listing Tours",
  "Market Updates",
  "Team",
  "Community",
];

export const VIDEOS = [
  {
    id: "tour-peterboro",
    title: "Tour: 500 N Peterboro Street",
    category: "Listing Tours",
    duration: "2:14",
    location: "Canastota, NY",
    poster: POSTER_COMMERCIAL,
    video: FILM_SRC,
  },
  {
    id: "tour-henry-beach",
    title: "Tour: 37 Henry Beach Drive",
    category: "Listing Tours",
    duration: "1:52",
    location: "Brewerton, NY",
    poster: POSTER_RESIDENTIAL,
    video: FILM_SRC,
  },
  {
    id: "tour-flex-space",
    title: "Inside the flex space",
    category: "Listing Tours",
    duration: "1:06",
    location: "Central New York",
    poster: POSTER_FLEX,
    video: FILM_SRC,
  },
  {
    id: "market-q3",
    title: "Central NY market recap",
    category: "Market Updates",
    duration: "4:38",
    location: "Quarterly",
    poster: POSTER_FLEX,
    video: FILM_SRC,
  },
  {
    id: "market-industrial",
    title: "Where industrial demand is heading",
    category: "Market Updates",
    duration: "3:21",
    location: "Commercial desk",
    poster: POSTER_COMMERCIAL,
    video: FILM_SRC,
  },
  {
    id: "team-alec",
    title: "Meet Alec Scripa",
    category: "Team",
    duration: "1:34",
    location: "Licensed salesperson",
    poster: POSTER_ADVISORY,
    video: FILM_SRC,
  },
  {
    id: "team-amanda",
    title: "Meet Amanda Rollins",
    category: "Team",
    duration: "1:47",
    location: "Residential + commercial",
    poster: POSTER_RESIDENTIAL,
    video: FILM_SRC,
  },
  {
    id: "team-jordan",
    title: "Inside the numbers with Jordan",
    category: "Team",
    duration: "2:05",
    location: "Financial analyst",
    poster: POSTER_ADVISORY,
    video: FILM_SRC,
  },
  {
    id: "community-waterfront",
    title: "Brewerton waterfront in motion",
    category: "Community",
    duration: "0:58",
    location: "Oneida Lake",
    poster: POSTER_RESIDENTIAL,
    video: FILM_SRC,
  },
];
