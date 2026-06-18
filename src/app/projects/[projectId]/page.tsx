import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/supabase/server";
import { getProjectByIdForUser } from "@/services/projects";
import { Card } from "@/components/ui/card";

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ projectId: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const { projectId } = await params;
  const project = await getProjectByIdForUser(projectId, user.id);

  if (!project) {
    notFound();
  }

  return (
    <Card className="border-white/10 bg-slate-950/70 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.9)] sm:p-8">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Project</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white">{project.name}</h1>
        <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Repository</p>
            <p className="mt-2">{project.repo_full_name}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Branch</p>
            <p className="mt-2">{project.branch}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Subdomain</p>
            <p className="mt-2">{project.subdomain}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Created</p>
            <p className="mt-2">{new Date(project.created_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

