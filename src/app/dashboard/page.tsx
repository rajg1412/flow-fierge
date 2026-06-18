import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/supabase/server";
import { listUserProjects } from "@/services/projects";
import { ProjectCards } from "@/components/projects/project-cards";
import { ProjectEmptyState } from "@/components/projects/project-empty-state";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const projects = await listUserProjects(user.id);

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
                Your projects are live here.
              </h2>
              <p className="max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                Manage connected GitHub repos, branches, and deployment settings from one private dashboard.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center shadow-soft">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Projects</p>
              <p className="mt-2 text-sm font-semibold text-white">{projects.length}</p>
            </div>
            <Link
              href="/projects/new"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-sky-500 px-4 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
            >
              New Project
            </Link>
          </div>
        </div>
      </Card>

      {projects.length ? <ProjectCards projects={projects} /> : <ProjectEmptyState />}
    </div>
  );
}

