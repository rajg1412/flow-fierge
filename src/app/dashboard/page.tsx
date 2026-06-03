import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default function DashboardPage() {
  return (
    <div className="w-full space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="border-white/10 bg-white/5 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Projects</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">0</p>
        </Card>
        <Card className="border-white/10 bg-white/5 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Deployments</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">0</p>
        </Card>
        <Card className="border-white/10 bg-white/5 p-5 shadow-soft">
          <p className="text-sm text-slate-400">Status</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-emerald-300">Ready</p>
        </Card>
      </section>

      <EmptyState
        title="Your workspace is waiting"
        description="Connect a repository, create a project, and start managing deployments from this clean dashboard shell."
        actionLabel="Create project"
      />
    </div>
  );
}
