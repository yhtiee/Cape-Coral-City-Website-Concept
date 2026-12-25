/** Everything the club would change without touching a page. */
export const site = {
  name: "Cape Coral City FC",
  short: "The Cape",
  instagram: "https://www.instagram.com/capecoralcityfc/",
  author: { name: "Utibeabasi", url: "https://ut-software-engineer.vercel.app/" },
  timeZone: "America/New_York",
  sponsor: "Sponsor name",
  tryouts: "January 2027",
  /** Example prices for the pitch. The club sets the real ones. */
  prices: { adult: 10, resident: 5 },
  /** Home matches in a season. Also the number of pieces in the ticket map. */
  homeMatches: 6,
  directions: "https://www.google.com/maps/search/?api=1&query=Festival+Park+Cape+Coral+FL",
} as const;

export const nav = [
  { href: "/schedule/", label: "Schedule" },
  { href: "/tickets/", label: "Tickets" },
  { href: "/join/", label: "Join" },
  { href: "/team/", label: "Team" },
  { href: "/about/", label: "About" },
] as const;
