"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RepositoryPicker } from "./repository-picker";
import type { GitHubRepo } from "@/lib/projects";
import { createUniqueSubdomain, slugifyProjectName } from "@/lib/projects";

export function ProjectForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [repositories, setRepositories] = useState<GitHubRepo[]>([]);
  const [name, setName] = useState("");
  const [repoFullName, setRepoFullName] = useState("");
  const [branch, setBranch] = useState("main");
  const [buildCommand, setBuildCommand] = useState("");
  const [startCommand, setStartCommand] = useState("");

  const selectedRepo = repositories.find((repo) => repo.full_name === repoFullName);

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      setLoadingRepos(true);
      const response = await fetch("/api/github/repos");
      const body = (await response.json().catch(() => null)) as
        | { repos?: GitHubRepo[]; error?: string }
        | null;

      if (!active) return;

      if (response.ok && body?.repos) {
        setRepositories(body.repos);
        setError(null);
      } else {
        setError(body?.error || "Unable to load repositories.");
      }

      setLoadingRepos(false);
    }

    void loadRepos();

    return () => {
      active = false;
    };
  }, []);

  return (
    <Card className="border-white/10 bg-slate-950/70 p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.9)] sm:p-8">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">New Project</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white">Connect a GitHub repository</h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-400">
          Choose a repo, set the deploy branch, and override commands only when your app needs custom build or start steps.
        </p>
      </div>

      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          setError(null);
          startTransition(async () => {
            const projectName = name.trim() || selectedRepo?.name || "New Project";
            const payload = {
              name: projectName,
              repoFullName,
              branch: branch.trim() || selectedRepo?.default_branch || "main",
              buildCommand: buildCommand.trim() || null,
              startCommand: startCommand.trim() || null,
              subdomain: createUniqueSubdomain(slugifyProjectName(projectName))
            };

            const response = await fetch("/api/projects", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });

            if (!response.ok) {
              const body = (await response.json().catch(() => null)) as { error?: string } | null;
              setError(body?.error || "Unable to create project.");
              return;
            }

            const data = (await response.json()) as { projectId: string };
            router.push(`/projects/${data.projectId}`);
            router.refresh();
          });
        }}
      >
        <div className="grid gap-5">
          <label className="space-y-2">
            <span className="text-sm text-slate-200">Project name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="My SaaS API"
              className="flex h-10 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white shadow-soft outline-none transition placeholder:text-slate-500 focus:border-sky-500/50"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-slate-200">Repository</span>
            <RepositoryPicker
              value={repoFullName}
              onChange={setRepoFullName}
              repositories={repositories}
              loading={loadingRepos}
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-slate-200">Branch</span>
            <input
              value={branch}
              onChange={(event) => setBranch(event.target.value)}
              placeholder="main"
              className="flex h-10 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white shadow-soft outline-none transition placeholder:text-slate-500 focus:border-sky-500/50"
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm text-slate-200">Build command</span>
              <input
                value={buildCommand}
                onChange={(event) => setBuildCommand(event.target.value)}
                placeholder="npm run build"
                className="flex h-10 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white shadow-soft outline-none transition placeholder:text-slate-500 focus:border-sky-500/50"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-slate-200">Start command</span>
              <input
                value={startCommand}
                onChange={(event) => setStartCommand(event.target.value)}
                placeholder="npm run start"
                className="flex h-10 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white shadow-soft outline-none transition placeholder:text-slate-500 focus:border-sky-500/50"
              />
            </label>
          </div>
        </div>

        {error ? <p className="pt-1 text-sm text-rose-300">{error}</p> : null}

        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500">
            A unique subdomain is generated automatically from the project name.
          </p>
          <Button type="submit" disabled={pending || !repoFullName}>
            {pending ? "Creating..." : "Create Project"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
