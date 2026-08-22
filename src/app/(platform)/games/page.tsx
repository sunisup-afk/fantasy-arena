import type { Metadata } from "next";

import { GameRoomCard } from "@/components/games/game-room-card";
import { gameRooms } from "@/lib/data/games";

export const metadata: Metadata = {
  title: "Games",
};

export default function GamesPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
            Skill games
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Ludo, quiz and ranked mobile rooms
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-400">
            ArenaX is structured as a multi-vertical platform. Sports contests
            and mobile games share the same identity, rewards, fraud controls
            and account layer.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Game modes", "6"],
            ["Live rooms", "312"],
            ["Avg wait", "14s"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg border border-white/10 bg-slate-950/75 p-4"
            >
              <p className="text-2xl font-black">{value}</p>
              <p className="mt-1 text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {gameRooms.map((room) => (
          <GameRoomCard key={room.id} room={room} />
        ))}
      </div>
    </main>
  );
}
