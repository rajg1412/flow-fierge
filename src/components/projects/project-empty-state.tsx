import Link from "next/link";
import { Card } from "@/components/ui/card";

export function ProjectEmptyState() {
  return (
    <Card className="border-white/10 bg-white/5 p-8 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-white">No projects yet</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
        Create your first project to connect a GitHub repo and start wiring deployments.
      </p>
      <div className="mt-6">
        <Link
          href="/projects/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-sky-500 px-4 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
        >
          New Project
        </Link>
      </div>
    </Card>
  );
}
