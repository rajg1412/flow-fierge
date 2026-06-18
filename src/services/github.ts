import type { GitHubRepo } from "@/lib/projects";

export async function listGitHubRepos(accessToken: string): Promise<GitHubRepo[]> {
  const response = await fetch(
    "https://api.github.com/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator,organization_member",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      },
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub repo request failed with status ${response.status}`);
  }

  const data = (await response.json()) as GitHubRepo[];
  return data;
}

