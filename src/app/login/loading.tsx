import { Card } from "@/components/ui/card";

export default function LoginLoading() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="relative w-full max-w-xl overflow-hidden border-white/10 bg-slate-950/75 p-6 shadow-soft sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.12),transparent_34%)]" />
        <div className="relative space-y-5">
          <div className="mx-auto h-8 w-40 animate-pulse rounded-full bg-white/10" />
          <div className="mx-auto h-10 w-3/4 animate-pulse rounded bg-white/10" />
          <div className="mx-auto h-5 w-full max-w-lg animate-pulse rounded bg-white/10" />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
            <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
            <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
          </div>
          <div className="h-12 w-full animate-pulse rounded-2xl bg-white/10" />
        </div>
      </Card>
    </main>
  );
}

