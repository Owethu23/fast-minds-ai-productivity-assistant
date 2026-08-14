import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Mail,
  NotebookPen,
  CalendarRange,
  Telescope,
  MessagesSquare,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";

export const navItems = [
  { title: "Overview", url: "/", icon: LayoutDashboard, code: "00" },
  { title: "Email Generator", url: "/email", icon: Mail, code: "01" },
  { title: "Notes Summarizer", url: "/notes", icon: NotebookPen, code: "02" },
  { title: "Task Planner", url: "/planner", icon: CalendarRange, code: "03" },
  { title: "Research Assistant", url: "/research", icon: Telescope, code: "04" },
  { title: "Chat Assistant", url: "/chat", icon: MessagesSquare, code: "05" },
] as const;

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const active = pathname === item.url;
        return (
          <Link
            key={item.url}
            to={item.url}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg py-2.5 pl-4 pr-3 text-sm transition-colors",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:bg-surface-raised/60 hover:text-foreground",
            )}
          >
            <span
              className={cn(
                "absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-primary transition-opacity",
                active ? "opacity-100" : "opacity-0",
              )}
            />
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="flex-1">{item.title}</span>
            <span className="font-mono text-[10px] text-muted-foreground/70">{item.code}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function SidebarBrand() {
  return (
    <div className="flex items-start gap-3 px-2 py-1">
      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <Zap className="h-4.5 w-4.5" />
      </div>
      <div className="leading-tight">
        <p className="font-display text-[15px] font-semibold text-foreground">Fast Minds</p>
        <p className="meta-label">AI Productivity</p>
        <p
          className="mt-1.5 text-[11px] leading-snug"
          style={{ color: "#8B8FA8" }}
        >
          Outworking lazy, one task at a time.
        </p>
      </div>
    </div>
  );
}

export function AppSidebar() {
  return (
    <aside className="hidden w-[264px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar px-4 py-6 md:flex">
      <SidebarBrand />
      <div className="mt-8 px-2">
        <p className="meta-label">Workspace</p>
      </div>
      <div className="mt-3">
        <SidebarNav />
      </div>
      <div className="mt-auto rounded-lg border border-sidebar-border bg-surface-raised/50 p-3">
        <p className="meta-label">Responsible AI</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Outputs are AI-generated and may be inaccurate. Review and edit before sending or sharing.
        </p>
      </div>
    </aside>
  );
}
