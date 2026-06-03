import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/supabase/server";
import { ProtectedLayout } from "@/components/layout/protected-layout";

export default async function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return <ProtectedLayout user={user}>{children}</ProtectedLayout>;
}
