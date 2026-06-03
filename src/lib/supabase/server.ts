import { cache } from "react";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { CookieOptions } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Database } from "@/types/supabase";

function getRequiredEnv(name: "NEXT_PUBLIC_SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_ANON_KEY") {
  const value = name === "NEXT_PUBLIC_SUPABASE_URL"
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Server client for RSC, server actions, and route handlers.
 * Uses cookie-based session access so auth stays aligned with the current request.
 */
export const createSupabaseServerClient = cache(async (): Promise<SupabaseClient<Database>> => {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
    getRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    {
      cookies: {
        get(name) {
          return cookieStore.get(name)?.value;
        },
        set(name, value, options: CookieOptions) {
          try {
            (cookieStore as any).set({ name, value, ...options });
          } catch {
            // RSC may call into this helper in a read-only cookie context.
            // Middleware is responsible for refreshing session cookies.
          }
        },
        remove(name, options: CookieOptions) {
          try {
            (cookieStore as any).delete(name);
          } catch {
            try {
              (cookieStore as any).set({ name, value: "", ...options, maxAge: 0 });
            } catch {
              // Ignore cookie mutation failures in non-mutable contexts.
            }
          }
        }
      }
    }
  );
});

export async function getCurrentUser(): Promise<User | null> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();

    if (error) return null;
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function getSession() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getSession();

    if (error) return null;
    return data.session ?? null;
  } catch {
    return null;
  }
}
