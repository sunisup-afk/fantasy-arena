import Link from "next/link";
import {
  ArrowRight,
  DatabaseZap,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatMatchTime } from "@/lib/utils";
import type { Match } from "@/types/fantasy";

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  const isLive = match.status === "live";

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/10 transition hover:-translate-y-1 hover:border-cyan-300/30">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-cyan-300 uppercase">
            {match.competition}
          </p>
          <p className="mt-1 text-sm text-slate-400">
            {match.statusLine ??
              (isLive ? "Match in progress" : formatMatchTime(match.startsAt))}
          </p>
        </div>

        <Badge variant={isLive ? "live" : "success"}>
          {isLive ? "Live" : "Upcoming"}
        </Badge>
      </div>

      <div className="px-5 py-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-5">
          <TeamDisplay
            color={match.teamA.color}
            shortName={match.teamA.shortName}
            name={match.teamA.name}
          />

          <span className="text-xs font-black text-slate-600 uppercase">
            VS
          </span>

          <TeamDisplay
            color={match.teamB.color}
            shortName={match.teamB.shortName}
            name={match.teamB.name}
            align="right"
          />
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
          <MapPin className="size-4" />
          <span>{match.venue}</span>
        </div>

        {match.scoreLabel && (
          <div className="mt-4 rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-3 text-sm font-bold text-cyan-100">
            {match.scoreLabel}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
          <span className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-cyan-300" />
            {match.prizeLabel}
          </span>
          <span className="flex items-center gap-2">
            <DatabaseZap className="size-4 text-emerald-300" />
            {match.isRealData ? match.sourceLabel : "Demo data"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Users className="size-4" />
          <span>{match.totalContests} free contests</span>
        </div>

        <Link
          href={`/matches/${match.id}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition group-hover:gap-3"
        >
          {isLive ? "View scores" : "Create team"}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

interface TeamDisplayProps {
  color: string;
  shortName: string;
  name: string;
  align?: "left" | "right";
}

function TeamDisplay({
  color,
  shortName,
  name,
  align = "left",
}: TeamDisplayProps) {
  return (
    <div
      className={
        align === "right"
          ? "flex flex-col items-end text-right"
          : "flex flex-col items-start"
      }
    >
      <span
        className={`flex size-14 items-center justify-center rounded-lg bg-gradient-to-br ${color} text-base font-black text-white shadow-lg shadow-black/20`}
      >
        {shortName}
      </span>
      <span className="mt-3 text-xl font-black text-white">{shortName}</span>
      <span className="text-xs text-slate-500">{name}</span>
    </div>
  );
}
