"use client";

import { useEffect, useMemo, useState } from "react";
import type { GitHubRepo } from "@/lib/projects";
import { cn } from "@/lib/utils/cn";

type Props = {
  value: string;
  onChange: (repoFullName: string) => void;
  repositories: GitHubRepo[];
  loading?: boolean;
};

export function RepositoryPicker({ value, onChange, repositories, loading }: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const selected = repositories.find((repo) => repo.full_name === value);
    if (selected) {
      setQuery(selected.full_name);
    }
  }, [repositories, value]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return repositories;
    return repositories.filter((repo) => repo.full_name.toLowerCase().includes(term) || repo.name.toLowerCase().includes(term));
  }, [query, repositories]);

  return (
    <div className="space-y-2">
      <input
        list="github-repos"
        value={query}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          const selected = repositories.find((repo) => repo.full_name === next);
          if (selected) onChange(selected.full_name);
        }}
        placeholder={loading ? "Loading repositories..." : "Search repositories"}
        className={cn(
          "flex h-10 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-sm text-white shadow-soft outline-none transition placeholder:text-slate-500 focus:border-sky-500/50"
        )}
        disabled={loading}
      />
      <datalist id="github-repos">
        {filtered.map((repo) => (
          <option key={repo.id} value={repo.full_name}>
            {repo.private ? "Private" : "Public"}
          </option>
        ))}
      </datalist>
      <p className="text-xs text-slate-500">
        Pick a repository by typing its name or full owner/repo path.
      </p>
    </div>
  );
}

