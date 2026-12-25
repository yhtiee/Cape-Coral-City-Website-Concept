import { grounds, type Ground, type GroundId } from "./grounds";

export type Match = {
  id: string;
  /** Local date, year-month-day. */
  date: string;
  /** Kickoff with its UTC offset. Only needed for matches still to come. */
  kickoff?: string;
  opponent: string;
  /** The opponent's badge, such as "/images/swfl-sc.webp". Without one, a plain shield shows. */
  badge?: string;
  home: boolean;
  ground: GroundId;
  /** The Cape's goals first. Leave out until the match is played. */
  score?: [number, number];
  /** Made up for the pitch, and labelled as such on the page. */
  example?: boolean;
};

/** Fall 2026, from the league's results page. */
export const matches: Match[] = [
  { id: "clearwater", date: "2026-08-30", opponent: "Clearwater Chargers SC", home: true, ground: "smith", score: [1, 1] },
  { id: "tampa", date: "2026-09-06", opponent: "FC Tampa Rangers", home: false, ground: "cooler", score: [1, 3] },
  { id: "pelicans", date: "2026-09-13", opponent: "PCU Pelicans SC", home: true, ground: "smith", score: [1, 2] },
  { id: "flames", date: "2026-09-20", opponent: "West Florida Flames", home: false, ground: "handley", score: [0, 1] },
  { id: "benfica", date: "2026-09-27", opponent: "Benfica Residential Academy", home: true, ground: "festival", score: [1, 0] },
  { id: "lakeland", date: "2026-10-10", opponent: "Lakeland United", home: false, ground: "bryant", score: [0, 4] },
  { id: "inter", date: "2026-10-15", opponent: "Inter City FC", home: true, ground: "festival", score: [1, 6] },
  { id: "shock", date: "2026-10-17", opponent: "Shock City FC", home: true, ground: "festival", score: [1, 2] },
  { id: "sarasota", date: "2026-10-25", opponent: "Sarasota Paradise", home: false, ground: "oda", score: [1, 4] },
  { id: "swfl", date: "2026-11-07", opponent: "SWFL SC", home: false, ground: "smith", score: [0, 4] },
  { id: "premier", date: "2026-11-14", opponent: "Florida Premier FC", home: true, ground: "festival", score: [2, 1] },
  { id: "celtic", date: "2026-11-28", opponent: "Florida Celtic SC", home: false, ground: "belcher", score: [1, 3] },
];

/** Holds the place of the next match on Home until the spring fixtures are out. Labelled as a sample. */
export const exampleMatch: Match = {
  id: "example",
  date: "2027-02-06",
  kickoff: "2027-02-06T19:00:00-05:00",
  opponent: "Opponent FC",
  home: true,
  ground: "festival",
  example: true,
};

export const groundOf = (match: Match): Ground => grounds[match.ground];
export const awayTrips = matches.filter((m) => !m.home);
export const findMatch = (id: string) => matches.find((m) => m.id === id)!;

export function formatDate(date: string, long = false) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: long ? "long" : "short",
    month: long ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const formatScore = (score: [number, number]) => `${score[0]}–${score[1]}`;
export const sayScore = (match: Match) =>
  match.score ? `The Cape ${match.score[0]}, ${match.opponent} ${match.score[1]}` : "Not played yet";
