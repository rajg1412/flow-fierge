import { Card } from "@/components/ui/card";

export default function LoginLoading() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-xl space-y-5 border-white/10 bg-slate-950/70 p-6 shadow-soft sm:p-8">
        <div className="h-3 w-28 animate-pulse rounded-full bg-white/10" />
        <div className="h-8 w-3/4 animate-pulse rounded bg-white/10" />
        <div className="h-5 w-full animate-pulse rounded bg-white/10" />
        <div className="mt-8 h-12 w-full animate-pulse rounded-2xl bg-white/10" />
      </Card>
    </main>
  );
}
