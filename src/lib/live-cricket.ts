import { mockMatches } from "@/lib/data/mock-matches";
import type { Match, MatchStatus } from "@/types/fantasy";

interface CricApiTeamInfo {
  name?: string;
  shortname?: string;
}

interface CricApiScore {
  inning?: string;
  r?: number;
  w?: number;
  o?: number;
}

interface CricApiMatch {
  id?: string;
  name?: string;
  matchType?: string;
  status?: string;
  venue?: string;
  dateTimeGMT?: string;
  teams?: string[];
  teamInfo?: CricApiTeamInfo[];
  score?: CricApiScore[];
}

interface CricApiResponse {
  data?: CricApiMatch[];
}

export interface LiveMatchesResult {
  matches: Match[];
  source: "live" | "fallback";
  message: string;
}

const palette = [
  "from-cyan-300 to-blue-700",
  "from-emerald-300 to-teal-800",
  "from-amber-300 to-orange-700",
  "from-fuchsia-300 to-indigo-700",
  "from-lime-300 to-green-800",
  "from-rose-300 to-red-800",
];

export async function getCricketMatches(): Promise<LiveMatchesResult> {
  const apiKey = process.env.CRICKETDATA_API_KEY;
  const baseUrl =
    process.env.CRICKETDATA_BASE_URL ??
    "https://api.cricapi.com/v1/currentMatches";

  if (!apiKey) {
    return {
      matches: mockMatches,
      source: "fallback",
      message:
        "Live provider not configured. Add CRICKETDATA_API_KEY to load real cricket matches.",
    };
  }

  try {
    const url = new URL(baseUrl);
    url.searchParams.set("apikey", apiKey);
    url.searchParams.set("offset", "0");

    const response = await fetch(url, {
      cache: "no-store",
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      throw new Error(`Provider returned ${response.status}`);
    }

    const payload = (await response.json()) as CricApiResponse;
    const liveMatches = (payload.data ?? [])
      .filter((match) => match.teams?.length)
      .slice(0, 12)
      .map(mapCricApiMatch);

    return {
      matches: liveMatches.length ? liveMatches : mockMatches,
      source: liveMatches.length ? "live" : "fallback",
      message: liveMatches.length
        ? "Live cricket feed connected."
        : "Provider returned no active matches, showing launch demo data.",
    };
  } catch (error) {
    return {
      matches: mockMatches,
      source: "fallback",
      message:
        error instanceof Error
          ? `Live provider unavailable: ${error.message}`
          : "Live provider unavailable.",
    };
  }
}

function mapCricApiMatch(match: CricApiMatch, index: number): Match {
  const teamAName = match.teams?.[0] ?? "Team A";
  const teamBName = match.teams?.[1] ?? "Team B";
  const teamAInfo = match.teamInfo?.find((team) => team.name === teamAName);
  const teamBInfo = match.teamInfo?.find((team) => team.name === teamBName);

  return {
    id: match.id ?? slugify(match.name ?? `${teamAName}-${teamBName}`),
    competition: match.matchType
      ? `${match.matchType.toUpperCase()} cricket`
      : "Live cricket",
    venue: match.venue ?? "Venue TBA",
    startsAt: match.dateTimeGMT
      ? new Date(match.dateTimeGMT).toISOString()
      : new Date().toISOString(),
    status: normaliseStatus(match.status),
    statusLine: match.status,
    scoreLabel: formatScore(match.score),
    sourceLabel: "CricAPI",
    isRealData: true,
    totalContests: 12 + index,
    prizeLabel: "Live real-world feed",
    teamA: {
      id: slugify(teamAName),
      name: teamAName,
      shortName: teamAInfo?.shortname ?? initials(teamAName),
      color: palette[index % palette.length],
    },
    teamB: {
      id: slugify(teamBName),
      name: teamBName,
      shortName: teamBInfo?.shortname ?? initials(teamBName),
      color: palette[(index + 2) % palette.length],
    },
  };
}

function normaliseStatus(status?: string): MatchStatus {
  const value = status?.toLowerCase() ?? "";

  if (value.includes("won") || value.includes("complete")) {
    return "completed";
  }

  if (
    value.includes("live") ||
    value.includes("need") ||
    value.includes("trail") ||
    value.includes("batting") ||
    value.includes("innings")
  ) {
    return "live";
  }

  return "upcoming";
}

function formatScore(scores?: CricApiScore[]): string | undefined {
  if (!scores?.length) {
    return undefined;
  }

  return scores
    .slice(0, 2)
    .map((score) => {
      const inning = score.inning ? `${score.inning}: ` : "";
      const runs = score.r ?? 0;
      const wickets = score.w ?? 0;
      const overs = score.o ?? 0;

      return `${inning}${runs}/${wickets} (${overs})`;
    })
    .join(" | ");
}

function initials(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
