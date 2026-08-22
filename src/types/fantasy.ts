export type MatchStatus = "upcoming" | "live" | "completed";

export type PlayerRole = "wicketkeeper" | "batter" | "all-rounder" | "bowler";

export interface Team {
  id: string;
  shortName: string;
  name: string;
  color: string;
}

export interface Match {
  id: string;
  competition: string;
  venue: string;
  startsAt: string;
  status: MatchStatus;
  statusLine?: string;
  scoreLabel?: string;
  sourceLabel?: string;
  isRealData?: boolean;
  teamA: Team;
  teamB: Team;
  totalContests: number;
  prizeLabel: string;
}

export interface Player {
  id: string;
  name: string;
  shortName: string;
  teamId: string;
  role: PlayerRole;
  credits: number;
  selectionPercentage: number;
  points: number;
  isPlaying: boolean;
}

export interface Contest {
  id: string;
  matchId: string;
  name: string;
  type: "beginner" | "featured" | "expert";
  entries: number;
  spots: number;
  reward: string;
  entryLabel: string;
  firstPrize: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: string;
  teamName: string;
  points: number;
  movement: "up" | "down" | "same";
}
