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
      <div className="relative grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col justify-center space-y-6 text-center lg:text-left">
          <div className="mx-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 shadow-soft lg:mx-0">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/15 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300">
              FF
            </span>
            <span>Production auth for FlowForge</span>
          </div>
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Sign in with GitHub and enter your deployment workspace.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              A clean Supabase Auth flow for a self-hosted SaaS platform, with session persistence,
              protected routes, and an empty professional dashboard ready for future product work.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-soft">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-300">
                01
              </span>
              <span>Middleware-backed route protection</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-soft">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-xs font-semibold text-sky-300">
                GH
              </span>
              <span>GitHub OAuth powered by Supabase</span>
            </div>
          </div>
        </section>

        <Card className="relative overflow-hidden border-white/10 bg-slate-950/75 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.95)] sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.15),transparent_34%)]" />
          <div className="relative space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.32em] text-sky-300/80">Welcome back</p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
                Continue with GitHub
              </h2>
              <p className="text-sm leading-6 text-slate-400">
                Your session will persist across refreshes and protected routes will keep you inside
                the dashboard automatically.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
              <AuthButton mode="login" redirectTo="/dashboard" />
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-400">
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                  01
                </div>
                Sign in with GitHub
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                  02
                </div>
                Supabase exchanges the OAuth code for a session
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                  03
                </div>
                You land on a protected dashboard
              </div>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
