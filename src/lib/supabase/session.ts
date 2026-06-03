import type { Session, User } from "@supabase/supabase-js";
import { getCurrentUser, getSession } from "./server";

export async function getCurrentSession(): Promise<Session | null> {
  return getSession();
}

export async function getCurrentSessionUser(): Promise<User | null> {
  return getCurrentUser();
}
