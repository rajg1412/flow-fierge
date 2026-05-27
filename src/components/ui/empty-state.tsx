import { Button } from "./button";
import { Card } from "./card";

export function EmptyState({
  title,
  description,
  actionLabel
}: {
  title: string;
  description: string;
  actionLabel: string;
}) {
  return (
    <Card className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="max-w-lg">
        <h1 className="text-2xl font-semibold tracking-tight text-white">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
        <div className="mt-6">
          <Button>{actionLabel}</Button>
        </div>
      </div>
    </Card>
  );
}
