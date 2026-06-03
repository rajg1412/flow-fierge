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
        const callbackUrl = `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`;
        const { error: signInError } = await signInWithGithub(callbackUrl);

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
            "h-12 w-full rounded-2xl text-base shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_40px_-20px_rgba(14,165,233,0.55)]",
          mode === "logout" && "h-10 rounded-full px-4 text-sm"
        )}
        variant={mode === "login" ? "default" : "secondary"}
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[10px] font-semibold uppercase tracking-[0.18em] text-current">
          {mode === "login" ? "GH" : "OUT"}
        </span>
        <span>{actionLabel}</span>
      </Button>
      {showFeedback && error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
