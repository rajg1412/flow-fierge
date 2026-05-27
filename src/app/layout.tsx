import type { Metadata } from "next";
import "@/styles/globals.css";
import { AppProvider } from "@/providers/app-provider";

export const metadata: Metadata = {
  title: "FlowForge",
  description: "Production-grade AI-powered deployment platform starter."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
