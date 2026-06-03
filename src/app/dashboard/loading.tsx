import { Card } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="w-full space-y-6">
      <Card className="overflow-hidden border-white/10 bg-slate-950/65 p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="h-7 w-40 animate-pulse rounded-full bg-white/10" />
            <div className="space-y-2">
              <div className="h-10 w-3/4 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-full max-w-xl animate-pulse rounded bg-white/10" />
            </div>
          </div>
          <div className="grid min-w-[18rem] grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
            <div className="space-y-2 text-center">
              <div className="mx-auto h-3 w-10 animate-pulse rounded bg-white/10" />
              <div className="mx-auto h-4 w-16 animate-pulse rounded bg-white/10" />
            </div>
            <div className="space-y-2 text-center">
              <div className="mx-auto h-3 w-10 animate-pulse rounded bg-white/10" />
              <div className="mx-auto h-4 w-8 animate-pulse rounded bg-white/10" />
            </div>
            <div className="space-y-2 text-center">
              <div className="mx-auto h-3 w-10 animate-pulse rounded bg-white/10" />
              <div className="mx-auto h-4 w-8 animate-pulse rounded bg-white/10" />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="min-h-[280px] border-white/10 bg-white/5 p-6 shadow-soft">
          <div className="space-y-4">
            <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
            <div className="h-8 w-3/5 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
              <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
              <div className="h-20 animate-pulse rounded-2xl border border-white/10 bg-white/10" />
            </div>
          </div>
        </Card>

        <Card className="border-white/10 bg-white/5 p-6 shadow-soft">
          <div className="space-y-4">
            <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
          </div>
        </Card>
      </div>
    </div>
  );
}
