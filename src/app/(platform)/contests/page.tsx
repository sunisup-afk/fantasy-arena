import type { Metadata } from "next";

import { ContestCard } from "@/components/matches/contest-card";
import { MatchCard } from "@/components/matches/match-card";
import { mockContests, mockMatches } from "@/lib/data/mock-matches";

export const metadata: Metadata = {
  title: "Contests",
};

export default function ContestsPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
            Contest lobby
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight">
            Pick a free skill contest
          </h1>
          <p className="mt-4 leading-7 text-slate-400">
            A commercial-ready fantasy app can launch with badges, rankings and
            season XP while legal review decides which states, regions and prize
            formats are allowed.
          </p>
        </div>

        <MatchCard match={mockMatches[0]} />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {mockContests.map((contest) => (
          <ContestCard key={contest.id} contest={contest} />
        ))}
      </div>
    </main>
  );
}
