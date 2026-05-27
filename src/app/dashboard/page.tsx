import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/8 bg-white/3 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Projects</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">0</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/3 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Deployments</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">0</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/3 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Health</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">Ready</p>
        </div>
      </section>

      <EmptyState
        title="Your dashboard is ready"
        description="Connect repositories, create projects, and manage deployments from this central workspace."
        actionLabel="Create project"
      />
    </div>
  );
}
