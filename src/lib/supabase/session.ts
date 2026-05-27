import type { Session, User } from "@supabase/supabase-js";
import { getAuthenticatedSession, getAuthenticatedUser } from "./auth";

export async function getCurrentSession(): Promise<Session | null> {
  return getAuthenticatedSession();
}

export async function getCurrentSessionUser(): Promise<User | null> {
  return getAuthenticatedUser();
}
