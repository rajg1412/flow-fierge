import { EmptyState } from "@/components/ui/empty-state";

export default function ProjectsPage() {
  return (
    <EmptyState
      title="Projects"
      description="This area will hold connected GitHub repositories, environment settings, and deployment histories."
      actionLabel="Add project"
    />
  );
}
