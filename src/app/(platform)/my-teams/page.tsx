import type { Metadata } from "next";

import { TeamBuilderPreview } from "@/components/teams/team-builder-preview";
import { mockPlayers } from "@/lib/data/mock-matches";

export const metadata: Metadata = {
  title: "My Teams",
};

export default function MyTeamsPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
          My teams
        </p>
        <h1 className="mt-4 text-4xl font-black tracking-tight">
          Build, review and save lineups
        </h1>
        <p className="mt-4 leading-7 text-slate-400">
          The team builder focuses on player roles, credits, captain choices and
          clear constraints without resembling another platform&apos;s protected
          interface.
        </p>
      </div>

      <TeamBuilderPreview players={mockPlayers} />
    </main>
  );
}
