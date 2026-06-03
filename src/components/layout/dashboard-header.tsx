import type { User } from "@supabase/supabase-js";
import { getAvatarUrl, getDisplayName } from "@/lib/supabase/auth";
import { AuthButton } from "@/components/auth/auth-button";
import { UserAvatar } from "@/components/auth/user-avatar";

type DashboardHeaderProps = {
  user: User;
};

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const displayName = getDisplayName(user);
  const username =
    user.user_metadata?.user_name ||
    user.user_metadata?.preferred_username ||
    user.email?.split("@")[0] ||
    "github";
  const avatarUrl = getAvatarUrl(user);

  return (
    <header className="border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sm font-semibold text-sky-300 shadow-soft">
            FF
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-500">FlowForge</p>
            <h1 className="mt-1 font-display text-xl font-semibold tracking-tight text-white">
              Dashboard
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2 shadow-soft">
          <div className="hidden sm:block">
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Signed in</p>
            <p className="max-w-[12rem] truncate text-sm font-medium text-white">{displayName}</p>
            <p className="max-w-[12rem] truncate text-xs text-slate-400">@{username}</p>
          </div>
          <UserAvatar name={displayName} avatarUrl={avatarUrl} />
          <AuthButton mode="logout" showFeedback={false} label="Log out" />
        </div>
      </div>
    </header>
  );
}
