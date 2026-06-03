import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "./client";

export function getDisplayName(user: User | null | undefined) {
  if (!user) return "Guest";

  return (
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.user_metadata?.preferred_username ||
    user.user_metadata?.user_name ||
    user.email?.split("@")[0] ||
    "GitHub User"
  );
}

export function getAvatarUrl(user: User | null | undefined) {
  return user?.user_metadata?.avatar_url ?? null;
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export async function signInWithGithub(redirectTo: string) {
  const supabase = createSupabaseBrowserClient();

  return supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo
    }
  });
}

export async function signOutUser() {
  const supabase = createSupabaseBrowserClient();
  return supabase.auth.signOut();
}
