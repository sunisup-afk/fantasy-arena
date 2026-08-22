import { ArrowDown, ArrowUp, Minus } from "lucide-react";

import type { LeaderboardEntry } from "@/types/fantasy";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-slate-950/70">
      <div className="grid grid-cols-[64px_1fr_110px] border-b border-white/10 px-4 py-3 text-xs font-black tracking-wider text-slate-500 uppercase sm:grid-cols-[80px_1fr_1fr_130px]">
        <span>Rank</span>
        <span>User</span>
        <span className="hidden sm:block">Team</span>
        <span className="text-right">Points</span>
      </div>

      {entries.map((entry) => (
        <div
          key={entry.rank}
          className="grid grid-cols-[64px_1fr_110px] items-center border-b border-white/5 px-4 py-4 last:border-0 sm:grid-cols-[80px_1fr_1fr_130px]"
        >
          <span className="flex items-center gap-2 font-black">
            #{entry.rank}
            <Movement movement={entry.movement} />
          </span>
          <span className="font-bold">{entry.user}</span>
          <span className="hidden text-slate-400 sm:block">
            {entry.teamName}
          </span>
          <span className="text-right font-black text-cyan-200">
            {entry.points}
          </span>
        </div>
      ))}
    </div>
  );
}

function Movement({ movement }: { movement: LeaderboardEntry["movement"] }) {
  if (movement === "up") {
    return <ArrowUp className="size-4 text-emerald-300" />;
  }

  if (movement === "down") {
    return <ArrowDown className="size-4 text-red-300" />;
  }

  return <Minus className="size-4 text-slate-500" />;
}
