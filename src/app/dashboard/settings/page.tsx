import { EmptyState } from "@/components/ui/empty-state";

export default function SettingsPage() {
  return (
    <EmptyState
      title="Settings"
      description="Workspace preferences, account configuration, and platform settings will be managed here."
      actionLabel="Open settings"
    />
  );
}
