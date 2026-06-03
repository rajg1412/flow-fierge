import type { User } from "@supabase/supabase-js";
import { DashboardHeader } from "@/components/layout/dashboard-header";

type ProtectedLayoutProps = {
  user: User;
  children: React.ReactNode;
};

export function ProtectedLayout({ user, children }: ProtectedLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_32%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_28%),linear-gradient(180deg,rgba(2,6,23,1),rgba(3,7,18,1))] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-[size:24px_24px] opacity-[0.05]" />
      <div className="relative flex min-h-screen flex-col">
        <DashboardHeader user={user} />
        <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
