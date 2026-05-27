import { Card } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="p-5">
            <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
            <div className="mt-4 h-8 w-16 animate-pulse rounded bg-white/10" />
          </Card>
        ))}
      </div>
      <Card className="min-h-[320px] p-6">
        <div className="h-6 w-44 animate-pulse rounded bg-white/10" />
        <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-white/10" />
      </Card>
    </div>
  );
}
