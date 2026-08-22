import { Medal, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";
import type { Contest } from "@/types/fantasy";

interface ContestCardProps {
  contest: Contest;
}

export function ContestCard({ contest }: ContestCardProps) {
  const fill = Math.round((contest.entries / contest.spots) * 100);

  return (
    <article className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Badge>{contest.type}</Badge>
          <h3 className="mt-3 text-lg font-black">{contest.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{contest.reward}</p>
        </div>

        <span className="rounded-lg bg-cyan-400/10 px-3 py-2 text-sm font-black text-cyan-200">
          {contest.entryLabel}
        </span>
      </div>

      <div className="mt-5 h-2 rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-cyan-300"
          style={{ width: `${fill}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
        <span className="flex items-center gap-2">
          <Users className="size-4" />
          {formatNumber(contest.entries)} / {formatNumber(contest.spots)}
        </span>
        <span className="flex items-center gap-2 text-slate-300">
          <Medal className="size-4 text-amber-300" />
          {contest.firstPrize}
        </span>
      </div>
    </article>
  );
}
