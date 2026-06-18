import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/supabase/server";
import { getProjectByIdForUser } from "@/services/projects";
import { Card } from "@/components/ui/card";
import { ProjectDetailActions } from "@/components/projects/project-detail-actions";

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
      <div className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Project</p>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                No deployments yet
              </span>
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-white">{project.name}</h1>
            <p className="text-sm text-slate-400">
              Connected repo:{" "}
              <a
                href={`https://github.com/${project.repo_full_name}`}
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 transition hover:text-sky-200 hover:underline"
              >
                {project.repo_full_name}
              </a>
            </p>
          </div>
          <ProjectDetailActions projectName={project.name} />
        </div>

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
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Build command</p>
            <p className="mt-2">{project.build_command || "Not set"}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Start command</p>
            <p className="mt-2">{project.start_command || "Not set"}</p>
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
