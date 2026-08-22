import type { Metadata } from "next";

import { MatchCard } from "@/components/matches/match-card";
import { getCricketMatches } from "@/lib/live-cricket";

export const metadata: Metadata = {
  title: "Matches",
};

export const dynamic = "force-dynamic";

export default async function MatchesPage() {
  const result = await getCricketMatches();

  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
            Live match intelligence
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Real-world cricket feed
          </h1>

          <p className="mt-4 leading-7 text-slate-400">
            Match cards are wired for a live provider. Configure your cricket
            API key and this page renders actual ongoing and upcoming fixtures.
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-slate-950/75 p-4">
          <p className="text-xs font-black tracking-wider text-slate-500 uppercase">
            Feed status
          </p>
          <p className="mt-2 text-sm font-bold text-white">{result.message}</p>
          <p className="mt-2 text-xs text-slate-500">
            Mode: {result.source === "live" ? "live provider" : "fallback"}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {result.matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </main>
  );
}
