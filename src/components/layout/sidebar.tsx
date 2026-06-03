import Link from "next/link";
import { Bolt, Box, Github, LayoutGrid, Settings } from "lucide-react";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "Projects", href: "/dashboard/projects", icon: Box },
  { label: "Deployments", href: "/dashboard/deployments", icon: Bolt },
  { label: "Settings", href: "/dashboard/settings", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-slate-950/70 px-4 py-6 backdrop-blur xl:flex xl:flex-col">
      <div className="flex items-center gap-3 px-3 pb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Github className="h-5 w-5 text-sky-400" />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-white">FlowForge</p>
          <p className="text-xs text-slate-400">AI deployment platform</p>
        </div>
      </div>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              <Icon className="h-4 w-4 text-slate-400" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-medium text-white">Foundation ready</p>
        <p className="mt-1 text-sm text-slate-400">
          Scalable App Router structure with reusable components and dark SaaS styling.
        </p>
      </div>
    </aside>
  );
}
