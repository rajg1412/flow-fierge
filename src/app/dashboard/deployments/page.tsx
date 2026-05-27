import { EmptyState } from "@/components/ui/empty-state";

export default function DeploymentsPage() {
  return (
    <EmptyState
      title="Deployments"
      description="Deployment timelines, build status, and live logs will appear here in the next phase."
      actionLabel="View activity"
    />
  );
}
