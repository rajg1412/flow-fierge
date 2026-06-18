import { NextResponse } from "next/server";
import { getSession } from "@/lib/supabase/server";
import { listGitHubRepos } from "@/services/github";

export async function GET() {
  const session = await getSession();
  const token = session?.provider_token;

  if (!session || !token) {
    return NextResponse.json({ error: "GitHub OAuth session is required." }, { status: 401 });
  }

  try {
    const repos = await listGitHubRepos(token);
    return NextResponse.json({ repos });
  } catch {
    return NextResponse.json({ error: "Failed to load GitHub repositories." }, { status: 502 });
  }
}

