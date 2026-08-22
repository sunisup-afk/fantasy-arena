import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Gamepad2,
  Radio,
  ShieldCheck,
  Trophy,
  Zap,
} from "lucide-react";

import { GameRoomCard } from "@/components/games/game-room-card";
import { MatchCard } from "@/components/matches/match-card";
import { ContestCard } from "@/components/matches/contest-card";
import { TeamBuilderPreview } from "@/components/teams/team-builder-preview";
import { gameRooms } from "@/lib/data/games";
import {
  mockContests,
  mockLeaderboard,
  mockPlayers,
} from "@/lib/data/mock-matches";
import { getCricketMatches } from "@/lib/live-cricket";

export const dynamic = "force-dynamic";

const operatingMetrics = [
  ["Live users", "24.8K"],
  ["Rooms open", "312"],
  ["Feed latency", "< 8s"],
  ["Fair-play score", "99.2"],
];

const platformPillars = [
  {
    icon: Radio,
    title: "Live sports engine",
    description:
      "Cricket match cards are wired to a provider adapter for real fixtures, score lines and feed health.",
  },
  {
    icon: Gamepad2,
    title: "Mobile skill rooms",
    description:
      "Launch Ludo, quiz, prediction and casual rooms from the same lobby and account layer.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-first rewards",
    description:
      "Start with XP, badges, rank frames and cosmetics while prize-market rules are finalized.",
  },
  {
    icon: BarChart3,
    title: "Operator controls",
    description:
      "Clear source status, transparent scoring, leaderboard movement and real-time activity modules.",
  },
];

export default async function HomePage() {
  const live = await getCricketMatches();
  const featuredMatches = live.matches.slice(0, 3);

  return (
    <main>
      <section className="border-b border-white/10 bg-[linear-gradient(135deg,rgba(14,165,233,0.18),transparent_34%),linear-gradient(45deg,rgba(16,185,129,0.14),transparent_42%)]">
        <div className="mx-auto grid min-h-[680px] max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <BadgeCheck className="size-4" />
              Sports contests + mobile skill games
            </div>

            <h1 className="mt-7 max-w-3xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              ArenaX
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">
              A premium free-to-play competition platform for live cricket,
              fantasy teams, Ludo rooms, prediction games and ranked skill
              challenges.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/matches"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-black text-slate-950 transition hover:bg-cyan-100"
              >
                Open live matches
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/games"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore games
                <Gamepad2 className="size-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-2xl">
              {operatingMetrics.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-slate-950/70 p-4"
                >
                  <p className="text-2xl font-black">{value}</p>
                  <p className="mt-1 text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid content-center gap-4">
            <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <MatchCard match={featuredMatches[0]} />

              <div className="rounded-lg border border-white/10 bg-slate-950/80 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-black tracking-[0.18em] text-cyan-300 uppercase">
                    Live ops
                  </p>
                  <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-black text-emerald-200">
                    {live.source === "live" ? "Provider live" : "Setup needed"}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {live.message}
                </p>

                <div className="mt-6 space-y-3">
                  {mockLeaderboard.slice(0, 3).map((entry) => (
                    <div
                      key={entry.rank}
                      className="flex items-center justify-between rounded-lg bg-white/[0.04] p-3"
                    >
                      <span className="font-bold">
                        #{entry.rank} {entry.user}
                      </span>
                      <span className="text-sm font-black text-cyan-200">
                        {entry.points}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {gameRooms.slice(0, 3).map((room) => (
                <GameRoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-900/35">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {platformPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <article
                key={pillar.title}
                className="rounded-lg border border-white/10 bg-slate-950/70 p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                  <Icon className="size-5" />
                </span>
                <h2 className="mt-5 text-lg font-black">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
              Sports lobby
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight">
              Real-data match cards
            </h2>
          </div>
          <Link
            href="/matches"
            className="hidden items-center gap-2 text-sm font-bold text-cyan-300 sm:flex"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featuredMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/35">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
                Games lobby
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight">
                Ludo and skill-room expansion
              </h2>
            </div>
            <Link
              href="/games"
              className="hidden items-center gap-2 text-sm font-bold text-cyan-300 sm:flex"
            >
              Open games
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {gameRooms.map((room) => (
              <GameRoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <TeamBuilderPreview players={mockPlayers} />
      </section>

      <section className="border-y border-white/10 bg-slate-900/35">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
                Contest lobby
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight">
                Free-to-play reward rooms
              </h2>
            </div>
            <Trophy className="hidden size-8 text-amber-300 sm:block" />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {mockContests.map((contest) => (
              <ContestCard key={contest.id} contest={contest} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 size-5 text-emerald-300" />
            <p className="max-w-3xl text-sm leading-6 text-slate-400">
              ArenaX avoids copied branding, cash-wagering language and
              third-party assets. Before launch, have counsel review prize
              mechanics, geofencing, KYC, tax, sports data licensing and
              skill-game rules for each market.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm font-black text-cyan-300">
            <Zap className="size-4" />
            Sports + games
          </div>
        </div>
      </section>
    </main>
  );
}
