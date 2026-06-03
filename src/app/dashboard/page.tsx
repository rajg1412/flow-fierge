import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="w-full space-y-6">
      <Card className="overflow-hidden border-white/10 bg-slate-950/65 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.9)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-emerald-300">
              Workspace ready
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Your empty dashboard is live.
              </h2>
              <p className="max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                You are authenticated with GitHub, your session is persisted, and the protected
                app shell is ready for the next product feature without exposing any CRUD yet.
              </p>
            </div>
          </div>

          <div className="grid min-w-[18rem] grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-center shadow-soft">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Status</p>
              <p className="mt-2 text-sm font-semibold text-emerald-300">Connected</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Projects</p>
              <p className="mt-2 text-sm font-semibold text-white">0</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Deployments</p>
              <p className="mt-2 text-sm font-semibold text-white">0</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="min-h-[280px] border-white/10 bg-white/5 p-6 shadow-soft">
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Next step</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                Add your first project when you are ready.
              </h3>
              <p className="max-w-xl text-sm leading-6 text-slate-400">
                This space stays intentionally empty until the product work starts. The layout,
                auth, and session handling are all in place for the rest of the platform.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Auth</p>
                <p className="mt-2 text-sm text-slate-200">GitHub OAuth</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Session</p>
                <p className="mt-2 text-sm text-slate-200">Persisted on refresh</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Shell</p>
                <p className="mt-2 text-sm text-slate-200">Protected App Router</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-white/10 bg-white/5 p-6 shadow-soft">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Workspace notes</p>
          <div className="mt-4 space-y-4 text-sm leading-6 text-slate-400">
            <p>
              FlowForge is configured as a clean auth-first SaaS shell. The dashboard is private,
              the login page redirects authenticated users, and the middleware keeps the route map
              tight.
            </p>
            <p>
              We will layer deployment workflows, project CRUD, and backend integrations on top of
              this foundation later.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
