import type { Metadata } from "next";

import {
  BadgeCheck,
  Fingerprint,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { sendMagicLink, signInWithPassword } from "./actions";

export const metadata: Metadata = {
  title: "Sign In",
};

const assurances = [
  "Device risk checks",
  "OTP and password flows",
  "KYC-ready account model",
  "Responsible play controls",
];

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; sent?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
      <section>
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
          <ShieldCheck className="size-4" />
          Secure ArenaX account
        </div>

        <h1 className="mt-7 max-w-xl text-5xl font-black tracking-tight">
          One login for matches, Ludo rooms and ranked play.
        </h1>

        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
          Built as a commercial account entry screen: email, phone OTP, password
          fallback, device trust and compliance-ready identity states.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {assurances.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-slate-950/70 p-4"
            >
              <BadgeCheck className="size-5 text-emerald-300" />
              <span className="text-sm font-bold text-slate-300">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-slate-950/85 p-6 shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-cyan-300 uppercase">
              Sign in
            </p>
            <h2 className="mt-3 text-3xl font-black">Continue to ArenaX</h2>
          </div>
          <div className="flex size-12 items-center justify-center rounded-lg bg-white text-slate-950">
            <Fingerprint className="size-6" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-lg bg-white/[0.04] p-1">
          <button className="flex h-10 items-center justify-center gap-2 rounded-md bg-white text-sm font-black text-slate-950">
            <Mail className="size-4" />
            Email
          </button>
          <button className="flex h-10 items-center justify-center gap-2 rounded-md text-sm font-bold text-slate-300 transition hover:bg-white/5">
            <Phone className="size-4" />
            Phone OTP
          </button>
        </div>

        <form action={signInWithPassword} className="mt-6 space-y-4">
          {params.error && (
            <div className="rounded-lg border border-red-300/20 bg-red-300/10 p-3 text-sm font-bold text-red-100">
              {params.error}
            </div>
          )}

          {params.sent && (
            <div className="rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-3 text-sm font-bold text-emerald-100">
              Magic link sent. Check your inbox to continue.
            </div>
          )}

          <label className="block">
            <span className="text-sm font-bold text-slate-300">
              Email address
            </span>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm ring-cyan-300 transition outline-none focus:ring-2"
            />
          </label>

          <label className="block">
            <span className="text-sm font-bold text-slate-300">Password</span>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm ring-cyan-300 transition outline-none focus:ring-2"
            />
          </label>

          <div className="flex items-center justify-between gap-4 text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input
                type="checkbox"
                className="size-4 rounded border-white/10 bg-white/5"
              />
              Trust this device
            </label>
            <a href="#" className="font-bold text-cyan-300">
              Forgot password?
            </a>
          </div>

          <button className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white text-sm font-black text-slate-950 transition hover:bg-cyan-100">
            <LockKeyhole className="size-4" />
            Sign in securely
          </button>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              formAction={sendMagicLink}
              formNoValidate
              className="h-11 rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Email magic link
            </button>
            <button
              type="button"
              className="h-11 rounded-lg border border-white/10 bg-white/5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Create account
            </button>
          </div>
        </form>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Connect this form to Supabase Auth using NEXT_PUBLIC_SUPABASE_URL and
          NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Phone OTP can be enabled from
          the same account policy layer.
        </p>
      </section>
    </main>
  );
}
