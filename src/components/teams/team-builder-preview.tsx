import { Plus, Shield, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatCredits } from "@/lib/utils";
import type { Player } from "@/types/fantasy";

interface TeamBuilderPreviewProps {
  players: Player[];
}

const roleLabels = {
  wicketkeeper: "WK",
  batter: "BAT",
  "all-rounder": "AR",
  bowler: "BOWL",
};

export function TeamBuilderPreview({ players }: TeamBuilderPreviewProps) {
  const selected = players.slice(0, 6);
  const creditsUsed = selected.reduce(
    (total, player) => total + player.credits,
    0,
  );

  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
              Team builder
            </p>
            <h2 className="mt-3 text-2xl font-black">Craft a balanced XI</h2>
          </div>
          <Badge variant="success">6 / 11 picked</Badge>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <Stat label="Credits left" value={formatCredits(100 - creditsUsed)} />
          <Stat label="Max from team" value="7" />
          <Stat label="Captain boost" value="2x" />
        </div>

        <div className="mt-6 rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-200">
            <Shield className="size-4" />
            Commercial-safe mode
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            This interface uses original naming, visual language, and
            free-to-play rewards so it can evolve without copying another
            fantasy sports brand.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-[#0b3b2f] p-4">
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px] p-5">
          <div className="absolute inset-x-10 top-1/2 h-28 -translate-y-1/2 rounded-[50%] border border-white/20" />
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3">
            {selected.map((player, index) => (
              <PlayerPill key={player.id} player={player} index={index} />
            ))}

            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex min-h-24 flex-col items-center justify-center rounded-lg border border-dashed border-white/20 bg-white/5 text-slate-300"
              >
                <Plus className="size-5" />
                <span className="mt-2 text-xs font-bold">Open slot</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/[0.04] p-3">
      <p className="text-lg font-black text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}

function PlayerPill({ player, index }: { player: Player; index: number }) {
  const isCaptain = index === 0;
  const isViceCaptain = index === 1;

  return (
    <div className="min-h-24 rounded-lg bg-slate-950/80 p-3 text-center shadow-xl shadow-black/20">
      <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-cyan-300 text-sm font-black text-slate-950">
        {player.shortName.charAt(0)}
      </div>
      <p className="mt-2 truncate text-sm font-black">{player.shortName}</p>
      <p className="text-xs text-slate-400">{roleLabels[player.role]}</p>
      {(isCaptain || isViceCaptain) && (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-300/15 px-2 py-0.5 text-[10px] font-black text-amber-200">
          <Star className="size-3" />
          {isCaptain ? "C" : "VC"}
        </span>
      )}
    </div>
  );
}
