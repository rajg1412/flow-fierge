"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { signInWithGithub, signOutUser } from "@/lib/supabase/auth";

type AuthButtonProps = {
  mode: "login" | "logout";
  redirectTo?: string;
  className?: string;
  showFeedback?: boolean;
  label?: string;
};

export function AuthButton({
  mode,
  redirectTo = "/dashboard",
  className,
  showFeedback = true,
  label
}: AuthButtonProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      setError(null);

      if (mode === "login") {
        const callbackUrl = new URL("/auth/callback", window.location.origin);
        callbackUrl.searchParams.set("next", redirectTo);
        const { error: signInError } = await signInWithGithub(callbackUrl.toString());

        if (signInError) {
          setError(signInError.message);
        }

        return;
      }

      const { error: signOutError } = await signOutUser();

      if (signOutError) {
        setError(signOutError.message);
        return;
      }

      router.replace("/login");
      router.refresh();
    });
  };

  const actionLabel = label ?? (mode === "login" ? "Continue with GitHub" : "Log out");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={cn(
          "gap-2",
          mode === "login" &&
            "h-12 w-full rounded-2xl bg-white text-slate-950 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_40px_-20px_rgba(14,165,233,0.55)] hover:bg-slate-100",
          mode === "logout" &&
            "h-10 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white hover:bg-white/10"
        )}
        variant={mode === "login" ? "default" : "secondary"}
      >
        <span
          className={cn(
            "flex h-4 w-4 items-center justify-center rounded-full border border-current/20 text-[9px] font-semibold uppercase tracking-[0.14em]",
            isPending ? "animate-pulse" : mode === "login" ? "bg-slate-950 text-white" : "bg-white/10 text-white"
          )}
        >
          {isPending ? "" : mode === "login" ? "GH" : "OUT"}
        </span>
        <span>{isPending ? (mode === "login" ? "Connecting..." : "Signing out...") : actionLabel}</span>
      </Button>
      {showFeedback && error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
