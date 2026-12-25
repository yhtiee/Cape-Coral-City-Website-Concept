import { matches, type Match } from "./data/matches";

export type Stage = "tryouts" | "match" | "result";

const DAY = 86_400_000;

/**
 * What Home leads with, from the fixtures and today's date:
 * a match in the next 14 days, a result from the last 3, otherwise tryouts.
 */
export function homeStage(now: Date, list: Match[] = matches): { stage: Stage; match?: Match } {
  const next = list
    .filter((m) => m.kickoff && !m.score && Date.parse(m.kickoff) > now.getTime() - 2 * 3_600_000)
    .sort((a, b) => Date.parse(a.kickoff!) - Date.parse(b.kickoff!))[0];
  if (next && Date.parse(next.kickoff!) - now.getTime() < 14 * DAY) return { stage: "match", match: next };

  const last = list.filter((m) => m.score).sort((a, b) => b.date.localeCompare(a.date))[0];
  const since = last ? now.getTime() - Date.parse(`${last.date}T23:59:00-05:00`) : Infinity;
  if (last && since > -DAY && since < 3 * DAY) return { stage: "result", match: last };

  return { stage: "tryouts" };
}
