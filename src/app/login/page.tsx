import { Card } from "@/components/ui/card";
import { AuthButton } from "@/components/auth/auth-button";
import { getCurrentUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_22%)]" />
      <div className="relative w-full max-w-xl">
        <Card className="relative overflow-hidden border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.95)] sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.15),transparent_34%)]" />
          <div className="relative space-y-6">
            <div className="space-y-3 text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.34em] text-slate-300 shadow-soft">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/15 text-[10px] font-semibold tracking-[0.18em] text-sky-300">
                  GH
                </span>
                FlowForge Auth
              </div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Sign in with GitHub
              </h1>
              <p className="mx-auto max-w-lg text-sm leading-6 text-slate-400 sm:text-base">
                One secure OAuth step gets you into the FlowForge dashboard, with session cookies
                that persist across refreshes and route protection that keeps the rest private.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">OAuth</p>
                <p className="mt-2 leading-6 text-slate-200">GitHub login through Supabase Auth.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Session</p>
                <p className="mt-2 leading-6 text-slate-200">Cookies keep you signed in on refresh.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Access</p>
                <p className="mt-2 leading-6 text-slate-200">Protected routes stay locked behind auth.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-soft">
              <AuthButton mode="login" redirectTo="/dashboard" />
            </div>

            <p className="text-center text-xs uppercase tracking-[0.24em] text-slate-500">
              GitHub only. No password. No extra setup.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}

