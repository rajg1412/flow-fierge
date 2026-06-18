import { redirect } from "next/navigation";
import { ProtectedLayout } from "@/components/layout/protected-layout";
import { getCurrentUser } from "@/lib/supabase/server";

export default async function ProjectsLayout({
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

