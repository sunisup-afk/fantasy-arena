import Link from "next/link";
import { Gamepad2, Menu, Trophy } from "lucide-react";

const navigation = [
  { href: "/matches", label: "Matches" },
  { href: "/games", label: "Games" },
  { href: "/contests", label: "Contests" },
  { href: "/my-teams", label: "My teams" },
  { href: "/leaderboard", label: "Leaderboard" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white text-slate-950">
            <Trophy className="size-5" />
          </span>

          <span className="text-lg font-black tracking-tight text-white">
            Arena<span className="text-cyan-300">X</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="hidden rounded-lg bg-white px-4 py-2 text-sm font-black text-slate-950 transition hover:bg-cyan-100 sm:inline-flex"
        >
          Sign in
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <span className="hidden items-center gap-1 rounded-full bg-emerald-300/10 px-2.5 py-1 text-xs font-bold text-emerald-200 sm:flex">
            <Gamepad2 className="size-3" />
            Sports + games
          </span>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white"
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
