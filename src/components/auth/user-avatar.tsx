import { cn } from "@/lib/utils/cn";
import { getInitials } from "@/lib/supabase/auth";

type UserAvatarProps = {
  name: string;
  avatarUrl?: string | null;
  className?: string;
};

export function UserAvatar({ name, avatarUrl, className }: UserAvatarProps) {
  const initials = getInitials(name) || "FF";

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-10 w-10 rounded-full border border-white/10 object-cover shadow-soft",
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-800/90 text-sm font-semibold text-slate-100 shadow-soft",
        className
      )}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
