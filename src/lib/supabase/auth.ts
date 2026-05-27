import type { Session, User } from "@supabase/supabase-js";
import { createSupabaseServerClient, getCurrentUser, getSession } from "./server";

export async function getAuthenticatedUser(): Promise<User | null> {
  return getCurrentUser();
}

export async function getAuthenticatedSession(): Promise<Session | null> {
  return getSession();
}

export async function requireAuthenticatedUser() {
  const user = await getAuthenticatedUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export function getSupabaseAuth() {
  return createSupabaseServerClient().auth;
}
