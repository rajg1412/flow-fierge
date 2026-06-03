import { Card } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="w-full space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="p-5">
            <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
            <div className="mt-4 h-8 w-20 animate-pulse rounded bg-white/10" />
          </Card>
        ))}
      </section>
      <Card className="min-h-[320px] border-white/10 bg-slate-950/70 p-6">
        <div className="h-6 w-48 animate-pulse rounded bg-white/10" />
        <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-white/10" />
        <div className="mt-6 h-12 w-44 animate-pulse rounded-2xl bg-white/10" />
      </Card>
    </div>
  );
}
