import { ArrowRight, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { gameRooms } from "@/lib/data/games";

type GameRoom = (typeof gameRooms)[number];

interface GameRoomCardProps {
  room: GameRoom;
}

export function GameRoomCard({ room }: GameRoomCardProps) {
  const Icon = room.icon;

  return (
    <article className="group rounded-lg border border-white/10 bg-slate-950/75 p-5 transition hover:-translate-y-1 hover:border-cyan-300/40">
      <div className="flex items-start justify-between gap-4">
        <span
          className={`flex size-12 items-center justify-center rounded-lg bg-gradient-to-br ${room.gradient} text-slate-950`}
        >
          <Icon className="size-6" />
        </span>
        <Badge>{room.status}</Badge>
      </div>

      <p className="mt-5 text-xs font-black tracking-[0.18em] text-cyan-300 uppercase">
        {room.category}
      </p>
      <h3 className="mt-2 text-xl font-black">{room.title}</h3>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="flex items-center gap-2 text-slate-400">
            <Users className="size-4" />
            Players
          </p>
          <p className="mt-1 font-black">{room.players}</p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-slate-400">Mode</p>
          <p className="mt-1 font-black">{room.tableSize}</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-sm text-slate-400">{room.reward}</span>
        <span className="flex items-center gap-2 text-sm font-black text-cyan-300 transition group-hover:gap-3">
          Open
          <ArrowRight className="size-4" />
        </span>
      </div>
    </article>
  );
}
