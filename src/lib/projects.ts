import { randomUUID } from "crypto";

export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  private: boolean;
  default_branch: string;
  description: string | null;
  updated_at: string;
  pushed_at: string;
  language: string | null;
};

export type ProjectRecord = {
  active_deployment_id: string | null;
  auto_deploy_enabled: boolean;
  branch: string;
  build_command: string | null;
  created_at: string;
  id: string;
  name: string;
  repo_full_name: string;
  start_command: string | null;
  subdomain: string;
  user_id: string;
  webhook_secret: string | null;
};

export function slugifyProjectName(name: string) {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return slug || "project";
}

export function createUniqueSubdomain(name: string) {
  return `${slugifyProjectName(name)}-${randomUUID().slice(0, 8)}`;
}

