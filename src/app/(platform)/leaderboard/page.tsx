import type { Metadata } from "next";

import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { mockLeaderboard } from "@/lib/data/mock-matches";

export const metadata: Metadata = {
  title: "Leaderboard",
};

export default function LeaderboardPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
            Leaderboard
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight">
            Live rankings with readable movement
          </h1>
          <p className="mt-4 leading-7 text-slate-400">
            Rankings are designed around trust: plain point totals, movement
            indicators and distinct team names.
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-slate-950/70 p-4">
          <p className="text-3xl font-black text-cyan-200">742.5</p>
          <p className="mt-1 text-sm text-slate-500">Current top score</p>
        </div>
      </div>

      <LeaderboardTable entries={mockLeaderboard} />
    </main>
  );
}
