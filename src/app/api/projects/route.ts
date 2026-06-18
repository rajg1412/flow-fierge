import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getCurrentUser, createSupabaseServerClient } from "@/lib/supabase/server";
import { slugifyProjectName } from "@/lib/projects";

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const name = normalize(body?.name);
  const repoFullName = normalize(body?.repoFullName);
  const branch = normalize(body?.branch) || "main";
  const buildCommand = normalize(body?.buildCommand) || null;
  const startCommand = normalize(body?.startCommand) || null;
  const requestedSubdomain = normalize(body?.subdomain) || slugifyProjectName(name);
  const subdomain = requestedSubdomain.toLowerCase();

  if (!name || !repoFullName) {
    return NextResponse.json({ error: "Project name and repository are required." }, { status: 400 });
  }
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("projects")
    .insert({
      id: randomUUID(),
      user_id: user.id,
      name,
      repo_full_name: repoFullName,
      branch,
      build_command: buildCommand,
      start_command: startCommand,
      subdomain,
      auto_deploy_enabled: false
    })
    .select("id")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "That subdomain is already in use." }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ projectId: data.id }, { status: 201 });
}
