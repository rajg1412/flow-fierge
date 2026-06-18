import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { ProjectRecord } from "@/lib/projects";

export function ProjectCards({ projects }: { projects: ProjectRecord[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <Link key={project.id} href={`/projects/${project.id}`} className="group">
          <Card className="h-full border-white/10 bg-white/5 p-5 transition group-hover:border-sky-500/30 group-hover:bg-white/[0.07]">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">{project.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{project.repo_full_name}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                  {project.branch}
                </span>
              </div>
              <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Created {new Date(project.created_at).toLocaleDateString()}
              </div>
              <p className="text-sm text-slate-400">
                Subdomain: <span className="text-slate-200">{project.subdomain}</span>
              </p>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}

